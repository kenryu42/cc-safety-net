import type { Budget } from '@/core/budget';
import {
  normalizeProtectedPathCandidate,
  SUPPORTED_PATH_ENV_NAMES,
} from '@/core/paths/canonicalization';
import {
  type CommandNode,
  type CommandProgram,
  type CommandRedirection,
  type CommandSpan,
  type CommandView,
  type CommandWord,
  type CommandWordPart,
  getCalledCommandName,
  readPowerShellHereStringHeader,
} from '@/core/shell/model';
import { DEFAULT_COMMAND_PARSER_LIMITS, parseCommand } from '@/core/shell/parse';
import { POWERSHELL_MEMBER_ACCESS } from '@/core/shell/powershell';
import { scanParameterExpansion } from '@/core/shell/posix';
import { getBasename } from '@/core/shell/tokens';
import type { EnvironmentContext } from '@/gate/analysis';
import { isExecWrapper } from '@/gate/analyzer/transparent-wrappers';
import { stripWrappers, uvRunCommandIndex } from '@/gate/analyzer/wrapper-prelude';

export type GuardSyntax = Readonly<{
  status: 'complete' | 'unclosed-quote' | 'invalid' | 'structural-limit';

  source: string;
  program: CommandProgram;
  assignmentFallbacks: readonly string[];
}>;

export type ProtectedPathShellState = Readonly<{
  cwd: string;
  variables: ReadonlyMap<string, string>;

  previous: string | null;
}>;

type GuardRedirection = Readonly<{
  operator: string;
  role: 'file-read' | 'file-write' | 'here-data';
  targetOrder: 'immediate' | 'legacy-segment';
  target: string;
  body?: string;
  consumer?: readonly string[];
}>;

export const ADOPT_AS_OPERAND: unique symbol = Symbol('adopt-as-operand');

export type GuardWalkVisitor = Readonly<{
  word?: (text: string) => string;
  segment: (
    tokens: readonly string[],
    state: ProtectedPathShellState,
    pipeProducer: readonly string[] | null,
    boundary: string | null,
    shellWords: ReadonlySet<number>,
    pipeAhead: boolean,
  ) => string | null;
  redirection: (
    redirection: GuardRedirection,
    state: ProtectedPathShellState,
    pipeAhead: boolean,
  ) => string | null | typeof ADOPT_AS_OPERAND;
}>;

export type GuardToken =
  | { readonly kind: 'word'; readonly text: string }
  | { readonly kind: 'operator'; readonly boundary: boolean }
  | { readonly kind: 'redirection'; readonly target: string | undefined };

type GuardEvent =
  | { readonly kind: 'word'; readonly text: string; readonly glob: boolean }
  | { readonly kind: 'operator'; readonly operator: string; readonly boundary: boolean }
  | {
      readonly kind: 'redirection';
      readonly operator: string;
      readonly fd?: number;
      readonly role: 'file-read' | 'file-write' | 'here-data';
      readonly targetOrder: 'immediate' | 'legacy-segment';
      readonly target?: string;
      readonly body?: string;
      readonly consumer?: readonly string[];
    }
  | { readonly kind: 'scope'; readonly edge: 'enter' | 'exit' };

const HEREDOC_CONSUMER_WRAPPERS = new Set(['env', 'sudo', 'command', 'builtin']);
const EXEC_WRAPPER_OPTION_OR_NUMBER = /^(?:-.*|\d+(?:\.\d+)?[smhd]?)$/;

