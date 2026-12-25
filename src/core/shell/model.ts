export type ShellKind = 'posix' | 'powershell' | 'auto';

export type CommandDialect = Exclude<ShellKind, 'auto'>;

export type CommandParseStatus = 'complete' | 'partial' | 'invalid' | 'limited';

export type CommandSpan = {
  readonly start: number;
  readonly end: number;
};

export type CommandIssue = {
  readonly code: string;
  readonly message: string;
};

export type WordProvenance =
  | 'literal'
  | 'variable'
  | 'command-substitution'
  | 'arithmetic'
  | 'glob'
  | 'unknown';

export type CommandWordPart = {
  readonly raw: string;
  readonly span: CommandSpan;
  readonly provenance: WordProvenance;
};

export type CommandWord = {
  readonly kind: 'word';
  readonly text: string;
  readonly raw: string;
  readonly span: CommandSpan;
  readonly provenance: WordProvenance;
  readonly quoted: boolean;
  readonly parts: readonly CommandWordPart[];
};

export type CommandHeredoc = {
  readonly body: string;
  readonly delimiter: string;
  readonly quotedDelimiter: boolean;
  readonly bodySpan: CommandSpan;
  readonly terminatorSpan: CommandSpan;
};

export type CommandRedirection = {
  readonly kind: 'redirection';
  readonly operator: string;
  readonly span: CommandSpan;
  readonly fd?: number;
  readonly target?: CommandWord;
  readonly heredoc?: CommandHeredoc;
};

export type CommandView = {
  readonly kind: 'command';
  readonly dialect: CommandDialect;
  readonly source: string;
  readonly span: CommandSpan;
  readonly words: readonly CommandWord[];
  readonly redirections: readonly CommandRedirection[];
  readonly nested: readonly CommandProgram[];

  readonly displayText: string;
};

export function hasOutputProcessSubstitution(word: CommandWord | undefined): boolean {
  return (
    word?.parts.some(
      (part) => part.provenance === 'command-substitution' && part.raw.startsWith('>('),
    ) ?? false
  );
}

export function isDynamicExecutable(
  dialect: CommandDialect,
  words: readonly CommandWord[],
): boolean {
  if (dialect !== 'powershell') {
    return words[0]?.provenance === 'command-substitution';
  }
  const executableIndex = words[0]?.text === '&' || words[0]?.text === '.' ? 1 : 0;
  const executable = words[executableIndex];
  return (
    executable !== undefined &&
    (executable.provenance !== 'literal' ||
      (executableIndex === 0 && isPowerShellHereString(executable)))
  );
}

const POWERSHELL_VALUE_OPERATOR = /^[-+*/%](?!=)/;