const LEGACY_BOUNDARIES = new Set(['&&', '||', '|&', '|', '&', ';']);
const LEGACY_SEGMENT_REDIRECTS = new Set(['<<', '<<<', '>|']);
const PIPE_OPERATORS = new Set(['|', '|&']);
const SPECIAL_VARIABLE_NAME = /[*@#?$!_-]/;

const POWERSHELL_VARIABLE_NAME = /^\w+(?::\w+)*/;
const EMPTY_EVENTS = Object.freeze([]) as readonly GuardEvent[];
const SCOPE_ENTER: GuardEvent = Object.freeze({ kind: 'scope' as const, edge: 'enter' });
const SCOPE_EXIT: GuardEvent = Object.freeze({ kind: 'scope' as const, edge: 'exit' });
const EMPTY_STRINGS = Object.freeze([]) as readonly string[];

const CODE_INTERPRETERS = new Set([
  'python',
  'python2',
  'python3',
  'node',
  'deno',
  'bun',
  'ruby',
  'perl',
  'php',
  'rscript',
  'osascript',
  'bash',
  'sh',
  'zsh',
  'dash',
  'ksh',
]);

export const SHELL_STDIN_INTERPRETERS = new Set(['bash', 'sh', 'zsh', 'dash', 'ksh']);

const MAX_FUNCTION_EXPANSIONS = 256;

const READ_EVENTS = new WeakMap<GuardSyntax, readonly GuardEvent[]>();

type ReadFlags = {
  invalid: boolean;
  limited: boolean;
  expansions: number;
  assignmentFallbacks: string[];
};

type ReadContext = {
  readonly source: string;
  readonly suppressed: ReadonlySet<CommandSpan>;
  readonly flags: ReadFlags;
  readonly depth: number;
  readonly functions: Map<string, CommandProgram>;
  readonly powershell: boolean;
  readonly memberAccess: boolean;
  readonly transparentWrappers: readonly string[];
};

type QuoteState = { single: boolean; double: boolean };

type PositionedEvents = { readonly start: number; readonly events: readonly GuardEvent[] };

export function readGuardSyntax(
  source: string,
  program: CommandProgram,
  transparentWrappers: readonly string[] = [],
  memberAccess = false,
): GuardSyntax {
  const suppressed =
    program.status === 'complete'
      ? new Set(collectDataSinkHeredocSpans(program, transparentWrappers))
      : new Set<CommandSpan>();
  const heredocBodies = collectHeredocBodies(program);
  const masked = heredocBodies
    .filter((heredoc) => suppressed.has(heredoc.body))
    .flatMap((heredoc) => heredoc.substitutions)
    .map((span) => ({
      start: span.start - (source[span.start - 1] === '`' ? 1 : 2),
      end: span.end + 1,
    }))
    .reduce(
      (text, span) =>
        text.slice(0, span.start) + source.slice(span.start, span.end) + text.slice(span.end),
      maskSpans(source, suppressed),
    );
  if (program.issues.some((issue) => issue.code.includes('quote')))
    return freezeSyntax('unclosed-quote', masked, program);
  const flags: ReadFlags = {
    invalid: false,
    limited: false,
    expansions: 0,
    assignmentFallbacks: [],
  };
  const events = readProgram(program, {
    source: masked,
    suppressed,
    flags,
    depth: 0,
    functions: new Map(),
    powershell: program.dialect === 'powershell',
    memberAccess,
    transparentWrappers,
  });
  if (flags.limited) return freezeSyntax('structural-limit', masked, program);
  if (flags.invalid) return freezeSyntax('invalid', masked, program);
  const syntax = freezeSyntax('complete', masked, program, flags.assignmentFallbacks);
  READ_EVENTS.set(syntax, Object.freeze(events));
  return syntax;
}

export function walkGuardSyntax(
  syntax: GuardSyntax,
  cwd: string,
  environment: EnvironmentContext,
  budget: Budget,
  visitor: GuardWalkVisitor,
): string | null {
  const mapWord = visitor.word ?? ((text: string) => text);
  let state: ProtectedPathShellState = { cwd, variables: new Map(), previous: null };
  let segment: string[] = [];
  let shellWords = new Set<number>();
  let globWords = new Set<number>();
  let pipeProducer: string[] | null = null;
  const frames: {
    readonly state: ProtectedPathShellState;
    readonly segment: string[];
    readonly shellWords: Set<number>;
    readonly globWords: Set<number>;
    readonly pipeProducer: string[] | null;
  }[] = [];
  const events = guardEvents(syntax);
  const lastPipe = events.findLastIndex(
    (event) => event.kind === 'operator' && PIPE_OPERATORS.has(event.operator),
  );
  const shellHeredocBehindPipe =
    lastPipe !== -1 &&
    events.some(
      (event) =>
        event.kind === 'redirection' && event.operator === '<<' && event.body === undefined,
    );
  for (const [index, event] of events.entries()) {
    const pipeAhead = shellHeredocBehindPipe || index <= lastPipe;
    if (event.kind === 'scope') {
      if (event.edge === 'enter') {
        frames.push({
          state,
          segment: [...segment],
          shellWords: new Set(shellWords),
          globWords: new Set(globWords),
          pipeProducer,
        });
        continue;
      }
      const target = visitor.segment(segment, state, pipeProducer, null, shellWords, pipeAhead);
      if (target) return target;
      const frame = frames.pop();
      if (frame === undefined) throw new Error('scope exit without a matching enter');
      state = frame.state;
      segment = frame.segment;
      shellWords = frame.shellWords;
      globWords = frame.globWords;
      pipeProducer = frame.pipeProducer;
      continue;
    }
    if (event.kind === 'operator') {
      if (!event.boundary) continue;
      const target = visitor.segment(
        segment,
        state,
        pipeProducer,
        event.operator,
        shellWords,
        pipeAhead,
      );
      if (target) return target;
      state = applyShellState(
        segment.filter((_, wordIndex) => !globWords.has(wordIndex)),
        state,
        environment,
        budget,
      );
      pipeProducer = segment.length > 0 && PIPE_OPERATORS.has(event.operator) ? segment : null;
      segment = [];
      shellWords = new Set();
      globWords = new Set();
      continue;
    }
    if (event.kind === 'redirection') {
      if (event.fd !== undefined) shellWords.add(segment.length - 1);
      if (event.target === undefined) continue;
      const outcome = visitor.redirection(
        {
          operator: event.operator,
          role: event.role,
          targetOrder: event.targetOrder,
          target: event.target,
          ...(event.body === undefined ? {} : { body: event.body, consumer: event.consumer }),
        },
        state,
        pipeAhead,
      );
      if (outcome === ADOPT_AS_OPERAND) {
        shellWords.add(segment.length);
        segment.push(mapWord(event.target));
        continue;
      }
      if (outcome) return outcome;
      continue;
    }
    if (event.glob) globWords.add(segment.length);
    segment.push(mapWord(event.text));
  }
  return visitor.segment(segment, state, pipeProducer, null, shellWords, shellHeredocBehindPipe);
}

export function readGuardTokens(syntax: GuardSyntax): readonly GuardToken[] {
  return guardEvents(syntax).flatMap((event): GuardToken[] => {
    if (event.kind === 'word') return [{ kind: 'word', text: event.text }];
    if (event.kind === 'operator') return [{ kind: 'operator', boundary: event.boundary }];
    if (event.kind === 'redirection') return [{ kind: 'redirection', target: event.target }];
    return [];
  });
}

const POWERSHELL_ATTACHED_PARAMETER = /^(-[a-z][\w-]*):(.+)$/is;

export function splitPowerShellAttachedParameter(token: string): string[] {
  const attached = POWERSHELL_ATTACHED_PARAMETER.exec(token);
  return attached?.[1] && attached[2] ? [attached[1], attached[2]] : [token];
}

export function expandTrackedShellVariables(
  text: string,
  variables: ReadonlyMap<string, string>,
): string {
  return text
    .replace(
      /\$\{([A-Za-z_][A-Za-z0-9_]*)(:?[-+])([^}]*)\}/g,
      (match, name: string, operator: string, word: string) => {
        const value = variables.get(name);
        if (value === undefined) return match;
        const usable = operator.startsWith(':') ? value !== '' : true;
        if (operator.endsWith('-')) {
          return usable ? value : expandTrackedShellVariables(word, variables);
        }
        return usable ? expandTrackedShellVariables(word, variables) : '';
      },
    )
    .replace(
      /\$\{([A-Za-z_][A-Za-z0-9_]*)\}/g,
      (match, name: string) => variables.get(name) ?? match,
    )
    .replace(/\$([A-Za-z_][A-Za-z0-9_]*)/g, (match, name: string) => variables.get(name) ?? match);
}

export function isAssignmentOnlySegment(tokens: readonly string[]): boolean {
  return tokens.length > 0 && tokens.every((token) => /^[A-Za-z_][A-Za-z0-9_]*=.*/.test(token));
}

function applyShellState(
  segment: readonly string[],
  state: ProtectedPathShellState,
  environment: EnvironmentContext,
  budget: Budget,
): ProtectedPathShellState {
  const variables = isAssignmentOnlySegment(segment)
    ? new Map([...state.variables, ...extractShellAssignments(segment, state.variables)])
    : state.variables;
  const stripped = stripWrappers([...segment], environment);
  const target = getBasename(stripped[0] ?? '').toLowerCase() === 'cd' ? stripped[1] : undefined;
  if (!target) return { ...state, variables };
  if (target === '-') {
    if (state.previous === null) return { ...state, variables };
    return { cwd: state.previous, variables, previous: state.cwd };
  }
  return {
    cwd: normalizeProtectedPathCandidate(
      expandTrackedShellVariables(target, variables),
      state.cwd,
      environment,
      budget,
    ),
    variables,
    previous: state.cwd,
  };
}

function extractShellAssignments(
  segment: readonly string[],
  variables: ReadonlyMap<string, string>,
): readonly [string, string][] {
  return segment.flatMap((token): [string, string][] => {
    const assignment = /^([A-Za-z_][A-Za-z0-9_]*)(.*)$/.exec(token);
    const value = assignment?.[2]?.startsWith('=') ? assignment[2].slice(1) : undefined;
    return assignment?.[1] !== undefined && value !== undefined
      ? [[assignment[1], expandTrackedShellVariables(value, variables)]]
      : [];
  });
}

function guardEvents(syntax: GuardSyntax): readonly GuardEvent[] {
  return READ_EVENTS.get(syntax) ?? EMPTY_EVENTS;
}

function maskSpans(source: string, spans: ReadonlySet<CommandSpan>): string {
  return [...spans].reduce(
    (text, span) =>
      text.slice(0, span.start) + ' '.repeat(span.end - span.start) + text.slice(span.end),
    source,
  );
}

function freezeSyntax(
  status: GuardSyntax['status'],
  source: string,
  program: CommandProgram,
  assignmentFallbacks: readonly string[] = EMPTY_STRINGS,
): GuardSyntax {
  return Object.freeze({
    status,
    source,
    program,
    assignmentFallbacks: Object.freeze(assignmentFallbacks),
  });
}