export function isPowerShellValueStatement(command: CommandView): boolean {
  return (
    command.dialect === 'powershell' &&
    /^[$"]/.test(command.words[0]?.raw ?? '') &&
    POWERSHELL_VALUE_OPERATOR.test(command.words[1]?.raw ?? '-') &&
    command.nested.length === 0 &&
    command.redirections.length === 0 &&
    !command.words.some(
      (word) => !(word.quoted && word.provenance === 'literal') && /[({]/.test(word.raw),
    )
  );
}

const POWERSHELL_HERE_STRING_HEADER = /^@(['"])[ \t]*(?:\r\n|[\r\n])/;

export function readPowerShellHereStringHeader(source: string, index: number) {
  const header = POWERSHELL_HERE_STRING_HEADER.exec(source.slice(index));
  const quote = header?.[1];
  return header && quote ? { quote, bodyStart: index + header[0].length } : null;
}

function isPowerShellHereString(word: CommandWord): boolean {
  return readPowerShellHereStringHeader(word.raw, 0) !== null;
}

const ASSIGNMENT_PREFIX = /^[A-Za-z_][A-Za-z0-9_]*=/;

export function isBareLiteral(word: CommandWord | undefined): word is CommandWord {
  return word?.provenance === 'literal' && !word.quoted && word.raw === word.text;
}

export function isBareWord(word: CommandWord | undefined, text: string) {
  return isBareLiteral(word) && word.text === text;
}

export function isBarePowerShellCallOperator(word: CommandWord | undefined) {
  return isBareLiteral(word) && (word.text === '&' || word.text === '.');
}

export function getCalledCommandName(view: CommandView): string | undefined {
  let start = 0;
  if (isBareWord(view.words[start], 'time')) {
    start++;
    if (isBareWord(view.words[start], '-p')) start++;
    if (isBareWord(view.words[start], '--')) start++;
  }
  if (isBareWord(view.words[start], '!')) start++;
  const command = view.words.slice(start).find((word) => !ASSIGNMENT_PREFIX.test(word.text));

  return command?.provenance === 'literal' ? command.text : undefined;
}

export function getCalledFunctionBody(
  view: CommandView,
  functions: ReadonlyMap<string, CommandProgram>,
): CommandProgram | undefined {
  const name = getCalledCommandName(view);
  return name === undefined ? undefined : functions.get(name);
}

/** @internal */
export type CommandConnector = {
  readonly kind: 'connector';
  readonly operator: string;
  readonly span: CommandSpan;
};

export type CommandGroup = {
  readonly kind: 'group';
  readonly style: 'subshell' | 'brace';
  readonly span: CommandSpan;
  readonly body: CommandProgram;
};

export type CommandFunction = {
  readonly kind: 'function';
  readonly name: string;
  readonly span: CommandSpan;
  readonly body: CommandProgram;
};

/** @internal */
export type CommandUnknown = {
  readonly kind: 'unknown';
  readonly source: string;
  readonly span: CommandSpan;
};

export type CommandNode =
  | CommandView
  | CommandConnector
  | CommandGroup
  | CommandFunction
  | CommandUnknown;

export type CommandProgram = {
  readonly kind: 'program';
  readonly dialect: CommandDialect;
  readonly source: string;
  readonly span: CommandSpan;
  readonly status: CommandParseStatus;
  readonly issues: readonly CommandIssue[];
  readonly nodes: readonly CommandNode[];
};

export function countProgramWords(program: CommandProgram): number {
  let count = 0;
  for (const node of program.nodes) {
    if (node.kind === 'group' || node.kind === 'function') count += countProgramWords(node.body);
    if (node.kind === 'command') {
      count += node.words.length;
      for (const nested of node.nested) count += countProgramWords(nested);
    }
  }
  return count;
}

export type CommandParserLimits = {
  readonly maxInputLength: number;
  readonly maxWords: number;
  readonly maxDepth: number;
};

export const DEFAULT_COMMAND_PARSER_LIMITS: CommandParserLimits = Object.freeze({
  maxInputLength: 131_072,
  maxWords: 16_384,
  maxDepth: 64,
});

export function inputLimitProgram(
  source: string,
  dialect: CommandDialect,
  maxInputLength: number,
): CommandProgram {
  return {
    kind: 'program',
    dialect,
    source,
    span: { start: 0, end: source.length },
    status: 'limited',
    issues: [
      { code: 'input-limit', message: `command exceeds ${maxInputLength} UTF-16 code units` },
    ],
    nodes: [],
  };
}

export function createCommandAccumulator() {
  return {
    words: [] as CommandWord[],
    redirections: [] as CommandRedirection[],
    nested: [] as CommandProgram[],
    start: -1,
    end: -1,
    reset() {
      this.words = [];
      this.redirections = [];
      this.nested = [];
      this.start = -1;
      this.end = -1;
    },
  };
}

export function appendAccumulatedCommand(
  nodes: CommandNode[],
  accumulator: ReturnType<typeof createCommandAccumulator>,
  command: CommandView,
) {
  nodes.push(command);
  accumulator.reset();
}

export function createCommandWordParts(source: string) {
  const parts: CommandWordPart[] = [];
  return {
    parts,
    push: (start: number, end: number, provenance: WordProvenance) => {
      if (end <= start) return;
      parts.push({ raw: source.slice(start, end), span: { start, end }, provenance });
    },
  };
}

export function createCommandWord(
  word: Omit<CommandWord, 'kind' | 'parts'> & Pick<Partial<CommandWord>, 'parts'>,
): CommandWord {
  const parts = word.parts ?? [
    {
      raw: word.raw,
      span: word.span,
      provenance: word.provenance,
    },
  ];
  return { kind: 'word', ...word, parts };
}

export function createParsedCommandWord(
  source: string,
  start: number,
  end: number,
  text: string,
  provenance: WordProvenance,
  quoted: boolean,
  parts?: CommandWordPart[],
) {
  return createCommandWord({
    text,
    raw: source.slice(start, end),
    span: { start, end },
    provenance,
    quoted,
    ...(parts ? { parts } : {}),
  });
}