function readProgram(program: CommandProgram, context: ReadContext): GuardEvent[] {
  return program.nodes
    .flatMap((node, index) => readNode(node, program, index, context))
    .sort((left, right) => left.start - right.start)
    .flatMap((item) => [...item.events]);
}

function readNode(
  node: CommandNode,
  program: CommandProgram,
  index: number,
  context: ReadContext,
): PositionedEvents[] {
  if (node.kind === 'connector') {
    return [{ start: node.span.start, events: [operatorEvent(normalizeConnector(node.operator))] }];
  }
  if (node.kind === 'unknown') {
    return [{ start: node.span.start, events: [operatorEvent(node.source)] }];
  }
  if (node.kind === 'function') {
    context.functions.set(node.name, node.body);
    return [];
  }
  if (node.kind === 'group') {
    const brace = node.style !== 'subshell';
    const closed = context.source[node.span.end - 1] === (brace ? '}' : ')');
    const groupContext = brace ? context : { ...context, functions: new Map(context.functions) };
    return [
      {
        start: node.span.start,
        events: brace
          ? [
              boundaryOperatorEvent('{'),
              ...readProgram(node.body, groupContext),
              ...(closed ? [boundaryOperatorEvent('}')] : []),
            ]
          : [
              SCOPE_ENTER,
              operatorEvent('('),
              ...readProgram(node.body, groupContext),
              ...(closed ? [operatorEvent(')')] : []),
              SCOPE_EXIT,
            ],
      },
    ];
  }
  const functionBody = getCalledFunctionBody(node, context.functions);
  if (functionBody) {
    if (
      context.depth >= DEFAULT_COMMAND_PARSER_LIMITS.maxDepth ||
      ++context.flags.expansions > MAX_FUNCTION_EXPANSIONS
    ) {
      context.flags.limited = true;
      return [];
    }
    return [
      {
        start: node.span.start,
        events: [
          ...readView(node, context),
          boundaryOperatorEvent(';'),
          ...readProgram(functionBody, { ...context, depth: context.depth + 1 }),
          boundaryOperatorEvent(';'),
        ],
      },
      ...readHeredocs(node, program, index, context),
    ];
  }
  return [
    { start: node.span.start, events: readView(node, context) },
    ...readHeredocs(node, program, index, context),
  ];
}

function readView(view: CommandView, context: ReadContext): GuardEvent[] {
  return [
    ...view.words.map((word) => ({
      start: word.span.start,
      events: readWord(word, view, context),
    })),
    ...view.redirections.map((redirection) => ({
      start: redirection.span.start,
      events: readRedirection(redirection, view, context),
    })),
  ]
    .sort((left, right) => left.start - right.start)
    .flatMap((item) => item.events);
}

function readRedirection(
  redirection: CommandRedirection,
  view: CommandView,
  context: ReadContext,
): GuardEvent[] {
  const operator = redirection.operator === '<<-' ? '<<' : redirection.operator;
  const targetEvents = redirection.target ? readWord(redirection.target, view, context) : [];
  const first = targetEvents[0];
  const target = first?.kind === 'word' ? first.text : undefined;
  return [
    ...(redirection.fd === undefined ? [] : [wordEvent(String(redirection.fd))]),
    Object.freeze({
      kind: 'redirection' as const,
      operator,
      ...(redirection.fd === undefined ? {} : { fd: redirection.fd }),
      role: getRedirectionRole(operator),
      targetOrder: LEGACY_SEGMENT_REDIRECTS.has(operator)
        ? ('legacy-segment' as const)
        : ('immediate' as const),
      ...(target === undefined ? {} : { target }),
      ...(redirection.heredoc && context.suppressed.has(redirection.heredoc.bodySpan)
        ? {
            body: redirection.heredoc.body,
            consumer: heredocConsumerWords(view, context.transparentWrappers),
          }
        : {}),
    }),
    ...(target === undefined ? targetEvents : targetEvents.slice(1)),
  ];
}

function readHeredocs(
  view: CommandView,
  program: CommandProgram,
  index: number,
  context: ReadContext,
): PositionedEvents[] {
  const heredocs = view.redirections.filter(
    (redirection) => redirection.operator === '<<' || redirection.operator === '<<-',
  );
  return [
    ...heredocs.flatMap((redirection): PositionedEvents[] => {
      const heredoc = redirection.heredoc;
      if (!heredoc) return [];

      const terminator = [
        wordEvent(heredoc.delimiter),
        ...(/[\r\n]/.test(context.source[heredoc.terminatorSpan.end] ?? '')
          ? [operatorEvent(';')]
          : []),
      ];
      const body = context.suppressed.has(heredoc.bodySpan)
        ? heredocSubstitutions(view, heredoc.bodySpan).flatMap((nested) => [
            SCOPE_ENTER,
            ...readProgram(nested, { ...context, functions: new Map(context.functions) }),
            SCOPE_EXIT,
          ])
        : readText(context.source.slice(heredoc.bodySpan.start, heredoc.bodySpan.end), context);
      return [{ start: heredoc.bodySpan.start, events: [...body, ...terminator] }];
    }),

    ...(heredocs.some((redirection) => !redirection.heredoc && redirection.target)
      ? readUnterminatedHeredoc(program, index, context)
      : []),
  ];
}

function readUnterminatedHeredoc(
  program: CommandProgram,
  index: number,
  context: ReadContext,
): PositionedEvents[] {
  const connector = program.nodes.slice(index + 1).find((node) => node.kind === 'connector');
  if (!connector || connector.span.end >= program.span.end) return [];
  return [
    {
      start: connector.span.end,
      events: readText(context.source.slice(connector.span.end, program.span.end), context),
    },
  ];
}

function readText(text: string, context: ReadContext): GuardEvent[] {
  if (context.depth >= DEFAULT_COMMAND_PARSER_LIMITS.maxDepth) {
    context.flags.limited = true;
    return [];
  }
  const program = parseCommand(text, 'posix');
  if (program.status === 'limited') {
    context.flags.limited = true;
    return [];
  }

  const flags: ReadFlags = {
    invalid: false,
    limited: false,
    expansions: context.flags.expansions,
    assignmentFallbacks: context.flags.assignmentFallbacks,
  };
  const events = readProgram(program, {
    source: text,
    suppressed: new Set<CommandSpan>(),
    flags,
    depth: context.depth + 1,
    functions: new Map(),
    powershell: false,
    memberAccess: false,
    transparentWrappers: context.transparentWrappers,
  });
  context.flags.limited ||= flags.limited;
  context.flags.expansions = flags.expansions;
  return events;
}

function readWord(word: CommandWord, view: CommandView, context: ReadContext): GuardEvent[] {
  const hereString = context.powershell ? readPowerShellHereStringHeader(word.raw, 0) : null;
  if (hereString && word.provenance === 'literal') return [wordEvent(word.text)];
  const events: GuardEvent[] = [];
  const state: QuoteState = { single: false, double: hereString !== null };
  const member = context.memberAccess ? readLeadingMemberAccess(word.parts) : undefined;
  let pending = member?.text ?? '';
  let glob = false;
  const flush = () => {
    if (pending !== '' || (word.quoted && events.length === 0)) {
      events.push(wordEvent(pending, glob));
    }
    pending = '';
    glob = false;
  };

  let previousEnd = word.span.start;
  for (const part of hereString
    ? expandableHereStringBodyParts(word, hereString.bodyStart)
    : (member?.rest ?? word.parts)) {
    if (!context.powershell && part.span.start > previousEnd) flush();
    previousEnd = part.span.end;
    if (part.provenance !== 'command-substitution' && part.provenance !== 'arithmetic') {
      for (const run of scanWordText(part.raw, state, context.flags, context.powershell)) {
        if (typeof run === 'string') {
          flush();
          events.push(operatorEvent(run));
          continue;
        }
        pending += run.text;
        glob ||= run.glob;
      }
      continue;
    }

    const nested = view.nested.find(
      (program) => program.span.start >= part.span.start && program.span.end <= part.span.end,
    );
    if (state.double) {
      const quotedText = context.source.slice(part.span.start, part.span.end);
      pending += scanWordText(
        quotedText,
        { single: false, double: true },
        context.flags,
        context.powershell,
      )
        .map((run) => (typeof run === 'string' ? run : run.text))
        .join('');
      const maskedHeredocHandovers = nested
        ? readProgram(nested, context).filter(
            (event) => event.kind === 'redirection' && event.body !== undefined,
          )
        : [];
      if (maskedHeredocHandovers.length > 0) {
        events.push(SCOPE_ENTER, ...maskedHeredocHandovers, SCOPE_EXIT);
      }
      continue;
    }
    const inner = nested ? readProgram(nested, context) : [];
    if (part.raw.startsWith('`')) {
      pending += '${}';
      flush();
      events.push(SCOPE_ENTER, ...inner, SCOPE_EXIT);
      continue;
    }
    if (part.raw.startsWith('<(') || part.raw.startsWith('>(')) {
      flush();
      events.push(
        part.raw.startsWith('<(')
          ? operatorEvent('<(')
          : Object.freeze({
              kind: 'redirection' as const,
              operator: '>',
              role: 'file-write' as const,
              targetOrder: 'immediate' as const,
            }),
        SCOPE_ENTER,
        ...inner,
        ...(part.raw.endsWith(')') ? [operatorEvent(')')] : []),
        SCOPE_EXIT,
      );
      continue;
    }

    const frames = part.raw.startsWith('$((') ? 2 : 1;
    pending += '${}';
    flush();
    events.push(
      ...Array.from({ length: frames }, () => operatorEvent('(')),
      ...(frames === 1 ? [SCOPE_ENTER] : []),
      ...inner,
      ...(part.raw.endsWith(')'.repeat(frames))
        ? Array.from({ length: frames }, () => operatorEvent(')'))
        : []),
      ...(frames === 1 ? [SCOPE_EXIT] : []),
    );
  }
  flush();
  return events;
}

function readLeadingMemberAccess(parts: readonly CommandWordPart[]) {
  const variable = parts[0];
  const literal = parts[1];
  const name =
    variable?.provenance === 'variable'
      ? /^\$(?:(\w+)|\{(\w+)\})$/.exec(variable.raw)?.slice(1).find(Boolean)
      : undefined;
  const member =
    name !== undefined &&
    literal?.provenance === 'literal' &&
    ownsPowerShellMember(name, { single: false, double: false }, true)
      ? POWERSHELL_MEMBER_ACCESS.exec(literal.raw)?.[0]
      : undefined;
  if (!member || !literal) return undefined;
  return {
    text: `\${${name}${member}}`,
    rest: [
      {
        ...literal,
        raw: literal.raw.slice(member.length),
        span: { start: literal.span.start + member.length, end: literal.span.end },
      },
      ...parts.slice(2),
    ],
  };
}

function expandableHereStringBodyParts(word: CommandWord, bodyStart: number): CommandWordPart[] {
  const bodyEnd = word.raw.length - (/(?:\r\n|[\r\n])"@$/.exec(word.raw)?.[0].length ?? 0);
  return word.parts.flatMap((part) => {
    if (part.provenance === 'command-substitution') return [part];
    const raw = word.raw.slice(
      Math.max(part.span.start - word.span.start, bodyStart),
      Math.min(part.span.end - word.span.start, bodyEnd),
    );
    return raw === '' ? [] : [{ ...part, raw: raw.replace(/["']/g, '`$&') }];
  });
}

function scanWordText(
  raw: string,
  state: QuoteState,
  flags: ReadFlags,
  powershell: boolean,
): ({ text: string; glob: boolean } | string)[] {
  const runs: ({ text: string; glob: boolean } | string)[] = [];
  let text = '';
  let glob = false;
  let index = 0;
  while (index < raw.length) {
    const char = raw[index] ?? '';
    if (!state.single && !state.double && (char === '(' || char === ')')) {
      runs.push({ text, glob }, char);
      text = '';
      glob = false;
      index++;
      continue;
    }

    if (powershell && char === '`' && !state.single) {
      text += raw[index + 1] ?? '';
      index += 2;
      continue;
    }
    if (state.single && char === "'") {
      state.single = false;
      index++;
      continue;
    }
    if (state.single) {
      text += char;
      index++;
      continue;
    }
    if (state.double && char === '"') {
      state.double = false;
      index++;
      continue;
    }
    if (state.double && !powershell && char === '\\') {
      const escaped = raw[index + 1] ?? '';
      text += ['"', '\\', '$'].includes(escaped) ? escaped : `\\${escaped}`;
      index += 2;
      continue;
    }
    if (!state.double && (char === "'" || char === '"')) {
      state.single = char === "'";
      state.double = char === '"';
      index++;
      continue;
    }
    if (!state.double && !powershell && char === '\\') {
      const escaped = raw[index + 1] ?? '';
      glob ||= escaped === '*' || escaped === '?';
      text += escaped;
      index += 2;
      continue;
    }
    if (char === '$') {
      const expansion = readExpansion(raw, index, state, flags, powershell);
      text += expansion.text;
      index = expansion.next;
      continue;
    }
    glob ||= !state.double && (char === '*' || char === '?');
    text += char;
    index++;
  }
  return [...runs, { text, glob }];
}

function readExpansion(
  raw: string,
  start: number,
  state: QuoteState,
  flags: ReadFlags,
  powershell: boolean,
) {
  const char = raw[start + 1];
  if (char === '{') {
    const close = powershell
      ? findExpansionClose(raw, start + 2)
      : scanParameterExpansion(raw, start + 2, raw.length).close;
    if (close === -1) {
      flags.invalid = true;
      return { text: '', next: raw.length };
    }
    const expansion = raw.slice(start, close + 1);
    collectAssignmentFallback(expansion, state, flags, powershell);
    const member = ownsPowerShellMember(raw.slice(start + 2, close), state, powershell)
      ? (POWERSHELL_MEMBER_ACCESS.exec(raw.slice(close + 1))?.[0] ?? '')
      : '';
    return {
      text: member ? `${expansion.slice(0, -1)}${member}}` : expansion,
      next: close + 1 + member.length,
    };
  }
  const name =
    char !== undefined && SPECIAL_VARIABLE_NAME.test(char) && !(powershell && char === '_')
      ? char
      : ((powershell ? POWERSHELL_VARIABLE_NAME : /^\w*/).exec(raw.slice(start + 1))?.[0] ?? '');
  const member = ownsPowerShellMember(name, state, powershell)
    ? (POWERSHELL_MEMBER_ACCESS.exec(raw.slice(start + 1 + name.length))?.[0] ?? '')
    : '';
  return { text: `\${${name}${member}}`, next: start + 1 + name.length + member.length };
}

function ownsPowerShellMember(name: string, state: QuoteState, powershell: boolean): boolean {
  return (
    powershell &&
    !state.double &&
    /^\w+(?::\w+)*$/.test(name) &&
    !SUPPORTED_PATH_ENV_NAMES.has(name)
  );
}

function collectAssignmentFallback(
  expansion: string,
  state: QuoteState,
  flags: ReadFlags,
  powershell: boolean,
): void {
  const content = expansion.slice(2, -1);
  const name = /^[A-Za-z_][A-Za-z0-9_]*/.exec(content)?.[0];
  if (!name) return;
  const suffix = content.slice(name.length);
  const operator = [':=', '='].find((candidate) => suffix.startsWith(candidate));
  if (!operator) return;
  const runs = scanWordText(suffix.slice(operator.length), { ...state }, flags, powershell);
  flags.assignmentFallbacks.push(
    ...runs.flatMap((run) => (typeof run === 'string' || !run.text ? [] : [run.text])),
  );
}

function findExpansionClose(raw: string, start: number): number {
  let depth = 1;
  let index = start;
  while (depth > 0 && index < raw.length) {
    if (raw[index] === '{' && raw[index - 1] === '$') depth++;
    if (raw[index] === '}') depth--;
    index++;
  }
  return depth === 0 ? index - 1 : -1;
}

function normalizeConnector(operator: string): string {
  return /^[\r\n]+$/.test(operator) ? ';' : operator;
}

function operatorEvent(operator: string): GuardEvent {
  return Object.freeze({
    kind: 'operator' as const,
    operator,
    boundary: LEGACY_BOUNDARIES.has(operator),
  });
}

function boundaryOperatorEvent(operator: string): GuardEvent {
  return Object.freeze({ kind: 'operator' as const, operator, boundary: true });
}

function wordEvent(text: string, glob = false): GuardEvent {
  return Object.freeze({ kind: 'word' as const, text, glob });
}

function getRedirectionRole(operator: string) {
  if (operator === '<<' || operator === '<<<') return 'here-data' as const;
  if (operator === '<' || operator === '<&') return 'file-read' as const;
  return 'file-write' as const;
}

export function isCodeInterpreter(command: string): boolean {
  return CODE_INTERPRETERS.has(command) || /^python\d/.test(command);
}

const WRAPPER_VALUE_OPTIONS = new Map([
  [
    'sudo',
    new Set([
      '-u',
      '-g',
      '-h',
      '-p',
      '-C',
      '-D',
      '-r',
      '-t',
      '-T',
      '-U',
      '--user',
      '--group',
      '--host',
      '--prompt',
      '--chdir',
      '--role',
      '--type',
      '--other-user',
    ]),
  ],
  ['env', new Set(['-u', '-C', '-P', '-S', '--unset', '--chdir', '--split-string'])],
]);

function wrapperOptionsEnd(wrapper: string, words: readonly string[], start: number): number {
  let index = start;
  while (words[index]?.startsWith('-')) {
    index += WRAPPER_VALUE_OPTIONS.get(wrapper)?.has(words[index] ?? '') ? 2 : 1;
  }
  return index;
}

function consumerWrapperEnd(
  words: readonly string[],
  start: number,
  transparentWrappers: readonly string[],
): number {
  const word = words[start];
  if (word === undefined) return start;
  if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(word)) return start + 1;
  const uvRunCommand = uvRunCommandIndex(words, start);
  if (uvRunCommand !== start) return uvRunCommand;
  if (HEREDOC_CONSUMER_WRAPPERS.has(word)) return wrapperOptionsEnd(word, words, start + 1);
  if (!transparentWrappers.includes(getBasename(word))) return start;
  let child = start + 1;
  while (EXEC_WRAPPER_OPTION_OR_NUMBER.test(words[child] ?? '')) child++;
  return child;
}

function stripConsumerWrappers(
  words: readonly string[],
  transparentWrappers: readonly string[],
): string[] {
  let consumer = 0;
  let next = consumerWrapperEnd(words, consumer, transparentWrappers);
  while (next !== consumer) {
    consumer = next;
    next = consumerWrapperEnd(words, consumer, transparentWrappers);
  }
  return words.slice(consumer);
}

function heredocConsumerWords(view: CommandView, transparentWrappers: readonly string[]): string[] {
  const name = getCalledCommandName(view);
  const called = view.words.findIndex(
    (word) => word.provenance === 'literal' && word.text === name,
  );
  return stripConsumerWrappers(
    called < 0 ? [] : view.words.slice(called).map((word) => word.text),
    transparentWrappers,
  );
}

function isCodeInterpreterHeredocConsumer(
  view: CommandView,
  transparentWrappers: readonly string[],
): boolean {
  const name = heredocConsumerWords(view, transparentWrappers)[0];
  if (name === undefined) return false;
  const command = getBasename(name).toLowerCase();
  return isCodeInterpreter(command) && !SHELL_STDIN_INTERPRETERS.has(command);
}

function collectDataSinkHeredocSpans(
  program: CommandProgram,
  transparentWrappers: readonly string[],
): CommandSpan[] {
  return program.nodes.flatMap((node, index): CommandSpan[] => {
    if (node.kind === 'group' || node.kind === 'function') {
      return collectDataSinkHeredocSpans(node.body, transparentWrappers);
    }
    if (node.kind !== 'command') return [];
    const nestedSpans = node.nested.flatMap((nested) =>
      collectDataSinkHeredocSpans(nested, transparentWrappers),
    );
    const quotedBodies = node.redirections.flatMap((redirection) =>
      redirection.heredoc?.quotedDelimiter ? [redirection.heredoc.bodySpan] : [],
    );
    if (isCodeInterpreterHeredocConsumer(node, transparentWrappers)) {
      return [...nestedSpans, ...quotedBodies];
    }
    const next = program.nodes[index + 1];
    const piped = next?.kind === 'connector' && (next.operator === '|' || next.operator === '|&');
    if (piped || !isDataSinkHeredocConsumer(node, transparentWrappers)) return nestedSpans;
    return [
      ...nestedSpans,
      ...node.redirections.flatMap((redirection) =>
        redirection.heredoc ? [redirection.heredoc.bodySpan] : [],
      ),
    ];
  });
}

function collectHeredocBodies(
  program: CommandProgram,
): { readonly body: CommandSpan; readonly substitutions: readonly CommandSpan[] }[] {
  return program.nodes.flatMap((node) => {
    if (node.kind === 'group' || node.kind === 'function') return collectHeredocBodies(node.body);
    if (node.kind !== 'command') return [];
    return [
      ...node.nested.flatMap(collectHeredocBodies),
      ...node.redirections.flatMap((redirection) => {
        const body = redirection.heredoc?.bodySpan;
        if (!body) return [];
        return [
          {
            body,
            substitutions: heredocSubstitutions(node, body).map((nested) => nested.span),
          },
        ];
      }),
    ];
  });
}

function heredocSubstitutions(view: CommandView, body: CommandSpan): readonly CommandProgram[] {
  return view.nested.filter(
    (nested) => nested.span.start >= body.start && nested.span.end <= body.end,
  );
}

function getCalledFunctionBody(
  view: CommandView,
  functions: ReadonlyMap<string, CommandProgram>,
): CommandProgram | undefined {
  const name = getCalledCommandName(view);
  return name === undefined ? undefined : functions.get(name);
}

function isBareLiteral(word: CommandWord | undefined): word is CommandWord {
  return (
    word !== undefined && word.provenance === 'literal' && !word.quoted && word.raw === word.text
  );
}

function isBareWord(word: CommandWord | undefined, text: string): boolean {
  return isBareLiteral(word) && word.text === text;
}

function isMessageSinkConsumer(words: readonly CommandWord[]): boolean {
  if (isBareWord(words[0], 'git')) return isBareWord(words[1], 'commit');
  if (!isBareWord(words[0], 'gh') || !isBareWord(words[2], 'create')) return false;
  return isBareWord(words[1], 'pr') || isBareWord(words[1], 'issue');
}

function isOptionlessWrapperPrefix(word: CommandWord, transparentWrappers: readonly string[]) {
  return (
    isBareLiteral(word) &&
    (/^[A-Za-z_][A-Za-z0-9_]*=/.test(word.text) ||
      HEREDOC_CONSUMER_WRAPPERS.has(word.text) ||
      isExecWrapper(word.text) ||
      transparentWrappers.includes(word.text))
  );
}

function isDataSinkHeredocConsumer(
  view: CommandView,
  transparentWrappers: readonly string[],
): boolean {
  const sink = view.words.findIndex(
    (word) => !isOptionlessWrapperPrefix(word, transparentWrappers),
  );
  const words = sink < 0 ? [] : view.words.slice(sink);
  const isDataSink =
    isBareWord(words[0], 'cat') || isBareWord(words[0], 'tee') || isMessageSinkConsumer(words);
  return (
    isDataSink &&
    !view.words.some(hasOutputProcessSubstitution) &&
    !view.redirections.some((redirection) => hasOutputProcessSubstitution(redirection.target))
  );
}

function hasOutputProcessSubstitution(word: CommandWord | undefined): boolean {
  return (
    word?.parts.some(
      (part) => part.provenance === 'command-substitution' && part.raw.startsWith('>('),
    ) ?? false
  );
}
