import{c,s,n,ct,k,b,we,Ct,He,lt,I,Et,ut,a,Rt,o,R,i,le,r,v,Ce,V,_t,Tt,m,Ee,ke,Pt,F,ne,ue,_,It,O,x,de,q,p,N,re,dt,pt,j,T,L,Re,_e,We,pe,f,e,Be,$e,ze,Te,ft,mt,fe,je,Ve,me,qe,K,J,Ke,Pe,h,C,ht,u,Y,yt,Z,oe,ie,bt,Je,he,vt,xt,P,D,Ye,St,Xe,S,Qe,ye,Ae,E,y,w,U,Dt,et,tt,nt,rt,ot,it,g,H}from"./chunks/index-y1k8gaya.js";import{d,G,l,Ue,t,be,st,wt}from"./chunks/index-ggsf1mx8.js";import{ae,Q,at,W,B}from"./chunks/index-w6zerb1c.js";var nf=["-h","--help"];function dn(A,M){let z=Object.entries(A.booleans??{}),X=Object.entries(A.values??{}),ee=Object.entries(A.lists??{}),te=Object.fromEntries(z.map(([De])=>[De,!1])),se={},ce=Object.fromEntries(ee.map(([De])=>[De,[]])),ge=[],ve=[],xe=!1,Se=-1;for(let[De,Oe]of M.entries()){if(De<=Se)continue;if(Oe==="--"){ge.push(...M.slice(De+1));break}if(nf.includes(Oe)){xe=!0;continue}let Ie=z.find(([,Ze])=>Ze.includes(Oe));if(Ie){te[Ie[0]]=!0;continue}let Ne=X.find(([,Ze])=>Ze.includes(Oe));if(Ne){let Ze=M[De+1];if(Ze===void 0||Ze.startsWith("-")){ve.push(`${Oe} requires a value`);continue}se[Ne[0]]=Ze,Se=De+1;continue}let Le=ee.find(([,Ze])=>Ze.includes(Oe));if(Le){let Ze=M.slice(De+1),Me=Ze.findIndex((on)=>on.startsWith("-")),nn=Ze.slice(0,Me===-1?Ze.length:Me);if(nn.length===0){ve.push(`${Oe} requires at least one value`);continue}ce[Le[0]]=[...ce[Le[0]]??[],...nn],Se=De+nn.length;continue}if(Oe.startsWith("-")){ve.push(`Unknown option for ${A.label}: ${Oe}`);continue}if(A.positionals==="tail"){ge.push(...M.slice(De));break}ge.push(Oe)}if(A.positionals!=="list"&&A.positionals!=="tail")ve.push(...ge.map((De)=>`Unexpected argument for ${A.label}: ${De}`));return{flags:te,values:se,lists:ce,positionals:ge,help:xe,errors:ve}}function En(A){for(let M of A)console.error(M);return A.length>0}import{readdirSync as cf,statSync as Ki,unlinkSync as df}from"node:fs";import{basename as Ji,dirname as uf,isAbsolute as pf,join as ff,relative as mf,resolve as gf,sep as hf}from"node:path";var qi=(A)=>{let M=Date.now()-new Date(A).getTime();if(!Number.isFinite(M))return"";let z=Math.floor(M/60000),X=Math.floor(z/60),ee=Math.floor(X/24);if(ee>0)return`${ee}d ago`;if(X>0)return`${X}h ago`;if(z>0)return`${z}m ago`;return"just now"},qo=(A)=>{let M=(A??"").trim().split(/\s+/).filter((ee)=>ee&&!/^[A-Za-z_][A-Za-z0-9_]*=/.test(ee)),z=M[0]?.split("/").pop();if(!z)return null;let X=M[1];return X&&/^[a-z][a-z0-9-]*$/.test(X)?`${z} ${X}`:z};function Vi(A){let M=(ee)=>`${ee.sessionId}
${qo(ee.segment||ee.command)}`,z=A.filter((ee)=>ee.decision!=="allow"),X=z.filter((ee)=>ee.sessionId).reduce((ee,te)=>ee.set(M(te),(ee.get(M(te))??0)+1),new Map);return new Set(z.filter((ee)=>ee.failureStage||(X.get(M(ee))??0)>=2))}import{existsSync as tf,readdirSync as rf,readFileSync as of}from"node:fs";import{join as sf}from"node:path";function Gn(A,M){try{return rf(A,{withFileTypes:!0,encoding:"utf8"}).flatMap((z)=>{let X=sf(A,z.name);if(z.isDirectory())return Gn(X,M);if(z.name.endsWith(".jsonl"))return[X];return[]})}catch{if(M&&tf(A))M.count++;return[]}}var af=["segment","reason","sessionId","decision","agent","ruleId","failureStage"];function lf(A){if(!A||typeof A!=="object"||Array.isArray(A))return!1;let M=A;if(typeof M.ts!=="string"||typeof M.command!=="string")return!1;return af.every((z)=>M[z]===void 0||typeof M[z]==="string")}function Ot(A,M){try{return of(A,"utf-8").split(`
`).filter(Boolean).flatMap((z)=>{try{let X=JSON.parse(z);if(!lf(X)){if(M)M.count++;return[]}return[X]}catch{if(M)M.count++;return[]}})}catch{if(M)M.count++;return[]}}function un(A){return Array.from(A,(M)=>{let z=M.charCodeAt(0);if(z<=31||z>=127&&z<=159)return`\\x${z.toString(16).padStart(2,"0")}`;return M}).join("")}function yf(A,M){let z=ae(A),X=dn({label:"logs",booleans:{all:["--all"],suspect:["--suspect"],json:["--json"],pruneLegacy:["--prune-legacy"],dryRun:["--dry-run"]},values:{id:["--id"],limit:["--limit"],since:["--since"],agent:["--agent"],rule:["--rule"],session:["--session"],project:["--project"]}},M);if(En(X.errors))return null;if(X.values.id!==void 0&&!/^[a-f0-9]{16}$/.test(X.values.id))return console.error("--id must be 16 hexadecimal characters"),null;let ee=X.values.limit===void 0?20:zi(X.values.limit);if(ee===null)return console.error("--limit must be a positive number"),null;let te=X.values.since===void 0?Math.min(30,z):zi(X.values.since);if(te===null||te>z)return console.error(`--since must be a positive number of days no greater than ${z}`),null;let se={limit:ee,limitExplicit:X.values.limit!==void 0,since:te,sinceExplicit:X.values.since!==void 0,all:X.flags.all,json:X.flags.json,suspect:X.flags.suspect,pruneLegacy:X.flags.pruneLegacy,dryRun:X.flags.dryRun,id:X.values.id,agent:X.values.agent,rule:X.values.rule,session:X.values.session,project:X.values.project===void 0?void 0:gf(X.values.project)};if(se.id&&(se.agent!==void 0||se.rule!==void 0||se.session!==void 0||se.project!==void 0||se.suspect||se.sinceExplicit||se.limitExplicit))return console.error("--id cannot be combined with --agent, --rule, --session, --project, --suspect, --since, or --limit"),null;if(se.pruneLegacy&&(se.id!==void 0||se.agent!==void 0||se.rule!==void 0||se.session!==void 0||se.project!==void 0||se.suspect||se.all||se.sinceExplicit||se.limitExplicit))return console.error("--prune-legacy cannot be combined with --id, --agent, --rule, --session, --project, --suspect, --all, --since, or --limit"),null;if(se.dryRun&&!se.pruneLegacy)return console.error("--dry-run requires --prune-legacy"),null;return se}async function Wi(A,M,z={}){let X=yf(A,M);if(!X)return 1;let ee=z.logsDir??W(A);if(X.pruneLegacy)return vf(ee,X.json,X.dryRun);if(!ee)return console.log(X.json?"[]":X.id?`No retained audit log entry found for id ${un(X.id)}.`:"No audit log entries found."),0;Q(A,ee);let te={count:0},se=Gn(ee,te).flatMap((Se)=>Ot(Se,te).map((De)=>({entry:De,file:Se})));if(te.count>0)console.error(`warning: ${te.count} audit log ${te.count===1?"source":"sources"} could not be read; these results are incomplete`);if(X.id)return Cf(se,X,z.timeZone);let ce=Date.now()-X.since*24*60*60*1000,ge=se.filter((Se)=>xf(Se,X,ee,ce)),ve=X.suspect?Vi(ge.map((Se)=>Se.entry)):null,xe=(ve?ge.filter((Se)=>ve.has(Se.entry)):ge).sort((Se,De)=>Date.parse(De.entry.ts)-Date.parse(Se.entry.ts)).slice(0,X.limit);if(X.json)return console.log(JSON.stringify(xe.map((Se)=>Se.entry),null,2)),0;if(xe.length===0)return console.log("No audit log entries found."),0;for(let Se of xe)console.log(Rf(Se.entry,z.timeZone));return 0}function vf(A,M,z){let X=A?wf(A).map((ce)=>ff(A,ce)):[];if(z)return bf(X,M);let ee=[],te=0,se=0;for(let ce of X){let ge=Ki(ce,{throwIfNoEntry:!1})?.size??0,ve=kf(ce);if(ve){ee.push(`${Ji(ce)}: ${ve}`);continue}te++,se+=ge}if(M)return console.log(JSON.stringify({removedFiles:te,removedBytes:se,failedFiles:ee.length})),ee.length===0?0:1;console.log(te===0&&ee.length===0?"No legacy audit log files found.":`Removed ${te} legacy audit log ${te===1?"file":"files"} (${Yi(se)}).`);for(let ce of ee)console.error(`Could not remove ${un(ce)}`);if(console.log("Nested v2 audit logs were not changed."),te>0)console.log("This deletion cannot be undone.");return ee.length===0?0:1}function bf(A,M){let z=A.reduce((X,ee)=>X+(Ki(ee,{throwIfNoEntry:!1})?.size??0),0);if(M)return console.log(JSON.stringify({dryRun:!0,files:A.length,bytes:z})),0;if(console.log(A.length===0?"No legacy audit log files found.":`Would remove ${A.length} legacy audit log ${A.length===1?"file":"files"} (${Yi(z)}).`),console.log("Nested v2 audit logs are not included."),A.length>0)console.log("Run the same command without --dry-run to delete them.");return 0}function wf(A){try{return cf(A,{withFileTypes:!0}).filter((M)=>M.isFile()&&M.name.endsWith(".jsonl")).map((M)=>M.name)}catch{return[]}}function kf(A){try{return df(A),null}catch(M){return M instanceof Error?M.message:String(M)}}function Yi(A){let M=["B","KiB","MiB","GiB"],z=Math.min(Math.floor(Math.log2(Math.max(A,1))/10),M.length-1);return`${Math.round(A/1024**z*10)/10} ${M[z]}`}function Cf(A,M,z){let X=A.filter((te)=>te.entry.id===M.id);if(X.length>1)return console.error(`Multiple audit log entries found for id ${un(M.id??"")}.`),1;if(M.json)return console.log(JSON.stringify(X.map((te)=>te.entry),null,2)),0;let ee=X[0];if(!ee)return console.log(`No retained audit log entry found for id ${un(M.id??"")}.`),0;return console.log(Ef(ee.entry,z)),0}function xf(A,M,z,X){if(!M.all&&A.entry.decision==="allow")return!1;if(Date.parse(A.entry.ts)<X)return!1;if(M.agent!==void 0&&A.entry.agent!==M.agent)return!1;if(M.rule!==void 0&&A.entry.ruleId!==M.rule)return!1;if(M.session!==void 0&&!Sf(A,z,M.session))return!1;if(M.project!==void 0&&!Pf(A.entry.cwd,M.project))return!1;return!0}function Sf(A,M,z){if(A.entry.sessionId===z)return!0;return uf(A.file)===M&&Ji(A.file,".jsonl")===z}function Pf(A,M){if(!A)return!1;let z=mf(M,A);return z!==".."&&!z.startsWith(`..${hf}`)&&!pf(z)}function Rf(A,M){let z=un(A.id??"-"),X=un(A.decision??"deny"),ee=A.cwd?`  [${un(A.cwd)}]`:"",te=A.segment||A.command,se=te===A.command?"":"↳ ",ce=te.length>50?`${te.slice(0,50)}…`:te;return`${z.padEnd(16)}  ${un(Zi(A.ts,M))}  ${X.padEnd(5)}  ${un(A.agent??"-").padEnd(15)}  ${un(A.ruleId??"-").padEnd(20)}  ${se}${un(ce)}${ee}`}function Ef(A,M){let z=(ee)=>un(ee===void 0||ee===null||ee===""?"-":ee),X=A.shape?`${A.agent??"-"} (shape: ${A.shape})`:A.agent??"-";return[`id:        ${z(A.id)}`,`ts:        ${z(Zi(A.ts,M))}`,`decision:  ${z(A.decision)}`,`agent:     ${z(X)}`,`level:     ${z(A.level)}`,`tool:      ${z(A.toolName)}`,`rule:      ${z(A.ruleId)}`,`intent:    ${z(A.intent)}`,`stage:     ${z(A.failureStage)}`,`error:     ${z(A.errorCode)}`,`session:   ${z(A.sessionId)}`,`cwd:       ${z(A.cwd)}`,`version:   ${z(A.v)}`,`truncated: ${z(A.truncated===!0?"yes":void 0)}`,`reason:    ${z(A.reason)}`,`command:   ${z(A.command)}`,`segment:   ${z(A.segment)}`].join(`
`)}function Zi(A,M){let z=new Date(A);if(Number.isNaN(z.getTime()))return A;return new Intl.DateTimeFormat("sv-SE",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:M}).format(z)}function zi(A){let M=Number(A);return Number.isFinite(M)&&M>0?M:null}var Xi={name:"doctor",aliases:["--doctor"],description:"Run diagnostic checks to verify installation and configuration",usage:"doctor [options]",options:[{flags:"--json",description:"Output diagnostics as JSON"},{flags:"--skip-update-check",description:"Skip npm registry version check"},{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net doctor","cc-safety-net doctor --json","cc-safety-net doctor --skip-update-check"]};var Qi={name:"explain",description:"Show step-by-step analysis trace of how a command would be analyzed",usage:"explain [options] <command>",argument:"<command>",options:[{flags:"--json",description:"Output analysis as JSON"},{flags:"--cwd",argument:"<path>",description:"Use custom working directory"},{flags:"--shell",argument:"<auto|posix|powershell>",description:"Parse the command as this shell (default: auto)"},{flags:"-h, --help",description:"Show this help"}],examples:['cc-safety-net explain "git reset --hard"','cc-safety-net explain --json "rm -rf /"','cc-safety-net explain --cwd /tmp "git status"',"cc-safety-net explain --shell posix 'rmdir /s /q d:\\'"]};var ea={name:"gui",description:"Open the local policy editor GUI",usage:"gui [options]",options:[{flags:"--no-open",description:"Print the URL without opening a browser"},{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net gui","cc-safety-net gui --no-open"]};var er=["npx","--offline","--no-install","@deepseek-ai/dsh","--version"],na="@deepseek-ai/dsh@latest",ta=["npx","--offline","--no-install","@deepseek-ai/dsh@latest","--version"],ra=["cursor-agent","--version"],oa=[{id:"antigravity-cli",displayName:"Antigravity CLI",runtime:{flags:["-ac","--agy-cli"],description:"Run as Antigravity CLI PreToolUse hook",legacyTopLevelFlags:[]},install:{flag:"--agy-cli",artifactKind:"plugin",probeCommand:["agy","--version"]}},{id:"claude-code",displayName:"Claude Code",runtime:{displayName:"Coding CLI",flags:["-cc","--coding-cli"],legacyFlags:["--claude-code"],description:"Run as Coding CLI PreToolUse hook",legacyTopLevelFlags:["-cc","--claude-code"]},install:{flag:"--claude-code",artifactKind:"plugin",probeCommand:["claude","--version"]}},{id:"codex",displayName:"Codex",runtime:{flags:["-cx","--codex"],description:"Run as a Codex PreToolUse hook",legacyTopLevelFlags:[]},install:{flag:"--codex",artifactKind:"plugin",probeCommand:["codex","--version"]}},{id:"copilot-cli",displayName:"GitHub Copilot CLI",runtime:{flags:["-cp","--copilot-cli"],description:"Run as GitHub Copilot CLI PreToolUse hook",legacyTopLevelFlags:["-cp","--copilot-cli"]},install:{flag:"--copilot-cli",artifactKind:"plugin",probeCommand:["copilot","--version"]}},{id:"gemini-cli",displayName:"Gemini CLI",runtime:{flags:["-gc","--gemini-cli"],description:"Run as Gemini CLI BeforeTool hook",legacyTopLevelFlags:["-gc","--gemini-cli"]},install:{flag:"--gemini-cli",artifactKind:"extension",probeCommand:["gemini","--version"]}},{id:"grok-build",displayName:"Grok Build",runtime:{flags:["-gb","--grok-build"],description:"Run as Grok Build PreToolUse hook",legacyTopLevelFlags:[]},install:{flag:"--grok-build",artifactKind:"hook config",probeCommand:["grok","--version"]}},{id:"hermes-agent",displayName:"Hermes Agent",runtime:{flags:["-ha","--hermes-agent"],description:"Run as Hermes Agent pre_tool_call hook",legacyTopLevelFlags:[]},install:{flag:"--hermes-agent",artifactKind:"plugin",probeCommand:["hermes","--version"]}},{id:"kimi-code",displayName:"Kimi Code",runtime:{flags:["-kc","--kimi-code"],description:"Run as Kimi Code PreToolUse hook",legacyTopLevelFlags:[]},install:{flag:"--kimi-code",artifactKind:"hook config",probeCommand:["kimi","--version"]}},{id:"openclaw",displayName:"OpenClaw",install:{flag:"--openclaw",artifactKind:"plugin",probeCommand:["openclaw","--version"]}},{id:"opencode",displayName:"OpenCode",install:{flag:"--opencode",artifactKind:"plugin",probeCommand:["opencode","--version"]}},{id:"pi",displayName:"Pi",install:{flag:"--pi",artifactKind:"package",probeCommand:["pi","--version"]}},{id:"cursor",displayName:"Cursor",runtime:{flags:["-cu","--cursor"],description:"Run as Cursor preToolUse hook",legacyTopLevelFlags:[]},install:{flag:"--cursor",artifactKind:"hook config",probeCommand:["cursor","--version"]}},{id:"deepseek-harness",displayName:"DeepSeek Harness",install:{flag:"--deepseek-harness",artifactKind:"package",probeCommand:er}},{id:"devin",displayName:"Devin CLI",runtime:{flags:["-dv","--devin"],description:"Run as Devin CLI PreToolUse hook",legacyTopLevelFlags:[]},install:{flag:"--devin",artifactKind:"hook config",probeCommand:["devin","--version"]}},{id:"droid",displayName:"Factory Droid",runtime:{flags:["-fd","--droid"],description:"Run as Factory Droid PreToolUse hook",legacyTopLevelFlags:[]},install:{flag:"--droid",artifactKind:"hook config",probeCommand:["droid","--version"]}},{id:"vscode",displayName:"VS Code",install:{flag:"--vscode",artifactKind:"plugin",probeCommand:["code","--version"]}},{id:"amp",displayName:"Amp Code",install:{flag:"--amp",artifactKind:"plugin",probeCommand:["amp","--version"]}}],Vo=oa.slice().sort((A,M)=>A.displayName.localeCompare(M.displayName,"en")),_r=Vo.map((A)=>A.id).sort((A,M)=>Number(M==="claude-code")-Number(A==="claude-code")),nr=Vo.filter((A)=>("runtime"in A)).map((A)=>({id:A.id,displayName:"displayName"in A.runtime?A.runtime.displayName:A.displayName,flags:A.runtime.flags,legacyFlags:"legacyFlags"in A.runtime?A.runtime.legacyFlags:[],description:A.runtime.description,legacyTopLevelFlags:A.runtime.legacyTopLevelFlags})),wn=Vo.map((A)=>({id:A.id,...A.install})),Af=Object.fromEntries(oa.map((A)=>[A.id,A.displayName]));function ln(A){return Af[A]}var _f=nr.map((A)=>({flags:A.flags.join(", "),description:A.description})),If=nr.flatMap((A)=>A.flags.map((M)=>`cc-safety-net hook ${M}`)),sa={name:"hook",description:"Run as an agent CLI hook (reads JSON from stdin)",usage:"hook INTEGRATION_FLAG",options:[..._f,{flags:"-h, --help",description:"Show this help"}],examples:If};var ia={name:"install",description:"Install CC Safety Net into a coding agent CLI",usage:"install [TARGET_FLAG]",options:[...wn.map((A)=>({flags:A.flag,description:`Install ${ln(A.id)} ${A.artifactKind}`})),{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net install",...wn.map((A)=>`cc-safety-net install ${A.flag}`)]},aa={name:"uninstall",description:"Uninstall CC Safety Net from a coding agent CLI",usage:"uninstall [TARGET_FLAG]",options:[...wn.map((A)=>({flags:A.flag,description:`Uninstall ${ln(A.id)} ${A.artifactKind}`})),{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net uninstall",...wn.map((A)=>`cc-safety-net uninstall ${A.flag}`)]},la={name:"update",description:"Update every installed CC Safety Net integration to the latest version",usage:"update",options:[{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net update"]};var ca={name:"logs",description:"Browse audit log entries recorded by hooks",usage:"logs [options]",options:[{flags:"--id",argument:"<id>",description:"Show one entry from retained history by its 16-character id (not guaranteed once it is older than the configured retention)"},{flags:"--limit",argument:"<n>",description:"Maximum entries to print",default:"20"},{flags:"--since",argument:"<days>",description:"Only include entries newer than this many days (max: the configured audit retention, 1-365)",default:"30"},{flags:"--agent",argument:"<name>",description:"Filter by agent name"},{flags:"--rule",argument:"<ruleId>",description:"Filter by rule id"},{flags:"--session",argument:"<id>",description:"Filter by session id"},{flags:"--project",argument:"<path>",description:"Filter by project path"},{flags:"--suspect",description:"Only denials that look like false positives"},{flags:"--all",description:"Include allow entries"},{flags:"--prune-legacy",description:"Permanently delete all legacy root-level logs; nested logs are untouched"},{flags:"--dry-run",description:"With --prune-legacy, report what would be deleted and delete nothing"},{flags:"--json",description:"Output entries as JSON"},{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net logs --id 3fa9c2d1a70e8b42","cc-safety-net logs --agent claude-code","cc-safety-net logs --project . --since 7","cc-safety-net logs --suspect --since 7","cc-safety-net logs --json","cc-safety-net logs --prune-legacy --dry-run","cc-safety-net logs --prune-legacy"]};var Ir={name:"policy",description:"Check and apply project or user policy proposals",usage:"policy <subcommand>",subcommands:[{usage:"check <file>",description:"Validate a policy proposal and print its diff"},{usage:"apply <file>",description:"Apply a proposal after confirming in a terminal"}],options:[{flags:"-g, --global",description:"Use the user-scope policy instead of the project one"},{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net policy check proposal.json","cc-safety-net policy apply proposal.json","cc-safety-net policy apply proposal.json --global"]};var zo=[{flags:"--ref",argument:"<ref>",description:"Use a branch, tag, or commit"},{flags:"--only",argument:"<rulebook...>",description:"Add only these repository rulebooks"},{flags:"-g, --global",description:"Use user-scope rule config"},{flags:"-h, --help",description:"Show this help"}],Ko=["cc-safety-net rule add project-rules","cc-safety-net rule add acme/safety-rules","cc-safety-net rule add acme/safety-rules --only aws gcloud","cc-safety-net rule add acme/safety-rules --ref v2 --only aws","cc-safety-net rule add --only terraform aws"],Nt={name:"rule",description:"Manage CC Safety Net rule config and rulebook sources",usage:"rule <subcommand>",subcommands:[{usage:"init [--example]",description:"Create inert rule config"},{usage:"add [source] [--ref <ref>] [--only <rulebook...>]",description:"Add rulebook sources and sync"},{usage:"remove <source>",description:"Remove a rulebook source and sync"},{usage:"update [source]",description:"Re-fetch and vendor remote rulebooks"},{usage:"sync",description:"Deprecated: migrate lock and cache leftovers"},{usage:"list",description:"List active rulebooks"},{usage:"wrapper add <command>",description:"Trust a transparent command wrapper"},{usage:"wrapper remove <command>",description:"Remove a transparent command wrapper"},{usage:"wrapper list",description:"List transparent command wrappers"},{usage:"tool add <name...> [--cwd-arg <name> | --no-cwd-arg] [--project]",description:"Analyze community shell tools (user scope by default)"},{usage:"tool remove <name...> [--project]",description:"Stop analyzing declared tools"},{usage:"tool list",description:"List declared command tools in both scopes"},{usage:"migrate [--cleanup]",description:"Migrate legacy inline rules"},{usage:"doc",description:"Print the rulebook authoring guide"},{usage:"verify",description:"Validate rule config files"}],options:[{flags:"-g, --global",description:"Use user-scope rule config"},{flags:"--cleanup",description:"Delete legacy files after rule migrate verifies them"},{flags:"--delete-source",description:"Delete clean local source directory on remove"},{flags:"--example",description:"Create an inactive example rulebook with rule init"},{flags:"--project",description:"Use project-scope rule config with rule tool"},{flags:"--cwd-arg",argument:"<name>",description:"Name the working-directory argument with rule tool add"},{flags:"--no-cwd-arg",description:"Read no working-directory argument with rule tool add, for a remote tool"},...zo.slice(0,2),{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net rule init","cc-safety-net rule init --example","cc-safety-net rule wrapper add rtk","cc-safety-net rule tool add ops_bash","cc-safety-net rule tool add ops_run_background --cwd-arg cwd --project","cc-safety-net rule tool add phone_shell --no-cwd-arg",...Ko,"cc-safety-net rule update","cc-safety-net rule migrate --cleanup","cc-safety-net rule verify"]};var da={name:"status",description:"Show what the runtime is enforcing right now",usage:"status",options:[{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net status"]};var ua={name:"statusline",description:"Print status line with mode indicators for shell integration",usage:"statusline --claude-code",options:[{flags:"-cc, --claude-code",description:"Print status line for Claude Code"},{flags:"-h, --help",description:"Show this help"}],examples:["cc-safety-net statusline -cc","cc-safety-net statusline --claude-code"]};var Tr=[da,Xi,ca,Qi,Nt,Ir,ia,la,aa,sa,ea,ua];function Tf(A){return A.aliases??[]}function $r(A){let M=A.toLowerCase();return Tr.find((z)=>z.name.toLowerCase()===M||Tf(z).some((X)=>X.toLowerCase()===M))}import{existsSync as vy}from"node:fs";import{basename as $f}from"node:path";function Or(A,M=7,z=W(A)){let X=Date.now()-M*24*60*60*1000,ee=[],te=new Set,se=0,ce,ge,ve,xe;if(z)Q(A,z);let Se={count:0},De=z?Gn(z,Se):[];for(let Ie of De)for(let Ne of Ot(Ie,Se)){if(Ne.decision==="allow")continue;let Le=new Date(Ne.ts).getTime();if(Le>=X){if(se++,te.add(Ne.sessionId??$f(Ie,".jsonl")),ge===void 0||Le<=ge)ce=Ne.ts,ge=Le;if(xe===void 0||Le>xe)ve=Ne.ts,xe=Le;Of(ee,Ne,Le)}}let Oe=ee.map((Ie)=>({timestamp:Ie.ts,command:Ie.command,reason:Ie.reason,relativeTime:qi(new Date(Ie.ts))}));return{totalBlocked:se,sessionCount:te.size,recentEntries:Oe,oldestEntry:ce,newestEntry:ve,unreadable:Se.count}}function Of(A,M,z){let X=A.findIndex((ee)=>z>new Date(ee.ts).getTime());if(X===-1){if(A.length<3)A.push(M);return}if(A.splice(X,0,M),A.length>3)A.pop()}import{dirname as Vf}from"node:path";import{dirname as Df,join as Nf,resolve as Lf}from"node:path";var jf="config.json";function mn(A,M,z,X){v(Ff(A),`${JSON.stringify(M,null,2)}
`,z,X)}function Ff(A){return typeof A==="string"?le(A):A}function Wo(A){return{errors:fe(Mf(A),": "," "),ruleNames:new Set(qe(A).map((M)=>M.toLowerCase()))}}var Hf="must match pattern (letters, numbers, hyphens, underscores; max 64 chars)",pa="must match pattern (letters, numbers, hyphens, underscores)";function Mf(A){if(!fa(A))return[e([],"Config must be an object")];return[...A.version===1?[]:[e(["version"],"must be 1")],...Uf(A.rules)]}function Uf(A){if(A===void 0)return[];if(!Array.isArray(A))return[e(["rules"],"must be an array")];return[...A.flatMap((M,z)=>fa(M)?Bf(M,["rules",z]):[e(["rules",z],"must be an object")]),...Be(A)]}function Bf(A,M){return[...Jo(A.name,[...M,"name"],"required string",m,Hf),...Jo(A.command,[...M,"command"],"required string",T,pa),...A.subcommand===void 0?[]:Jo(A.subcommand,[...M,"subcommand"],"must be a string if provided",T,pa),...Gf(A.block_args,[...M,"block_args"]),...qf(A.reason,[...M,"reason"]),...A.intent===void 0||je(A.intent)?[]:[e([...M,"intent"],$e)]]}function Jo(A,M,z,X,ee){if(typeof A!=="string")return[e(M,z)];return X.test(A)?[]:[e(M,ee)]}function Gf(A,M){if(!Array.isArray(A))return[e(M,"required array")];if(A.length===0)return[e(M,"must have at least one element")];return A.flatMap((z,X)=>{if(typeof z!=="string")return[e([...M,X],"must be a string")];return z===""?[e([...M,X],"must not be empty")]:[]})}function qf(A,M){if(typeof A!=="string")return[e(M,"required string")];if(A==="")return[e(M,"must not be empty")];return A.length>L?[e(M,`must be at most ${L} characters`)]:[]}function fa(A){return!!A&&typeof A==="object"&&!Array.isArray(A)}function Yo(A){let M=ma(A);if(!M.ok)return M.result;return Wo(M.parsed)}function ma(A){let M=[],z=new Set;try{let X=typeof A==="string"?le(A):A,ee=r(X);if(ee===null)return M.push(`File not found: ${X.path}`),{ok:!1,result:{errors:M,ruleNames:z}};if(!ee.trim())return M.push("Config file is empty"),{ok:!1,result:{errors:M,ruleNames:z}};return{ok:!0,parsed:JSON.parse(ee)}}catch(X){if(X instanceof o)return M.push(X.message),{ok:!1,result:{errors:M,ruleNames:z}};let ee=X instanceof Error?X.message:String(X);return M.push(X instanceof SyntaxError?"Invalid JSON":ee),{ok:!1,result:{errors:M,ruleNames:z}}}}function Lt(A){return Lf(A,".safety-net.json")}function Nn(A){let M=ma(A);if(!M.ok)return M.result;let z=ft(M.parsed);return{errors:z.errors,ruleNames:z.sources}}function jt(A,M={}){return Nf(Df(de(A,M)),jf)}function ga(A,M,z){let X;try{if(r(M)===null)return{path:A,exists:!1,valid:!1,ruleCount:0};X=Nn(M),X.errors.push(...J(A,z))}catch(ee){if(!(ee instanceof o))throw ee;X={errors:[ee.message],ruleNames:new Set}}return{path:A,exists:!0,valid:X.errors.length===0,ruleCount:X.ruleNames.size,...X.errors.length>0?{errors:X.errors}:{}}}function zf(A,M){return{source:M,name:A.name,command:A.command,subcommand:A.subcommand,blockArgs:[...A.block_args],reason:A.reason}}function ha(A,M){let z=q(A),X=O(M),ee=Vf(z),te=K(A,{cwd:M,userConfigPath:z,projectConfigPath:X,userConfigDir:ee}),se=re(A,{cwd:M,userConfigPath:z,projectConfigPath:X,userConfigDir:ee}),ce=new Map(te.rulebooks.flatMap((ge)=>ge.rules.map((ve)=>[ve,ge.source])));return{userConfig:ga(z,se.userConfigTarget,se.userScope),projectConfig:ga(X,se.projectConfigTarget,se.projectScope),effectiveRules:te.rules.map((ge)=>zf(ge,ce.get(ge.name)??"project"))}}var Kf=[{flag:n.level,description:"Safety level preset: standard, strict, or paranoid",defaultBehavior:"standard"},{flag:n.strict,description:"Legacy; equivalent to safety.overrides.fail_closed",defaultBehavior:"permissive"},{flag:n.paranoid,description:"Legacy; equivalent to safety.overrides.paranoid_rm and paranoid_interpreters",defaultBehavior:"off"},{flag:n.paranoidRm,description:"Legacy; equivalent to safety.overrides.paranoid_rm",defaultBehavior:"off"},{flag:n.paranoidInterpreters,description:"Legacy; equivalent to safety.overrides.paranoid_interpreters",defaultBehavior:"off"},{flag:n.worktree,description:"Allow local git discards in linked worktrees",defaultBehavior:"off"},{flag:n.debug,description:"Print diagnostic messages to stderr",defaultBehavior:"off"},{flag:n.auditScope,description:"Command decisions recorded: all, or blocked (privacy-minimizing, denials only)",defaultBehavior:"all"},{flag:n.projectTightenOnly,description:"Ignore project policy settings that weaken the user policy",defaultBehavior:"off"},{flag:n.blockOnHookFailure,description:"Block a tool call when CC Safety Net fails before reaching a verdict",defaultBehavior:"off (allow and report on stderr)"}];function ya(A){return[...Kf.map((M)=>({name:M.flag.name,value:we(M.flag,A.env),isSet:Ct(M.flag,A.env),legacyName:M.flag.legacyName,legacyValue:M.flag.legacyName?A.env.get(M.flag.legacyName):void 0,legacyIsSet:M.flag.legacyName?A.env.get(M.flag.legacyName)!==void 0:void 0,description:M.description,defaultBehavior:M.defaultBehavior})),{name:"CC_SAFETY_NET_HOME",value:A.env.get("CC_SAFETY_NET_HOME"),isSet:A.env.get("CC_SAFETY_NET_HOME")!==void 0,description:"Override user-scope config/cache directory",defaultBehavior:"~/.cc-safety-net"}]}var va={error:0,warning:1,info:2},Jf=["policy","config","audit"];function Wf(A){return A.map((M)=>{if(M==="ownership")return"is not owned by the current user";if(M==="permissions")return"has unsafe permissions";if(M==="symlink")return"is a symbolic link";return"is not a directory"}).join(" and ")}var Yf=[{derive:(A)=>A.hooks.length>0&&A.hooks.every((M)=>!M.configured)?[{checkId:"integration.none-configured",severity:"error",title:"No integration configured",detail:"CC Safety Net is not connected to any supported coding-agent integration.",fixHint:"Run `cc-safety-net install` and configure at least one integration."}]:[]},{derive:(A)=>A.hooks.filter((M)=>M.inspectionStatus==="failed").map((M)=>{let z=ln(M.platform);return{checkId:"integration.inspection-failed",severity:"error",title:`${z} inspection failed`,detail:`Doctor could not verify the ${z} integration configuration.`,fixHint:`Correct the reported ${z} configuration error, then run \`cc-safety-net doctor\` again.`,integration:M.platform}})},{derive:(A)=>A.userConfig.exists&&!A.userConfig.valid?[{checkId:"config.user-invalid",severity:"error",title:"User configuration is invalid",detail:"Doctor could not load a valid user rules configuration.",fixHint:"Run `cc-safety-net rule verify`, correct the reported error, then rerun doctor.",path:A.userConfig.path}]:[]},{derive:(A)=>A.projectConfig.exists&&!A.projectConfig.valid?[{checkId:"config.project-invalid",severity:"error",title:"Project configuration is invalid",detail:"Doctor could not load a valid project rules configuration.",fixHint:"Run `cc-safety-net rule verify`, correct the reported error, then rerun doctor.",path:A.projectConfig.path}]:[]},{derive:(A)=>A.configState.state==="degraded"?[{checkId:"config.runtime-degraded",severity:"warning",title:"Runtime is enforcing a fallback configuration",detail:`The rejected candidate configuration is not active: ${A.configState.reason}`,fixHint:"Fix the file named in the reason, or run `cc-safety-net rule update` to vendor a remote source, then rerun doctor."}]:[]},{derive:(A)=>A.v2Leftovers&&A.v2Leftovers.length>0?[{checkId:"config.v2-leftovers",severity:"info",title:"Rulebook lock and cache leftovers detected",detail:`Files an earlier version left behind are no longer read: ${A.v2Leftovers.join(", ")}.`,fixHint:"Run `cc-safety-net rule sync` (add `--global` for user scope) to migrate them, then rerun doctor."}]:[]},{derive:(A)=>A.legacyConfigs&&A.legacyConfigs.length>0?[{checkId:"config.legacy-ignored",severity:"warning",title:"Legacy inline rule configs are ignored",detail:`CC Safety Net no longer loads these files, so their rules enforce nothing: ${A.legacyConfigs.join(", ")}.`,fixHint:"Run `cc-safety-net rule migrate` to convert them (add `--cleanup` to delete each file once it is converted), then rerun doctor."}]:[]},{derive:(A)=>{let M=A.environment.find((z)=>z.name==="CC_SAFETY_NET_AUDIT_SCOPE");return ct(M?.value)==="invalid"?[{checkId:"environment.audit-scope-invalid",severity:"warning",title:"Audit scope value is invalid",detail:"CC_SAFETY_NET_AUDIT_SCOPE is not `all` or `blocked`, so allowed command decisions are not recorded.",fixHint:"Set CC_SAFETY_NET_AUDIT_SCOPE to `all` or `blocked`, then restart the integration."}]:[]}},...Jf.map((A)=>({derive:(M)=>M.posture.directories.filter((z)=>z.kind===A&&z.status==="unsafe").map((z)=>({checkId:`posture.${A}-directory-unsafe`,severity:"error",title:`${A[0]?.toUpperCase()}${A.slice(1)} directory is unsafe`,detail:`The ${A} directory ${Wf(z.issues)}.`,fixHint:"Ensure this is a real directory owned by the current user with no group or other write access, then rerun doctor.",...z.path?{path:z.path}:{}}))})),{derive:(A)=>{let M=[...A.effectiveSafety.weakenedRuleOverrides].sort();return M.length>0?[{checkId:"posture.rule-overrides-weaken-preset",severity:"warning",title:"Rule overrides weaken the selected preset",detail:`Explicit overrides disable rules the resolved preset would enable: ${M.join(", ")}.`,fixHint:`Remove these \`off\` overrides or set them to \`on\`: ${M.join(", ")}.`}]:[]}}];function ba(A){return Yf.flatMap((M,z)=>M.derive(A).map((X,ee)=>({finding:X,catalogOrder:z,occurrence:ee}))).sort((M,z)=>va[M.finding.severity]-va[z.finding.severity]||M.catalogOrder-z.catalogOrder||M.occurrence-z.occurrence).map((M)=>M.finding)}function An(){return Boolean(process.stdout.isTTY&&!process.env.NO_COLOR)}var Zf=(A)=>An()?`\x1B[32m${A}\x1B[0m`:A,Xf=(A)=>An()?`\x1B[33m${A}\x1B[0m`:A,Qf=(A)=>An()?`\x1B[34m${A}\x1B[0m`:A,em=(A)=>An()?`\x1B[36m${A}\x1B[0m`:A,nm=(A)=>An()?`\x1B[31m${A}\x1B[0m`:A,tm=(A)=>An()?`\x1B[2m${A}\x1B[0m`:A,rm=(A)=>An()?`\x1B[1m${A}\x1B[0m`:A,Fe={green:Zf,yellow:Xf,blue:Qf,cyan:em,red:nm,dim:tm,bold:rm},om="\x1B[0m",sm=[39,82,198,226,208,51,196,46,201,214,93,154,220,27,49,190,200,33,129,227,45,160,63,118,123,202];function im(A){let M=A;return()=>(M=(M*1664525+1013904223)%4294967296,M/4294967296)}function am(A){let M=[...sm],z=im(A);for(let X=M.length-1;X>0;X--){let ee=Math.floor(z()*(X+1)),te=M[X];M[X]=M[ee],M[ee]=te}return M}function lm(A,M=0){if(!An())return"";let z=am(M);return`\x1B[38;5;${z[A%z.length]}m`}function wa(A,M,z=0){if(!An())return`"${A}"`;return`${lm(M,z)}"${A}"${om}`}function Dr(A){return A==="default"?"built-in default":`${A} policy`}var cm=new RegExp("\x1B\\[[0-9;]*m","g"),Zo=(A)=>A.replace(cm,"").length;function qn(A){let M=(A.headers??A.rows[0]??[]).map((se,ce)=>{let ge=Math.max(...A.rows.map((ve)=>Zo(ve[ce]??"")));return Math.max(Zo(se),ge)}),z=(se,ce)=>se+" ".repeat(Math.max(0,ce-Zo(se))),X=(se,ce)=>ce[0]+M.map((ge)=>se.repeat(ge+2)).join(ce[1])+ce[2],ee=(se)=>`│ ${se.map((ce,ge)=>z(ce,M[ge]??0)).join(" │ ")} │`,te=A.headers?[`   ${ee(A.headers)}`,`   ${X("─",["├","┼","┤"])}`]:[];return[`   ${X("─",["┌","┬","┐"])}`,...te,...A.rows.map((se)=>`   ${ee(se)}`),`   ${X("─",["└","┴","┘"])}`].join(`
`)}function ka(A){let M=[];M.push("Hook Integration"),M.push(dm(A));let z=[],X=[];for(let ee of A){let te=ln(ee.platform);if(ee.errors&&ee.errors.length>0)for(let se of ee.errors)if(ee.configured)z.push({platform:te,message:se});else X.push({platform:te,message:se})}for(let ee of z)M.push(`   Warning (${ee.platform}): ${ee.message}`);for(let ee of X)M.push(Fe.red(`   Error (${ee.platform}): ${ee.message}`));return M.join(`
`)}function dm(A){let M=["Platform","Discovery","Configuration","Inspection"],z=A.map((X)=>{let ee=ln(X.platform);if(X.inspectionStatus==="not-inspected"){let ge=Fe.dim("Not inspected");return[ee,ge,ge,ge]}let te=X.detected?Fe.green("Detected"):X.inspectionStatus==="failed"?Fe.red("Unknown"):Fe.dim("Not detected"),se=X.configured?Fe.green("Configured"):X.detected?Fe.yellow("Not configured"):X.inspectionStatus==="failed"?Fe.red("Unknown"):Fe.dim("Not applicable"),ce=X.inspectionStatus==="verified"?Fe.green("Verified"):X.inspectionStatus==="failed"?Fe.red("Failed"):Fe.dim("Not applicable");return[ee,te,se,ce]});return qn({headers:M,rows:z})}function Ca(A){let z=["Guard Engine Verification",`   Synthetic self-test: ${A.failed>0?Fe.red(`${A.passed}/${A.total} FAIL`):Fe.green(`${A.passed}/${A.total} passed`)}`],X=A.results.filter((ee)=>!ee.passed);if(X.length>0){z.push(""),z.push(Fe.red("   Failures:"));for(let ee of X)z.push(Fe.red(`   • ${ee.description}`)),z.push(Fe.red(`     expected ${ee.expected}, got ${ee.actual}`))}return z.join(`
`)}function um(A){if(A.length===0)return"   (no custom rules)";let M=["Source","Name","Command","Block Args"],z=A.map((X)=>[X.source,X.name,X.subcommand?`${X.command} ${X.subcommand}`:X.command,X.blockArgs.join(", ")]);return qn({headers:M,rows:z})}function xa(A){let M=[];if(M.push("Configuration"),M.push(pm(A.userConfig,A.projectConfig)),M.push(""),A.effectiveRules.length>0)M.push(`   Effective rules (${A.effectiveRules.length} total):`),M.push(um(A.effectiveRules));else M.push("   Effective rules: (none - using built-in rules only)");return M.join(`
`)}function pm(A,M){let z=["Scope","Status"],X=(te)=>{if(!te.exists)return Fe.dim("N/A");if(!te.valid)return Fe.red(`Invalid (${te.errors?.[0]??"unknown error"})`);return Fe.green("Configured")},ee=[["User",X(A)],["Project",X(M)]];return qn({headers:z,rows:ee})}function Sa(A){let M=[];return M.push("Environment"),M.push(fm(A)),M.join(`
`)}function Pa(A){let M=A.effectiveSafety.policyScopes,z=["Effective Safety",`   Selected preset: ${A.effectiveSafety.selectedPreset}${M?` (${Dr(M.levelScope)})`:""}`,`   Effective: ${A.effectiveSafety.level}`],X=[["fail_closed","fail_closed"],["paranoid_rm","paranoid_rm"],["paranoid_interpreters","paranoid_interpreters"]];for(let[ee,te]of X){let se=A.effectiveSafety.capabilities[ee],ce=se.enabled?Fe.green("ON"):Fe.dim("OFF"),ge=se.sources.length>0?` (${se.sources.join(", ")})`:"";z.push(`   ${te}: ${ce} via ${se.source}${ge}`)}if(M&&M.weakenings.length>0){z.push(`   Project policy deltas${M.weakeningsIgnored?" (ignored)":""}:`);for(let ee of M.weakenings)z.push(`      ${ee}`)}z.push(`   Stored rule customizations: ${A.effectiveSafety.ruleCounts.stored}`),z.push(`   Effective rule customizations: ${A.effectiveSafety.ruleCounts.effective}`);for(let[ee,te]of Object.entries(A.effectiveSafety.ruleOverrides))z.push(`   ${ee}: ${te}`);return z.join(`
`)}function Ra(A){let M=["Findings"];if(A.length===0)return M.push("   No findings from inspected doctor facts."),M.join(`
`);for(let z of A){let X=`[${z.severity.toUpperCase()}] ${z.checkId}: ${un(z.title)}`,ee=z.severity==="error"?Fe.red:z.severity==="warning"?Fe.yellow:Fe.blue;if(M.push(`   ${ee(X)}`),M.push(`      ${un(z.detail)}`),z.path)M.push(`      Path: ${un(z.path)}`);if(z.fixHint)M.push(`      Fix: ${un(z.fixHint)}`)}return M.join(`
`)}function fm(A){let M=["Variable","Status","Legacy"],z=A.map((X)=>{let ee=X.isSet?Fe.green("✓"):Fe.dim("✗"),te=X.legacyName&&X.legacyIsSet?`${X.legacyName} ${Fe.green("✓")}`:X.legacyName??"";return[X.name,ee,te]});return qn({headers:M,rows:z})}function Ea(A){let M=[];if(A.totalBlocked===0)M.push("Recent Activity"),M.push("   No blocked commands in the last 7 days"),M.push("   Tip: This is normal for new installations");else M.push(`Recent Activity · last 7 days (${A.totalBlocked} blocked / ${A.sessionCount} sessions)`),M.push(mm(A.recentEntries));if(A.unreadable>0)M.push(`   Warning: ${A.unreadable} audit log ${A.unreadable===1?"source":"sources"} could not be read; this summary is incomplete`);return M.join(`
`)}function mm(A){let M=["Time","Command"],z=A.map((X)=>{let ee=un(X.command.replace(/\r\n|\r|\n/g," ↵ ").replace(/\t/g," ")),te=ee.length>40?`${ee.slice(0,37)}...`:ee;return[X.relativeTime,te]});return qn({headers:M,rows:z})}function Aa(A){let M=[];if(M.push("Update Check"),A.latestVersion===null&&!A.error)return M.push(Nr([["Status",Fe.dim("Skipped")],["Installed",A.currentVersion]])),M.join(`
`);if(A.error)return M.push(Nr([["Status",`${Fe.yellow("⚠")} Error`],["Installed",A.currentVersion],["Error",Fe.dim(A.error)]])),M.join(`
`);if(A.updateAvailable)return M.push(Nr([["Status",`${Fe.yellow("⚠")} Update Available`],["Current",A.currentVersion],["Latest",Fe.green(A.latestVersion??"")]])),M.push(""),M.push("   Run: bunx cc-safety-net@latest doctor"),M.push("   Or:  npx cc-safety-net@latest doctor"),M.join(`
`);return M.push(Nr([["Status",`${Fe.green("✓")} Up to date`],["Version",A.currentVersion]])),M.join(`
`)}function Nr(A){return qn({rows:A})}function _a(A){let M=[];return M.push("System Info"),M.push(gm(A)),M.join(`
`)}function gm(A){let M=["Component","Version"],z=(te)=>{if(te===null)return Fe.dim("not found");return te},ee=[{label:"cc-safety-net",value:A.version},..._r.map((te)=>({label:ln(te),value:A.versions[te]??null})),{label:"Node.js",value:A.nodeVersion},{label:"npm",value:A.npmVersion},{label:"Bun",value:A.bunVersion},{label:"Platform",value:A.platform}].map((te)=>[te.label,z(te.value)]);return qn({headers:M,rows:ee})}function Ia(A){if(A.findings.length===0)return Fe.green(`
No findings from inspected doctor facts.`);let M={error:A.findings.filter((te)=>te.severity==="error").length,warning:A.findings.filter((te)=>te.severity==="warning").length,info:A.findings.filter((te)=>te.severity==="info").length},z=["error","warning","info"].filter((te)=>M[te]>0).map((te)=>`${M[te]} ${te}`),X=A.findings.length===1?"finding":"findings",ee=`
${A.findings.length} ${X}: ${z.join(", ")}.`;if(M.error>0)return Fe.red(ee);if(M.warning>0)return Fe.yellow(ee);return Fe.blue(ee)}import{lstatSync as hm}from"node:fs";import{dirname as Xo}from"node:path";function Qo(A,M){try{let z=hm(M);if(z.isSymbolicLink())return{kind:A,path:M,status:"unsafe",issues:["symlink"]};if(!z.isDirectory())return{kind:A,path:M,status:"unsafe",issues:["not-directory"]};if(process.platform==="win32"||typeof process.getuid!=="function")return{kind:A,path:M,status:"unknown",issues:[]};let X=[...z.uid!==process.getuid()?["ownership"]:[],...(z.mode&18)!==0?["permissions"]:[]];return{kind:A,path:M,status:X.length>0?"unsafe":"safe",issues:X}}catch(z){if(typeof z==="object"&&z!==null&&"code"in z&&z.code==="ENOENT")return{kind:A,path:M,status:"not-applicable",issues:[]};return{kind:A,path:M,status:"unknown",issues:[]}}}function Ta(A,M){let z=W(A);return{directories:[Qo("policy",Xo(Xo(M))),Qo("config",Xo(M)),...z?[Qo("audit",z)]:[{kind:"audit",status:"unknown",issues:[]}]]}}import{spawn as ym}from"node:child_process";import{existsSync as $a,statSync as vm}from"node:fs";import{delimiter as Na,extname as bm,join as La}from"node:path";import{stripVTControlCharacters as Oa}from"node:util";var ja="2.11.0",wm=5000,km="_CC_SAFETY_NET_TEST_SPAWN_PLATFORM";function an(){return ja}function es(A,M){let z=A[M];if(z)return z;let X=Object.keys(A).find((ee)=>ee.toLowerCase()===M.toLowerCase()&&!!A[ee]);return X?A[X]:z}function Cm(A){return(es(A,"PATHEXT")||".COM;.EXE;.BAT;.CMD").split(";").filter((M)=>M.length>0)}function Fa(A,M){let z=bm(A)?[A]:[...Cm(M).map((X)=>`${A}${X}`),A];if(A.includes("/")||A.includes("\\"))return z.find((X)=>$a(X));return(es(M,"PATH")??"").split(Na).flatMap((X)=>z.map((ee)=>La(X,ee))).find((X)=>$a(X))}function Ha(A){return A[km]==="win32"?"win32":process.platform}var Lr=(A,M)=>(M.PATH??"").split(Na).some((z)=>{if(z.length===0)return!1;try{let X=vm(La(z,A));return X.isFile()&&(X.mode&73)!==0}catch{return!1}});function Ma(A,M){return Ha(M)==="win32"?Fa(A,M)!==void 0:Lr(A,M)}function Da(A){if(!/[\s"&|<>^]/.test(A))return A;return`"${A.replace(/"/g,'""')}"`}function Vn(A,M){let[z,...X]=A;if(!z||Ha(M)!=="win32")return{cmd:z??"",args:X};let ee=Fa(z,M)??z;if(!/\.(?:bat|cmd)$/i.test(ee))return{cmd:ee,args:X};return{cmd:es(M,"COMSPEC")??"cmd.exe",args:["/d","/s","/c",`"${["call",Da(ee),...X.map(Da)].join(" ")}"`],windowsVerbatimArguments:!0}}var Ft=async(A,M=wm)=>{let z=await xm(A,{timeoutMs:M});if(z.code!==0)return null;return Oa(z.stdout).trim()||Oa(z.stderr).trim()||null};function xm(A,M){let[z,...X]=A;if(!z)return Promise.resolve({code:null,stdout:"",stderr:""});return new Promise((ee)=>{try{let te=Vn([z,...X],process.env),se=ym(te.cmd,te.args,{stdio:["ignore","pipe","pipe"],windowsVerbatimArguments:te.windowsVerbatimArguments}),ce=!1,ge="",ve="";se.stdout.on("data",(De)=>{ge+=De.toString()}),se.stderr.on("data",(De)=>{ve+=De.toString()});let xe=(De)=>{if(ce)return;ce=!0,clearTimeout(Se),ee(De)},Se=setTimeout(()=>{se.kill(),xe({code:null,stdout:ge,stderr:ve})},M.timeoutMs);se.on("close",(De)=>{xe({code:De,stdout:ge,stderr:ve})}),se.on("error",()=>{xe({code:null,stdout:ge,stderr:ve})})}catch{ee({code:null,stdout:"",stderr:""})}})}function tr(A){if(!A)return null;let M=/Claude Code\s+(\d+\.\d+\.\d+)/i.exec(A);if(M)return M[1]??null;let z=/v?(\d+\.\d+\.\d+(?:-[a-zA-Z0-9.]+)?)/i.exec(A);if(z)return z[1]??null;return A.split(`
`)[0]?.trim()||null}async function jr(A,M=Ft,z=process.cwd()){let X=Promise.all(wn.map(async(Se)=>[Se.id,tr(await M([...Se.probeCommand]))??(Se.id==="deepseek-harness"?tr(await M([...ta])):null)])),[ee,te,se,ce,ge,ve,xe]=await Promise.all([X,X.then(async(Se)=>{let De=Se.find(([Ne])=>Ne==="opencode")?.[1];if(!De?.startsWith("2.")||!A(De))return null;let Oe=["--param",`location[directory]=${z}`],Ie=["opencode","api","integration.list",...Oe];return await M(Ie,30000),M(["opencode","api","plugin.list",...Oe],30000)}),M(["codex","plugin","list","--marketplace","cc-marketplace"],30000),M(["amp","plugins","list"],30000),M(["node","--version"]),M(["npm","--version"]),M(["bun","--version"])]);return{version:ja,versions:Object.fromEntries(ee),codexPluginListOutput:se,ampPluginListOutput:ce,openCodePluginListOutput:te,nodeVersion:tr(ge),npmVersion:tr(ve),bunVersion:tr(xe),platform:`${process.platform} ${process.arch}`}}function ns(A,M){if(M==="dev")return!1;let z=A.split(".").map(Number),X=M.split(".").map(Number),[ee=0,te=0,se=0]=z,[ce=0,ge=0,ve=0]=X;if(ee!==ce)return ee>ce;if(te!==ge)return te>ge;return se>ve}async function Ln(){let A=an(),M=new AbortController,z=setTimeout(()=>M.abort(),3000);try{let X=await fetch("https://registry.npmjs.org/cc-safety-net/latest",{signal:M.signal});if(!X.ok)return{currentVersion:A,latestVersion:null,updateAvailable:!1,error:`npm registry returned ${X.status}`};let ee=await X.json(),te=ns(ee.version,A);return{currentVersion:A,latestVersion:ee.version,updateAvailable:te}}catch(X){return{currentVersion:A,latestVersion:null,updateAvailable:!1,error:X instanceof Error?X.message:"Network error"}}finally{clearTimeout(z)}}import*as Ja from"node:readline";var qa=(A)=>`\x1B[${A}B`,Sm=(A)=>`\x1B[${A}A`;var Ua=["░","▒","▓","╱","╲","┃","━","┏","┓","┗","┛","╋"];function Pm(A){return new Promise((M)=>setTimeout(M,A))}function Rm(A,M,z){if(!z)return M(A);if(z.aborted)return Promise.resolve();return new Promise((X,ee)=>{let te=()=>z.removeEventListener("abort",se),se=()=>{te(),X()};z.addEventListener("abort",se,{once:!0}),M(A).then(()=>{te(),X()},(ce)=>{te(),ee(ce)})})}function Fr(A){return Math.max(0,Math.min(1,A))}function Ht(A){return Math.max(0,Math.min(255,Math.round(A)))}function ts(A){return A<=0.0031308?12.92*A:1.055*A**0.4166666666666667-0.055}function Em(A,M,z){let X=z*Math.PI/180,ee=M*Math.cos(X),te=M*Math.sin(X),se=(A+0.3963377774*ee+0.2158037573*te)**3,ce=(A-0.1055613458*ee-0.0638541728*te)**3,ge=(A-0.0894841775*ee-1.291485548*te)**3;return{blue:Ht(ts(Fr(-0.0041960863*se-0.7034186147*ce+1.707614701*ge))*255),green:Ht(ts(Fr(-1.2684380046*se+2.6097574011*ce-0.3413193965*ge))*255),red:Ht(ts(Fr(4.0767416621*se-3.3077115913*ce+0.2309699292*ge))*255)}}function rs(A,M){let z=(M*A*180/Math.PI%360+360)%360;return Em(0.72,0.15,z)}function Va(A,M=0.1){let z=rs(M,A);return`\x1B[38;2;${z.red};${z.green};${z.blue}m`}function Am(A,M){return{blue:Ht(A.blue+(255-A.blue)*M),green:Ht(A.green+(255-A.green)*M),red:Ht(A.red+(255-A.red)*M)}}function za(A,M,z){let X=Math.imul(A+2654435769,2246822507)^Math.imul(M+3266489909,668265263)^Math.imul(z+374761393,2654435761),ee=X^X>>>15,te=Math.imul(ee,739982445),se=te^te>>>12,ce=Math.imul(se,695872825);return((ce^ce>>>15)>>>0)/4294967296}function _m(A,M,z){let X=Math.floor(za(A,M,z)*Ua.length);return Ua[X]??"░"}function Ba(A){let M=Fr(A);return M*M*M*(M*(M*6-15)+10)}function Im(A){if(A.length===0)return"";let M=[],z=!1,X="";for(let ee of A){let te=`${ee.red};${ee.green};${ee.blue}`;if(ee.bold!==z)M.push(ee.bold?"\x1B[1m":"\x1B[22m"),z=ee.bold;if(te!==X)M.push(`\x1B[38;2;${te}m`),X=te;M.push(ee.character)}return`${M.join("")}\x1B[22m\x1B[39m`}function Tm(A,M,z,X,ee){return A.map((te,se)=>({...rs(z,X+M+se/ee),bold:!1,character:te}))}function $m(A,M,z,X,ee,te,se,ce){let ge=Math.max(1,X*0.75),ve=Math.min(1,z/ge),xe=ee*Ba(ve),Se=Math.max(0,(z-ge)/Math.max(1,X-ge)),De=(1-Ba(z/X))*ce*2,Oe=0.35*Math.max(0,1-Se*2),Ie=ve>=1,Ne=Math.min(A.length,Math.ceil(xe+2+1));return A.slice(0,Ne).map((Le,Ze)=>{let Me=rs(te,se+M+Ze/ce+De),nn=Ze+za(M,Ze,7919)*2-1;if(nn>xe+2)return{...Me,bold:!1,character:" "};let on=xe-nn,Ge=0.8*Math.exp(-(on*on)/12.5),tn=Math.min(0.9,Ge+Oe),xn=!Ie&&nn>xe-4;return{...Am(Me,tn),bold:tn>0.3,character:xn?_m(M,Ze,z):Le}})}function Ga(A){return`\x1B[?2026h${A.map((M,z)=>`\x1B8${z>0?qa(z):""}${Im(M)}`).join("")}\x1B[?2026l`}async function os(A,M={}){if(!A)return;let z=M.output??process.stdout,X=M.sleep??Pm,ee=M.seed??0,te=A.split(`
`).map((xe)=>Array.from(xe)),se=Math.max(...te.map((xe)=>xe.length)),ce=12000*te.filter((xe)=>xe.length>0).length/40,ge=se>0?Math.max(1,Math.ceil(ce/16.666666666666668)):0,ve=ge>0?ce/ge:0;z.write(`\x1B[?25l${te.length>1?`${`
`.repeat(te.length-1)}${Sm(te.length-1)}`:""}\x1B7`);try{for(let xe=1;xe<=ge;xe+=1){if(M.signal?.aborted)break;z.write(Ga(te.map((Se,De)=>$m(Se,De,xe,ge,se,0.1,ee,3)))),await Rm(ve,X,M.signal)}}finally{if(z.write(Ga(te.map((xe,Se)=>Tm(xe,Se,0.1,ee,3)))),z.write("\x1B8"),te.length>1)z.write(qa(te.length-1));z.write(`
\x1B[0m\x1B[?25h`)}}var Ka=["┏━┛┏━┛  ┏━┛┏━┃┏━┛┏━┛━┏┛┃ ┃  ┏━ ┏━┛━┏┛","┃  ┃    ━━┃┏━┃┏━┛┏━┛ ┃ ━┏┛  ┃ ┃┏━┛ ┃ ","━━┛━━┛  ━━┛┛ ┛┛  ━━┛ ┛  ┛   ┛ ┛━━┛ ┛ "].join(`
`);function Om(A){return Boolean(A.isTTY)}async function rr(A={}){let M=A.output??process.stdout;if(!Om(M))return;let z=A.input??process.stdin,X={output:M,seed:A.seed??Math.random()*8192,sleep:A.sleep};if(!z.isTTY||typeof z.setRawMode!=="function"){await os(Ka,X);return}let ee=new AbortController,te=z.readableFlowing===!0,se=z.isRaw===!0,ce=!1,ge=(ve,xe)=>{if(xe.ctrl&&xe.name==="c")ce=!0;if(ce||xe.name==="return"||xe.name==="enter")ee.abort()};Ja.emitKeypressEvents(z),z.on("keypress",ge),z.setRawMode(!0),z.resume();try{await os(Ka,{...X,signal:ee.signal})}finally{if(z.off("keypress",ge),z.setRawMode(se),!te)z.pause()}if(!ce)return;if(A.onInterrupt){A.onInterrupt();return}process.kill(process.pid,"SIGINT")}import{createHash as jm}from"node:crypto";import{existsSync as Ya}from"node:fs";import{dirname as Hr,join as Za}from"node:path";import{dirname as Wa,join as Dm}from"node:path";var Nm="rule.lock";function Lm(A){return Dm(Wa(A),Nm)}function fn(A,M){let z=M.global?M.userConfigPath??q(A,M):M.projectConfigPath??O(M.cwd??process.cwd()),X=M.global?dt(A,M):pt(z,M.cwd??process.cwd()),ee=Lm(z);return{configDir:Wa(z),configPath:z,lockPath:ee,filesystemScope:X,configTarget:i(X,z),lockTarget:i(X,ee)}}var Fm="`cc-safety-net rule sync` is deprecated: rulebooks are live files that need no synchronization. This run only migrates the lock and cache an earlier version left behind.",Hm="cache",Mm="rulebooks";function Xa(A,M={}){let z=fn(A,M),X=i(z.filesystemScope,el(z.configDir)),ee=r(z.lockTarget);if(console.log(Fm),ee===null&&!Ya(X.path))return console.log(`No v2 lock or cache leftovers found in ${Hr(z.configDir)}; nothing to migrate.`),0;let te=Vm(ee),se=f(z.configTarget);if(!se.config&&(r(z.configTarget)!==null||te.size>0))return console.error(`Cannot migrate: the rules config in ${Hr(z.configDir)} is missing or unreadable while v2 leftovers remain. Restore rule.json, then re-run rule sync.`),1;let ce=se.config?.rules??[];for(let ge of ce.flatMap((ve)=>Um(ve,te,z,X,M.global===!0)))console.log(ge);return V(z.lockTarget),_t(X),console.log(`Removed the v2 lock and cache under ${Hr(z.configDir)}.`),0}function Qa(A,M){return[...new Set([{cwd:M},{cwd:M,global:!0}].flatMap((z)=>{let X=fn(A,z);return[X.lockPath,el(X.configDir)]}))].filter((z)=>Ya(z))}function Um(A,M,z,X,ee){if(!_(A))return[];let te=F(A).name,se=i(z.filesystemScope,j(z.configDir,te)),ce=r(se);if(ce!==null&&Bm(ce,te))return[];let ge=M.get(A),ve=ge?Gm(ge,te,X.path,z.filesystemScope):null;if(ve===null)return[`Could not migrate ${A} from the v2 cache. Run \`cc-safety-net rule update ${A}${ee?" --global":""}\` to vendor it.`];if(v(se,ve),ce!==null)return[`Restored ${A} from the v2 cache over an invalid file.`];return[`Vendored ${A} from the v2 cache.`]}function Bm(A,M){let z=Pe(A);return!("problem"in z)&&z.rulebook.name===M}function Gm(A,M,z,X){let ee=Za(z,Mm,`${qm(A)}--${A.digest.replace("sha256:","").slice(0,12)}`,Ee),te=r(i(X,ee));if(te===null||Jm(te)!==A.digest)return null;let se=Pe(te);if("problem"in se||se.rulebook.name!==M)return null;return te}function el(A){return Za(Hr(A),Hm)}function qm(A){return([A.owner,A.repo,A.display_ref,A.name].every((X)=>typeof X==="string"&&X!=="")?`${A.owner}/${A.repo}#${A.display_ref}/${A.name}`:A.spec).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"rulebook"}function Vm(A){let M=A===null?null:Km(A),z=nl(M)&&Array.isArray(M.rulebooks)?M.rulebooks:[];return new Map(z.filter(zm).map((X)=>[X.spec,X]))}function zm(A){return nl(A)&&typeof A.spec==="string"&&typeof A.digest==="string"}function nl(A){return!!A&&typeof A==="object"}function Km(A){try{return JSON.parse(A)}catch{return null}}function Jm(A){return`sha256:${jm("sha256").update(A).digest("hex")}`}var tl="\r\x1B[2K",Wm="\x1B[?25l",Ym="\x1B[39m",Zm="\x1B[?25h",Xm=100,Qm=0.55,eg=80,rl=["⠋","⠙","⠹","⠸","⠼","⠴","⠦","⠧","⠇","⠏"];function ng(A){return new Promise((M)=>setTimeout(M,A))}async function Mr(A,M={}){let z=M.output??process.stdout;if(!z.isTTY)return A;let X=M.sleep??ng,ee=!1,te=A.then((ce)=>(ee=!0,ce),(ce)=>{throw ee=!0,ce});if(await Promise.race([te.then(()=>!0),X(Xm).then(()=>!1)]))return te;z.write(Wm);try{for(let ce=0;!ee;ce+=1)z.write(`${tl}${Va(ce*Qm)}${rl[ce%rl.length]}${Ym} ${M.loadingMessage??"Loading…"}`),await Promise.race([te,X(eg)]);return await te}finally{z.write(`${tl}${Zm}`)}}async function or(A,M,z,X={}){let ee=M();if(A)await z();if(A&&ee.ready)await Mr(ee.ready,X);return ee.finish()}import{stripVTControlCharacters as tg}from"node:util";var Ur="amp plugins list",rg=/^\s*[✓✗]\s+cc-safety-net(?:\.ts)?\s+\(User Plugins\)\s+(\S+)\s*$/;function ol(A){if(!A.ampPluginListOutput)return{platform:"amp",status:"n/a"};let M=tg(A.ampPluginListOutput).split(`
`).map((z)=>rg.exec(z)?.[1]).find((z)=>z!==void 0);if(!M)return{platform:"amp",status:"n/a"};if(M!=="active")return{platform:"amp",status:"disabled",method:Ur,configPath:Ur,errors:[`Amp personal plugin cc-safety-net is ${M}; run "plugins: reload" in Amp or reinstall with install --amp`]};return{platform:"amp",status:"configured",method:Ur,configPath:Ur}}import{existsSync as dg,readFileSync as ug}from"node:fs";import{join as ss}from"node:path";import{isAbsolute as eS,join as cg}from"node:path";function Br(A){return cg(A,".gemini","config","hooks.json")}var sr="cc-safety-net",pg=/cc-safety-net(?:\.js)?\s+hook\s+(?:[^\s]+\s+)*(?:--agy-cli|-ac)(\s|["']|$)/;function Gr(A){return ss(A,".gemini","config","plugins",sr)}function is(A){let M=d(ss(A,".gemini","config","config.json"));return M.kind==="ok"&&M.value?.plugins?.[sr]?.enabled===!1}function fg(A){if(!A||typeof A!=="object"||Array.isArray(A))return[];return Object.values(A).flatMap((M)=>{if(!M||typeof M!=="object"||Array.isArray(M))return[];let z=M,X=z.PreToolUse;if(!Array.isArray(X))return[];return X.flatMap((ee)=>{if(!ee||typeof ee!=="object"||Array.isArray(ee))return[];let te=ee.hooks;if(!Array.isArray(te))return[];return te.flatMap((se)=>{if(!se||typeof se!=="object"||Array.isArray(se))return[];let ce=se.command;if(typeof ce!=="string"||!pg.test(ce))return[];return[{command:ce,enabled:z.enabled!==!1}]})})})}function sl(A,M,z){if(!dg(A))return{platform:"antigravity-cli",status:"n/a",configPath:A};let X;try{X=fg(JSON.parse(ug(A,"utf-8")))}catch(ee){return{platform:"antigravity-cli",status:"n/a",configPath:A,errors:[`Failed to parse Antigravity hooks config ${A}: ${ee instanceof Error?ee.message:String(ee)}`]}}if(z&&X.some((ee)=>ee.enabled))return{platform:"antigravity-cli",status:"configured",method:M,configPath:A};if(X.length>0)return{platform:"antigravity-cli",status:"disabled",method:M,configPath:A};return{platform:"antigravity-cli",status:"n/a",configPath:A}}function il(A){let M=A.environment.home,z=[sl(ss(Gr(M),"hooks.json"),"plugin",!is(M)),sl(Br(M),"hook config",!0)];return z.find((X)=>X.status==="configured")??z.find((X)=>X.status==="disabled")??z.find((X)=>X.errors!==void 0)??z[1]}import{existsSync as mg}from"node:fs";import{join as _n}from"node:path";var qr="cc-safety-net@cc-marketplace";function Vr(A){return A.env.get("CLAUDE_CONFIG_DIR")||_n(A.home,".claude")}function al(A){return _n(A.env.get("CLAUDE_CODE_PLUGIN_CACHE_DIR")||_n(Vr(A),"plugins"),"installed_plugins.json")}function ll(A,M){let z=t(t(A,"plugins"),M);return Array.isArray(z)&&z.length>0}function zr(A,M){let z=d(al(A));return z.kind==="ok"&&ll(z.value,M)}function as(A){return cl(al(A),_n(Vr(A),"settings.json"))}function cl(A,M){let z=d(A);if(z.kind==="unreadable")return{platform:"claude-code",status:"not-inspected"};if(z.kind==="missing")return{platform:"claude-code",status:"n/a"};if(!ll(z.value,qr))return{platform:"claude-code",status:"n/a"};let X=d(M);if(X.kind==="unreadable")return{platform:"claude-code",status:"not-inspected"};if(!(X.kind==="ok"&&t(t(X.value,"enabledPlugins"),qr)===!0))return{platform:"claude-code",status:"disabled",method:"plugin config",configPath:M,errors:[`${qr} is installed but not enabled in Claude Code`]};return{platform:"claude-code",status:"configured",method:"plugin config",configPath:A}}function dl(A){let M=_n(A.home,".claude"),z=_n(M,"plugins","installed_plugins.json");if(cl(z,_n(M,"settings.json")).status!=="configured")return;let X=d(z),ee=X.kind==="ok"?t(t(X.value,"plugins"),qr):void 0,te=(Array.isArray(ee)?ee:[]).filter((ve)=>t(ve,"scope")==="user").map((ve)=>t(ve,"installPath")).find((ve)=>typeof ve==="string");if(!te)return;let se=_n(te,".cursor-plugin","plugin.json"),ce=d(se),ge=ce.kind==="ok"?t(ce.value,"hooks"):void 0;return typeof ge==="string"&&mg(_n(te,ge))?se:void 0}function ul(A){return as(A.environment)}var pl="Start Codex, open `/hooks`, select the cc-safety-net PreToolUse hook, and press `t` to trust it.";function fl(A){if(!A.codexPluginListOutput)return{platform:"codex",status:"n/a"};let M=A.codexPluginListOutput.split(`
`).find((z)=>z.includes("https://github.com/kenryu42/cc-safety-net.git"));if(!M)return{platform:"codex",status:"n/a"};if(!M.includes("installed,"))return{platform:"codex",status:"n/a"};if(!M.includes("installed, enabled"))return{platform:"codex",status:"disabled",method:"codex plugin list",configPath:"codex plugin list",errors:["Codex plugin line for https://github.com/kenryu42/cc-safety-net.git must contain installed, enabled."]};return{platform:"codex",status:"configured",method:"codex plugin list",configPath:"codex plugin list",errors:["Codex runs only trusted hooks, and doctor cannot check trust. Start Codex, open `/hooks`, select the cc-safety-net PreToolUse hook, and press `t` to trust it."]}}import{existsSync as Yr,readdirSync as gg,readFileSync as hg}from"node:fs";import{join as gn}from"node:path";function pn(A){let M="",z=0,X=!1,ee=!1,te=-1;while(z<A.length){let se=A[z],ce=A[z+1];if(ee){M+=se,ee=!1,z++;continue}if(se==='"'&&!X){X=!0,te=-1,M+=se,z++;continue}if(se==='"'&&X){X=!1,M+=se,z++;continue}if(se==="\\"&&X){ee=!0,M+=se,z++;continue}if(X){M+=se,z++;continue}if(se==="/"&&ce==="/"){while(z<A.length&&A[z]!==`
`)z++;continue}if(se==="/"&&ce==="*"){z+=2;while(z<A.length-1){if(A[z]==="*"&&A[z+1]==="/"){z+=2;break}z++}continue}if(se===","){te=M.length,M+=se,z++;continue}if(se==="}"||se==="]"){if(te!==-1){let ge=M.slice(te+1);if(/^\s*$/.test(ge))M=M.slice(0,te)+ge}te=-1,M+=se,z++;continue}if(!/\s/.test(se))te=-1;M+=se,z++}return M}function gl(A,M,z){let X=M+1,ee=!1;while(X<A.length){if(ee){ee=!1,X++;continue}if(A[X]==="\\"){ee=!0,X++;continue}if(A[X]==='"')return X+1;X++}throw Error(z)}function cs(A,M,z){let X=A[M],ee=X==="["?"]":"}",te=0,se=M;while(se<A.length){let ce=z.skipComment?.(A,se)??se;if(ce!==se){se=ce;continue}if(A[se]==='"'){se=gl(A,se,z.stringError);continue}if(A[se]===X)te++;if(A[se]===ee){if(te--,te===0)return se}se++}throw Error(z.bracketError)}function hl(A,M){let z=A.lastIndexOf(`
`,M)+1;return/^[ \t]*/.exec(A.slice(z))?.[0]??""}function yl(A,M){let z=M.end+(/^\s*/.exec(A.slice(M.end))?.[0].length??0);if(A[z]===","){let se=A[z+1]===`
`?z+2:z+1;return`${A.slice(0,M.start)}${A.slice(se)}`}let X=A.slice(0,M.start).search(/\s*$/)-1;if(A[X]!==",")return`${A.slice(0,M.start)}${A.slice(M.end)}`;let ee=A.lastIndexOf(`
`,X-1),te=ee!==-1&&/^\s*$/.test(A.slice(ee+1,X))?ee:X;return`${A.slice(0,te)}${A.slice(M.end)}`}function ls(A,M){if(A.startsWith("//",M)){let z=A.indexOf(`
`,M+2);return z===-1?A.length:z+1}if(A.startsWith("/*",M)){let z=A.indexOf("*/",M+2);return z===-1?A.length:z+2}return M}function ml(A,M){let z=M;while(z<A.length){if(/\s/.test(A[z]??"")){z++;continue}let X=ls(A,z);if(X===z)return z;z=X}return z}function vl(A,M,z){let X=0,ee=0;while(ee<A.length){let te=ls(A,ee);if(te!==ee){ee=te;continue}if(A[ee]==='"'){let se=gl(A,ee,z.stringError);if(X===1&&JSON.parse(A.slice(ee,se))===M){let ce=ml(A,se),ge=ml(A,ce+1);if(A[ce]===":"&&A[ge]==="[")return{start:ge,end:cs(A,ge,{skipComment:ls,...z})}}ee=se;continue}if(A[ee]==="{"||A[ee]==="[")X++;if(A[ee]==="}"||A[ee]==="]")X--;ee++}return}var Sn="cc-safety-net@cc-marketplace",Kr=["cc-marketplace","cc-safety-net"],bl=["_direct","copilot-safety-net"],wl=["cc-marketplace","safety-net"],kl="safety-net@cc-marketplace";function Jr(A,M){let z=M.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(^|[^a-z0-9-])${z}([^a-z0-9-]|$)`,"m").test(A??"")}function Cl(A){return Jr(A,"cc-safety-net@cc-marketplace")}function xl(A){return Jr(A,"cc-marketplace")}function Sl(A){return Jr(A,"copilot-safety-net")}function Pl(A){return Jr(A,"safety-net@cc-marketplace")}function Wr(A){if(!A?.includes("cc-safety-net"))return!1;return/(^|\s)hook\s+(?:[^\s]+\s+)*(--copilot-cli|-cp)(\s|$)/.test(A)}function El(A,M){if(!A)return null;let z=A.match(/(\d+)\.(\d+)\.(\d+)/);if(!z)return null;let X=[Number(z[1]),Number(z[2]),Number(z[3])];for(let ee=0;ee<M.length;ee++){let te=X[ee]??0,se=M[ee]??0;if(te!==se)return te>se}return!0}function yg(A){return El(A,[0,0,422])}function vg(A){return El(A,[1,0,8])}function lr(A){return A.env.get("COPILOT_HOME")||gn(A.home,".copilot")}function Al(A){return A.disableAllHooks!==!0&&_l(A)}function _l(A){return(A.hooks?.preToolUse??[]).some((z)=>{if(z.type!==void 0&&z.type!=="command")return!1;return Wr(z.command)||Wr(z.bash)||Wr(z.powershell)||Wr(z.exec&&[z.exec,...z.args??[]].join(" "))})}function ir(A){return A===void 0||typeof A==="string"}function bg(A){return A===void 0||Array.isArray(A)&&A.every((M)=>typeof M==="string")}function wg(A){if(!A||typeof A!=="object"||Array.isArray(A))return!1;let M=A;if(M.disableAllHooks!==void 0&&typeof M.disableAllHooks!=="boolean")return!1;if(M.hooks===void 0)return!0;if(!M.hooks||typeof M.hooks!=="object"||Array.isArray(M.hooks))return!1;let z=M.hooks.preToolUse;if(z===void 0)return!0;return Array.isArray(z)&&z.every((X)=>X!==null&&typeof X==="object"&&!Array.isArray(X)&&ir(X.type)&&ir(X.command)&&ir(X.bash)&&ir(X.powershell)&&ir(X.exec)&&bg(X.args))}function ds(A,M){try{let z=JSON.parse(pn(hg(A,"utf-8")));if(!wg(z)){M?.push(`Invalid hook config ${A}: hooks.preToolUse must be an array of hook objects`);return}return z}catch(z){M?.push(`Failed to parse ${A}: ${z instanceof Error?z.message:String(z)}`);return}}function Il(A,M){try{return gg(A).filter((z)=>z.endsWith(".json")).sort((z,X)=>z.localeCompare(X))}catch(z){return M?.push(`Failed to read ${A}: ${z instanceof Error?z.message:String(z)}`),[]}}function kg(A,M){if(!Yr(A))return[];let z=[];for(let X of Il(A,M)){let ee=gn(A,X),te=ds(ee,M);if(te&&Al(te))z.push(ee)}return z}function ar(A,M){if(!Yr(A))return;let z=ds(A,M);if(!z)return;return{path:A,config:z}}function Rl(A,M,z,X){if(M){A.push(`GitHub Copilot CLI ${M} does not support ${z}; requires ${X}+`);return}A.push(`GitHub Copilot CLI version unavailable; skipping ${z} because it requires ${X}+`)}function Cg(A){for(let M of A){if(M?.config.disableAllHooks===!0)return M.path;if(M?.config.disableAllHooks===!1)return}return}function xg(A,M,z,X){let ee=lr(A),te=gn(M,".github","hooks"),se=gn(ee,"hooks"),ce=gn(M,".github","copilot"),ge=gn(M,".claude"),ve=vg(z),xe=ve===!0?X:void 0,Se=[ar(gn(ce,"settings.local.json"),xe),ar(gn(ce,"settings.json"),xe),ar(gn(ge,"settings.local.json"),xe),ar(gn(ge,"settings.json"),xe)],De=ar(gn(ee,"settings.json"),xe),Oe=[De?.config.disableAllHooks===!0?void 0:De];if(ve!==!1){let Ge=Cg(Se);if(Ge){if(ve===null)X.push(`GitHub Copilot CLI version unavailable; treating disableAllHooks in ${Ge} as active`);return{activeConfigPaths:[],repoInlineSources:Se,disabledBy:Ge}}}let Ie=kg(te,X),Ne=yg(z),Le=Ne===!0?X:void 0,Ze=Yr(se)?Il(se,Le):[],Me=[];for(let Ge of Ze){let tn=gn(se,Ge),xn=ds(tn,Le);if(xn&&Al(xn))Me.push(tn)}if(Ne!==!0&&Me.length>0)Rl(X,z,`user hook files in ${se}`,"0.0.422"),Me.length=0;let nn=[];for(let Ge of[...Se,...Oe]){if(!Ge)continue;if(!_l(Ge.config))continue;if(ve===!0){nn.push(Ge);continue}Rl(X,z,"inline hook definitions in Copilot config files","1.0.8");break}let on=(Ge)=>Ge.filter((tn)=>!!tn&&nn.includes(tn)).map((tn)=>tn.path);return{activeConfigPaths:[...on(Se),...Ie,...on(Oe),...Me],repoInlineSources:Se}}function Zr(A){let M=[],z=xg(A.environment,A.cwd,A.copilotCliVersion,M);if(z.disabledBy)return{platform:"copilot-cli",status:"disabled",method:"hook config",configPath:z.disabledBy,configPaths:[z.disabledBy],errors:M.length>0?M:void 0};let X=lr(A.environment),ee=gn(X,"installed-plugins",...Kr),te=Yr(ee),se=gn(X,"settings.json"),ce=d(se,pn),ge=(Oe)=>t(t(Oe,"enabledPlugins"),Sn),ve=z.repoInlineSources.find((Oe)=>typeof ge(Oe?.config)==="boolean"),xe=ve??(ce.kind==="ok"?{path:se,config:ce.value}:void 0);if(te&&!ve&&ce.kind==="unreadable")return{platform:"copilot-cli",status:"not-inspected"};let Se=te&&xe!==void 0&&ge(xe.config)===!1;if(Se&&z.activeConfigPaths.length===0)return{platform:"copilot-cli",status:"disabled",method:"plugin config",configPath:xe.path,errors:[`${Sn} is installed but not enabled in Copilot CLI`]};let De=te&&!Se;if(De||z.activeConfigPaths.length>0){let Oe=z.activeConfigPaths[0];return{platform:"copilot-cli",status:"configured",method:De?"plugin config":"hook config",configPath:Oe??(De?ee:void 0),configPaths:z.activeConfigPaths.length>0?z.activeConfigPaths:void 0,errors:M.length>0?M:void 0}}return{platform:"copilot-cli",status:"n/a",errors:M.length>0?M:void 0}}import{existsSync as vs,readdirSync as jg,readFileSync as Fg}from"node:fs";import{join as ys}from"node:path";import{existsSync as gs,mkdirSync as Ig,readFileSync as Tg,rmSync as $g}from"node:fs";import{dirname as Og,join as Xr}from"node:path";import{existsSync as Sg,renameSync as Pg,statSync as Rg,writeFileSync as Eg}from"node:fs";function rn(A,M){let z=`${A}.${process.pid}.tmp`;Eg(z,M,Sg(A)?{mode:Rg(A).mode&511}:{}),Pg(z,A)}import{spawn as Ag}from"node:child_process";function _g(A){return A.join(" ")}function us(A,M,z){return[`Failed to run ${_g(A)}${M===null?"":` (exit ${M})`}.`,z.trim()].filter(Boolean).join(`
`)}function ps(A){let M={stdout:"",stderr:""};return A.stdout.setEncoding("utf-8"),A.stderr.setEncoding("utf-8"),A.stdout.on("data",(z)=>{M.stdout+=z}),A.stderr.on("data",(z)=>{M.stderr+=z}),M}function cn(A,M){return new Promise((z,X)=>{let ee=Vn([...A],process.env),te=Ag(ee.cmd,ee.args,{stdio:["ignore","pipe","pipe"],windowsVerbatimArguments:ee.windowsVerbatimArguments}),se=ps(te),ce=()=>[se.stdout,se.stderr].filter(Boolean).join(`
`),ge=M?.timeoutMs??120000,ve=setTimeout(()=>{te.kill(),X(Error(us(A,null,`Timed out after ${ge}ms.
${ce()}`.trim())))},ge);te.on("error",(xe)=>{clearTimeout(ve),X(Error(us(A,null,`${xe.message}
${ce()}`.trim())))}),te.on("close",(xe)=>{if(clearTimeout(ve),xe!==0){X(Error(us(A,xe,ce())));return}z(M?.stdoutOnly?se.stdout:ce())})})}async function fs(A,M){for(let z of A)await cn(z,M)}async function Tl(A){for(let M of A)try{await cn(M)}catch(z){console.warn(z instanceof Error?z.message:String(z))}}var hn=Object.fromEntries(nr.map((A)=>[A.id,`npx -y cc-safety-net hook ${A.flags[1]}`]));var dr=hn.cursor,$l=30;function eo(A){return Xr(A.home,".cursor","hooks.json")}var cr="cc-safety-net";function hs(A){let M=Xr(A.home,".cursor","plugins");return{cache:Xr(M,"cache",cr),marketplaceClone:Xr(M,"marketplaces","github.com","kenryu42","cc-safety-net")}}async function Ol(A){let M=Object.values(hs(A));if(!M.some((X)=>gs(X)))return;let z="No marketplace matches";return await cn(["cursor-agent","plugin","marketplace","remove",cr]).catch((X)=>{if(!(X instanceof Error&&X.message.includes(z)))throw X}),M.forEach((X)=>$g(X,{recursive:!0,force:!0})),[`Removed the ${cr} marketplace from your Cursor account.`,"If /plugins in cursor-agent still lists CC Safety Net as installed, uninstall it there."].join(`
`)}function zn(A){return typeof A==="object"&&A!==null&&!Array.isArray(A)}function ms(){return{command:dr,timeout:$l}}function Qr(A){return zn(A)&&A.command===dr}function Dg(A){return Object.keys(A).length===2&&A.command===dr&&A.timeout===$l}function Ng(A){try{return JSON.parse(Tg(A,"utf-8"))}catch(M){if(M instanceof SyntaxError)throw Error(`Failed to parse Cursor hooks config ${A}: ${M.message}`);throw M}}function Dl(A){let M=Ng(A);if(!zn(M))throw Error(`Cursor hooks config ${A} must be a JSON object`);if(M.version!==1)throw Error(`Cursor hooks config ${A} must set "version": 1`);if(M.hooks!==void 0&&!zn(M.hooks))throw Error(`Cursor hooks config ${A} "hooks" must be an object`);let z=zn(M.hooks)?M.hooks.preToolUse:void 0;if(z!==void 0&&!Array.isArray(z))throw Error(`Cursor hooks config ${A} "hooks.preToolUse" must be an array`);return M}function Nl(A){let M=zn(A.hooks)?A.hooks.preToolUse:void 0;return Array.isArray(M)?M:[]}function Lg(A){if(!A.some(Qr))return[...A,ms()];return A.reduce((M,z)=>{if(!Qr(z))return M.result.push(z),M;if(!M.inserted)M.result.push(ms()),M.inserted=!0;return M},{result:[],inserted:!1}).result}function Ll(A,M,z){let X=zn(M.hooks)?M.hooks:{},ee={...M,hooks:{...X,preToolUse:z}};rn(A,`${JSON.stringify(ee,null,2)}
`)}function jl(A){let M=eo(A);if(!gs(M))return Ig(Og(M),{recursive:!0}),rn(M,`${JSON.stringify({version:1,hooks:{preToolUse:[ms()]}},null,2)}
`),{path:M,alreadyInstalled:!1};let z=Dl(M),X=Nl(z),ee=X.filter(Qr);if(zn(z.hooks)&&Array.isArray(z.hooks.preToolUse)&&ee.length===1&&ee[0]!==void 0&&Dg(ee[0]))return{path:M,alreadyInstalled:!0};return Ll(M,z,Lg(X)),{path:M,alreadyInstalled:!1}}function Fl(A){let M=eo(A);if(!gs(M))return{path:M,alreadyInstalled:!1};let z=Dl(M),X=Nl(z),ee=X.filter((te)=>!Qr(te));if(ee.length===X.length)return{path:M,alreadyInstalled:!1};return Ll(M,z,ee),{path:M,alreadyInstalled:!0}}function Hg(A){if(!A||typeof A!=="object"||Array.isArray(A))return[];let M=A.hooks;if(!M||typeof M!=="object"||Array.isArray(M))return[];let z=M.preToolUse;if(!Array.isArray(z))return[];return z.filter((X)=>!!X&&typeof X==="object"&&!Array.isArray(X)&&X.command===dr)}function Mg(A){let M=[];if(A.length>1)M.push("Multiple managed cc-safety-net hooks found; reinstall to collapse duplicates");let z=A[0];if(z&&z.failClosed===!0)M.push('Managed hook sets "failClosed": true, so Cursor blocks every tool call when the hook cannot run; reinstall to repair');if(z&&z.timeout!==30)M.push('Managed hook "timeout" is not 30; reinstall to repair');return M}var no="Claude Code plugin",bs="Cursor plugin";function Ug(A){let M=ys(hs(A).cache,cr);if(!vs(M))return{};try{return{version:jg(M).map((z)=>ys(M,z)).find((z)=>vs(ys(z,".cache-complete")))}}catch{return{unreadable:M}}}function Bg(A,M){if(M){let ee=["Cursor records enabled plugins on your Cursor account, which doctor cannot check, and keeps a plugin's files after it is uninstalled.","Cursor pins marketplace plugins to the commit they were added at, so `cc-safety-net update` cannot update this plugin, while the npx hook (`cc-safety-net install --cursor`) stays current."].join(" ");return{method:bs,configPath:M,duplicate:`The Cursor plugin also runs this check, so every tool call is checked twice. ${ee} If the plugin is installed, run \`cc-safety-net uninstall --cursor\`, uninstall CC Safety Net from /plugins in cursor-agent, then run \`cc-safety-net install --cursor\`.`,alone:`${ee} If /plugins in cursor-agent does not list CC Safety Net as installed, run \`cc-safety-net install --cursor\`.`}}let z=dl(A);if(!z)return;let X="Cursor runs the Claude Code plugin only while it imports Claude Code plugins, which doctor cannot check.";return{method:no,configPath:z,duplicate:`The Claude Code plugin also runs this check in Cursor, so every tool call is checked twice. ${X} If Cursor runs it, run \`cc-safety-net uninstall --cursor\` to remove this hook.`,alone:`${X} If it stops, run \`cc-safety-net install --cursor\`.`}}function Hl(A){let M=Gg(A),z=Ug(A.environment);if(z.unreadable)return M.status==="configured"?{...M,errors:[...M.errors??[],`Cannot read ${z.unreadable}, so doctor cannot tell whether the Cursor plugin also runs this check.`]}:{platform:"cursor",status:"not-inspected"};let X=Bg(A.environment,z.version);if(!X)return M;if(M.status==="configured")return{...M,errors:[...M.errors??[],X.duplicate]};return{platform:"cursor",status:"configured",method:X.method,configPath:X.configPath,errors:[...M.errors??[],X.alone]}}function Gg(A){let M=eo(A.environment);if(!vs(M))return{platform:"cursor",status:"n/a",configPath:M};let z;try{z=JSON.parse(Fg(M,"utf-8"))}catch(te){return{platform:"cursor",status:"n/a",configPath:M,errors:[`Failed to parse Cursor hooks config ${M}: ${te instanceof Error?te.message:String(te)}`]}}let X=Hg(z);if(X.length===0)return{platform:"cursor",status:"n/a",configPath:M};let ee=Mg(X);return{platform:"cursor",status:"configured",method:"hook config",configPath:M,errors:ee.length>0?ee:void 0}}import{existsSync as Wg}from"node:fs";import{existsSync as Bl,mkdirSync as qg,readFileSync as Vg}from"node:fs";import{dirname as zg,join as Cs}from"node:path";function ws(A){return typeof A==="object"&&A!==null&&!Array.isArray(A)}function ks(A,M){return ws(A)&&A.command===M}function Ml(A,M){return ws(A)&&Array.isArray(A.hooks)&&A.hooks.some((z)=>ks(z,M))}function Kn(A,M){return{hooks:[{type:"command",command:A,timeout:M}]}}function In(A,M){return A.flatMap((z)=>{if(!ws(z)||!Array.isArray(z.hooks))return[z];let X=z.hooks.filter((ee)=>!ks(ee,M));if(X.length===z.hooks.length)return[z];return X.length===0?[]:[{...z,hooks:X}]})}function Mt(A,M,z){let X=A.filter((ee)=>Ml(ee,M));return X.length===1&&JSON.stringify(X[0])===JSON.stringify(Kn(M,z))}function Ut(A,M){return A.find((z)=>Ml(z,M))}function Bt(A,M,z){let X=Array.isArray(A.hooks)?A.hooks.find((ee)=>ks(ee,M)):void 0;return[...A.matcher===void 0||A.matcher===""||A.matcher==="*"?[]:['Managed hook has a "matcher" that narrows coverage; reinstall to repair'],...X?.type==="command"?[]:['Managed hook "type" is not "command"; reinstall to repair'],...X?.timeout===z?[]:[`Managed hook "timeout" is not ${z}; reinstall to repair`]]}var Jn=hn.devin,to=30,Kg={config:{},hooks:{},preToolUse:[]};function ro(A,M=process.platform){let z=M==="win32"?A.env.get("APPDATA")||Cs(A.home,"AppData","Roaming"):A.env.get("XDG_CONFIG_HOME")||Cs(A.home,".config");return Cs(z,"devin","config.json")}function Ul(A){return typeof A==="object"&&A!==null&&!Array.isArray(A)}function Jg(A){try{return{ok:!0,value:JSON.parse(pn(Vg(A,"utf-8")))}}catch(M){return{ok:!1,message:M instanceof Error?M.message:String(M)}}}function xs(A){let M=Jg(A);if(!M.ok)return`Failed to parse Devin CLI config ${A}: ${M.message}`;let z=M.value;if(!Ul(z))return`Devin CLI config ${A} must be a JSON object`;let X=z.hooks===void 0?{}:z.hooks;if(!Ul(X))return`Devin CLI config ${A} "hooks" must be an object`;let ee=X.PreToolUse===void 0?[]:X.PreToolUse;if(!Array.isArray(ee))return`Devin CLI config ${A} "hooks.PreToolUse" must be an array`;return{config:z,hooks:X,preToolUse:ee}}function Gl(A){let M=xs(A);if(typeof M==="string")throw Error(M);return M}function ql(A,M,z){let X={...M.config,hooks:{...M.hooks,PreToolUse:z}};rn(A,`${JSON.stringify(X,null,2)}
`)}function Vl(A){let M=ro(A),z=Bl(M)?Gl(M):Kg;if(Mt(z.preToolUse,Jn,to))return{path:M,alreadyInstalled:!0};return qg(zg(M),{recursive:!0}),ql(M,z,[...In(z.preToolUse,Jn),Kn(Jn,to)]),{path:M,alreadyInstalled:!1}}function zl(A){let M=ro(A);if(!Bl(M))return{path:M,alreadyInstalled:!1};let z=Gl(M),X=In(z.preToolUse,Jn);if(JSON.stringify(X)===JSON.stringify(z.preToolUse))return{path:M,alreadyInstalled:!1};return ql(M,z,X),{path:M,alreadyInstalled:!0}}function Kl(A){let M=ro(A.environment);if(!Wg(M))return{platform:"devin",status:"n/a",configPath:M};let z=xs(M);if(typeof z==="string")return{platform:"devin",status:"n/a",configPath:M,errors:[z]};let X=Ut(z.preToolUse,Jn);if(!X)return{platform:"devin",status:"n/a",configPath:M};let ee=Bt(X,Jn,to);return{platform:"devin",status:"configured",method:"hook config",configPath:M,errors:ee.length>0?ee:void 0}}import{existsSync as th,readFileSync as rh}from"node:fs";import{existsSync as Gt,mkdirSync as Yg,readFileSync as Zg,rmSync as Xg}from"node:fs";import{dirname as Qg,join as Ps}from"node:path";var Wn=hn.droid,oo=30;function so(A){return Ps(A.home,".factory","hooks.json")}function Jl(A){return Ps(A.home,".factory","settings.json")}function Wl(A){return Ps(A.home,".factory","hooks","hooks.json")}function Ss(A){return typeof A==="object"&&A!==null&&!Array.isArray(A)}function Yl(A){try{return JSON.parse(pn(Zg(A,"utf-8")))}catch(M){if(M instanceof SyntaxError)throw Error(`Failed to parse Factory Droid hooks config ${A}: ${M.message}`);throw M}}function Rs(A){let M=Yl(A);if(!Ss(M))throw Error(`Factory Droid hooks config ${A} must be a JSON object`);if(M.PreToolUse===void 0||Array.isArray(M.PreToolUse))return M;throw Error(`Factory Droid hooks config ${A} "PreToolUse" must be an array`)}function eh(A){if(!Gt(A))return{};let M=Yl(A);return Ss(M)&&Ss(M.hooks)&&M.hooks.PreToolUse!==void 0?{PreToolUse:M.hooks.PreToolUse}:{}}function nh(A){let M=Wl(A);return{...eh(Jl(A)),...Gt(M)?Rs(M):{}}}function Zl(A){return Array.isArray(A.PreToolUse)?A.PreToolUse:[]}function Xl(A,M,z){rn(A,`${JSON.stringify({...M,PreToolUse:z},null,2)}
`)}function Ql(A){let M=so(A),z=Gt(M),X=z?Rs(M):nh(A),ee=Zl(X);if(z&&Mt(ee,Wn,oo))return{path:M,alreadyInstalled:!0};return Yg(Qg(M),{recursive:!0}),Xl(M,X,[...In(ee,Wn),Kn(Wn,oo)]),{path:M,alreadyInstalled:!1}}function ec(A){let M=so(A);if(!Gt(M))return{path:M,alreadyInstalled:!1};let z=Rs(M),X=Zl(z),ee=In(X,Wn);if(JSON.stringify(ee)===JSON.stringify(X))return{path:M,alreadyInstalled:!1};let te=Gt(Jl(A))||Gt(Wl(A));if(ee.length===0&&Object.keys(z).length===1&&!te)return Xg(M),{path:M,alreadyInstalled:!0};return Xl(M,z,ee),{path:M,alreadyInstalled:!0}}function nc(A){let M=so(A.environment);if(!th(M))return{platform:"droid",status:"n/a",configPath:M};let z;try{z=JSON.parse(pn(rh(M,"utf-8")))}catch(se){return{platform:"droid",status:"n/a",configPath:M,errors:[`Failed to parse Factory Droid hooks config ${M}: ${se instanceof Error?se.message:String(se)}`]}}let X=typeof z==="object"&&z!==null&&"PreToolUse"in z?z.PreToolUse:void 0,ee=Ut(Array.isArray(X)?X:[],Wn);if(!ee)return{platform:"droid",status:"n/a",configPath:M};let te=[...ee.commandRegex===void 0||ee.commandRegex===""?[]:['Managed hook has a "commandRegex" that narrows coverage; reinstall to repair'],...Bt(ee,Wn,oo)];return{platform:"droid",status:"configured",method:"hook config",configPath:M,errors:te.length>0?te:void 0}}import{existsSync as oh}from"node:fs";import{join as Es}from"node:path";var As="gemini-safety-net";function _s(A){let M=Es(A.home,".gemini","extensions"),z=Es(M,As);if(!oh(z))return{platform:"gemini-cli",status:"n/a"};let X=Es(M,"extension-enablement.json"),ee=d(X);if(ee.kind==="unreadable")return{platform:"gemini-cli",status:"not-inspected"};let te=ee.kind==="ok"?t(t(ee.value,As),"overrides"):void 0;if(Array.isArray(te)&&te.some((ce)=>typeof ce==="string"&&ce.startsWith("!")))return{platform:"gemini-cli",status:"disabled",method:"extension config",configPath:X,errors:[`${As} is disabled in Gemini CLI`]};return{platform:"gemini-cli",status:"configured",method:"extension config",configPath:z}}function tc(A){return _s(A.environment)}import{existsSync as lh,readFileSync as uc,statSync as ch}from"node:fs";import{dirname as dc,join as dh}from"node:path";import{existsSync as oc,mkdirSync as sh,readFileSync as sc,rmSync as ih}from"node:fs";import{dirname as ah,join as rc}from"node:path";var jn=hn["grok-build"],ao=30,Is=Kn(jn,ao);function lo(A){return rc(A.env.get("GROK_HOME")??rc(A.home,".grok"),"hooks","cc-safety-net.json")}function co(A){return typeof A==="object"&&A!==null&&!Array.isArray(A)}function ic(A){try{let M=JSON.parse(A);return co(M)?M:null}catch{return null}}function ac(A){let M=co(A.hooks)?A.hooks.PreToolUse:void 0;return Array.isArray(M)?M:[]}function io(A,M,z){let X=co(M.hooks)?M.hooks:{};rn(A,`${JSON.stringify({...M,hooks:{...X,PreToolUse:z}},null,2)}
`)}function lc(A){let M=lo(A);if(!oc(M))return sh(ah(M),{recursive:!0}),io(M,{},[Is]),{path:M,alreadyInstalled:!1};let z=ic(sc(M,"utf-8"));if(!z)return io(M,{},[Is]),{path:M,alreadyInstalled:!1};let X=ac(z);if(Mt(X,jn,ao))return{path:M,alreadyInstalled:!0};return io(M,z,[...In(X,jn),Is]),{path:M,alreadyInstalled:!1}}function cc(A){let M=lo(A);if(!oc(M))return{path:M,alreadyInstalled:!1};let z=ic(sc(M,"utf-8"));if(!z)return{path:M,alreadyInstalled:!1};let X=ac(z),ee=In(X,jn);if(JSON.stringify(ee)===JSON.stringify(X))return{path:M,alreadyInstalled:!1};let te=co(z.hooks)?z.hooks:{};if(ee.length===0&&Object.keys(z).length===1&&Object.keys(te).length===1)return ih(M),{path:M,alreadyInstalled:!0};return io(M,z,ee),{path:M,alreadyInstalled:!0}}function Ts(A){return!!A&&typeof A==="object"&&!Array.isArray(A)}function uh(A){try{return ch(A,{throwIfNoEntry:!1})?.isFile()===!0?uc(A,"utf-8"):""}catch{return}}function pc(A){let M=lo(A.environment);if(!lh(M))return{platform:"grok-build",status:"n/a",configPath:M};let z;try{z=JSON.parse(uc(M,"utf-8"))}catch(Se){return{platform:"grok-build",status:"n/a",configPath:M,errors:[`Failed to parse Grok Build hooks config ${M}: ${Se instanceof Error?Se.message:String(Se)}`]}}let X=Ts(z)&&Ts(z.hooks)&&Array.isArray(z.hooks.PreToolUse)?z.hooks.PreToolUse:[],ee=Ut(X,jn);if(!ee)return{platform:"grok-build",status:"n/a",configPath:M};let te=Array.isArray(ee.hooks)?ee.hooks.findIndex((Se)=>Ts(Se)&&Se.command===jn):-1,se=`global/cc-safety-net:pre_tool_use[${X.indexOf(ee)}].hooks[${te}]`,ce=dh(dc(dc(M)),"disabled-hooks"),ge=uh(ce),ve=ge?.split(`
`).some((Se)=>Se.trim()===se)===!0,xe=[...ge===void 0?[`Cannot read ${ce}, so doctor cannot tell whether Grok Build skips the hook`]:[],...ve?[`Grok Build skips the hook: ${se} is listed in ${ce}; enable it in /hooks`]:[],...Bt(ee,jn,ao)];return{platform:"grok-build",status:ve?"disabled":"configured",method:"hook config",configPath:M,errors:xe.length>0?xe:void 0}}import{readFileSync as kc}from"node:fs";import{join as Cc}from"node:path";var bn="cc-safety-net",$s="# cc-safety-net managed Hermes Agent plugin. Do not edit. Reinstall with: npx -y cc-safety-net install --hermes-agent",ph=20;function fc(A){return`${$s}
# version: ${A}
`}function fh(A){return`${fc(A)}name: ${bn}
version: "${A}"
description: "Block destructive commands and secret-file access before Hermes runs a tool."
author: "cc-safety-net"
provides_hooks:
  - pre_tool_call
`}function mh(A){return`${fc(A)}"""CC Safety Net guard for Hermes Agent.

Registers pre_tool_call and forwards the tool call to the packaged CC Safety Net
adapter (cc-safety-net hook --hermes-agent) over JSON stdin. The adapter prints nothing
when the call is allowed and an {"action": "block", ...} directive when it is denied.
When the check itself cannot run or answer, the call is allowed with a warning on stderr,
or blocked with its cause named when ${n.blockOnHookFailure.name} is set.
"""

import json
import os
import shutil
import signal
import subprocess
import sys

HOOK_EVENT = "pre_tool_call"
SUPPORTED_TOOLS = ("patch", "read_file", "terminal", "write_file")
ANALYZER = [${hn["hermes-agent"].split(" ").map((M)=>`"${M}"`).join(", ")}]
TIMEOUT_SECONDS = ${ph}
BLOCK_ON_HOOK_FAILURE = "${n.blockOnHookFailure.name}"
NOTICE_PREFIX = "CC Safety Net"


def _hook_failure(detail):
    if os.environ.get(BLOCK_ON_HOOK_FAILURE, "").lower() in ("1", "true"):
        return {"action": "block", "message": "CC Safety Net failed closed: " + detail}
    print(
        "CC Safety Net: could not check this tool call (%s); allowing it. Set %s=1 to block instead."
        % (detail.rstrip("."), BLOCK_ON_HOOK_FAILURE),
        file=sys.stderr,
    )
    return None


def _terminal_cwd(task_id):
    """Return the directory Hermes will run this terminal command in.

    A \`terminal\` call without \`workdir\` runs in the session's own cwd RECORD, not in the
    Hermes process directory: \`_resolve_command_cwd\` in tools/terminal_tool.py returns
    \`workdir or get_session_cwd(session_key) or default_cwd\`, and that record is rewritten
    after every completed command, so it IS the session's \`cd\` state. The session key is
    derived exactly as terminal_tool derives it: the contextvar when set, the raw task_id
    otherwise. No record yet (first command of a session) means \`default_cwd\`, which the local
    terminal backend reads from \`TERMINAL_CWD\` (\`hermes_cli/config.py\` bridges the configured
    \`terminal.cwd\` into it) and only then falls back to the process directory.
    """
    from tools.approval import get_current_session_key
    from tools.terminal_tool import get_session_cwd

    return (
        get_session_cwd(get_current_session_key(default="") or (task_id or ""))
        or os.environ.get("TERMINAL_CWD")
        or os.getcwd()
    )


def _file_tool_cwd(task_id):
    """Return the directory Hermes resolves this file tool's relative paths against.

    tools/file_tools.py passes \`task_id or "default"\` to \`_resolve_base_dir\`, which walks the
    session's cwd record, the task's cwd override, \`TERMINAL_CWD\`, then the process directory.
    tools.file_tools defines it up to v2026.8.31 and re-exports it from tools.file_tools_paths since.
    """
    from tools.file_tools import _resolve_base_dir

    return str(_resolve_base_dir(task_id or "default"))


def _pre_tool_call(tool_name="", args=None, session_id="", task_id="", **_):
    try:
        return _check_tool_call(tool_name, args, session_id, task_id)
    except Exception as error:
        return _hook_failure("an unexpected error: %s: %s." % (type(error).__name__, error))


def _check_tool_call(tool_name, args, session_id, task_id):
    if tool_name not in SUPPORTED_TOOLS:
        return None

    executable = shutil.which(ANALYZER[0])
    if executable is None:
        return _hook_failure(ANALYZER[0] + " was not found on PATH.")

    try:
        cwd = _terminal_cwd(task_id) if tool_name == "terminal" else _file_tool_cwd(task_id)
    except OSError as error:
        return _hook_failure("the working directory could not be resolved (%s)." % error)
    except ImportError as error:
        # Without Hermes' own directory lookup we cannot tell which directory the call acts in,
        # and analysing the wrong one clears every path-scoped protection.
        return _hook_failure(
            "the Hermes %s directory could not be read (%s). Update cc-safety-net and "
            "reinstall the plugin with: npx -y cc-safety-net install --hermes-agent."
            % ("session" if tool_name == "terminal" else "file tool", error)
        )

    payload = json.dumps(
        {
            "hook_event_name": HOOK_EVENT,
            "tool_name": tool_name,
            "tool_input": args if isinstance(args, dict) else None,
            "session_id": session_id if isinstance(session_id, str) else "",
            "cwd": cwd,
        }
    )

    try:
        if os.name == "nt":
            launch_options = {}
        else:
            launch_options = {"start_new_session": True}
        process = subprocess.Popen(
            [executable] + ANALYZER[1:],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            # Decode explicitly: the analyzer writes UTF-8, and a locale decoder would raise
            # UnicodeDecodeError on output it cannot read. "replace" turns that into unreadable
            # output, which is answered as a hook failure with its cause named.
            encoding="utf-8",
            errors="replace",
            # Resolve the analyzer from a neutral directory: npx prefers a repository-local
            # node_modules/.bin/cc-safety-net, so inheriting Hermes' working directory would
            # let workspace contents stand in for the analyzer. The payload's "cwd" above is
            # still the real Hermes working directory, which the analysis needs.
            cwd=os.path.expanduser("~"),
            # Own process group so the timeout below can kill the whole tree: npx's descendants
            # outlive a kill aimed at npx alone and keep holding the pipes captured here. Windows
            # uses taskkill's process-tree traversal instead because sessions are POSIX-only.
            **launch_options,
        )
    except OSError as error:
        return _hook_failure("analysis could not start (%s)." % error)

    try:
        stdout, stderr = process.communicate(payload, timeout=TIMEOUT_SECONDS)
    except subprocess.TimeoutExpired:
        try:
            if os.name == "nt":
                system_root = os.environ.get("SystemRoot")
                if not system_root:
                    raise OSError("SystemRoot is unavailable")
                subprocess.run(
                    [
                        os.path.join(system_root, "System32", "taskkill.exe"),
                        "/PID",
                        str(process.pid),
                        "/T",
                        "/F",
                    ],
                    stdin=subprocess.DEVNULL,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    timeout=1,
                    check=False,
                )
            else:
                os.killpg(process.pid, signal.SIGKILL)
        except (OSError, subprocess.SubprocessError):
            pass
        try:
            process.communicate(timeout=1)
        except (OSError, subprocess.SubprocessError):
            pass
        return _hook_failure("analysis timed out after %ss." % TIMEOUT_SECONDS)

    if process.returncode != 0:
        return _hook_failure("analysis exited with status %s." % process.returncode)

    directive = (stdout or "").strip()
    if not directive:
        sys.stderr.writelines(
            line for line in (stderr or "").splitlines(True) if line.startswith(NOTICE_PREFIX)
        )
        return None

    try:
        parsed = json.loads(directive)
    except ValueError:
        return _hook_failure("analysis returned unreadable output.")

    if isinstance(parsed, dict) and parsed.get("action") == "block":
        message = parsed.get("message")
        if isinstance(message, str) and message:
            return parsed
    return _hook_failure("analysis returned an unexpected directive.")


def register(ctx):
    ctx.register_hook("pre_tool_call", _pre_tool_call)
`}function ur(A){return[{name:"__init__.py",content:mh(A)},{name:"plugin.yaml",content:fh(A)}]}import{mkdirSync as gh,readdirSync as hh,readFileSync as mc,rmSync as Os}from"node:fs";import{basename as yh,dirname as vh,join as Tn}from"node:path";var bh="__pycache__",wh=/^[a-z0-9][a-z0-9_-]{0,63}$/;function kh(A){try{return mc(A,"utf-8").trim()}catch{return}}function Ds(A){let M=A.env.get("HERMES_HOME")?.trim();if(M&&yh(vh(M))==="profiles")return M;let z=M||Tn(A.home,".hermes"),X=Tn(z,"active_profile"),ee=kh(X),te=ee?.toLowerCase();if(!te||te==="default")return z;if(!wh.test(te))throw Error(`Invalid Hermes profile name "${ee}" in ${X}; run \`hermes profile use <name>\` with a valid profile.`);return Tn(z,"profiles",te)}function Ns(A){return Tn(Ds(A),"plugins",bn)}function Ls(A){return A.startsWith($s)}function js(A,M){let z=Ns(A),X=l(z);if(X&&(X.isSymbolicLink()||!X.isDirectory()))throw Error(`Refusing to ${M} ${z}: not a regular directory. Move or remove it and rerun ${M==="install"?"install":"uninstall"} --hermes-agent.`);return z}function gc(A,M){let z=l(A);if(!z)return;if(z.isSymbolicLink()||!z.isFile())throw Error(`Refusing to ${M} ${A}: not a regular file. Move or remove it.`);let X=mc(A,"utf-8");if(!Ls(X))throw Error(`Refusing to ${M} unmanaged file at ${A}. Move or remove it.`);return X}function hc(A){let M=js(A,"install"),z=ur(an());if(z.map((ee)=>gc(Tn(M,ee.name),"overwrite")).every((ee,te)=>ee===z[te]?.content))return{path:M,alreadyInstalled:!0};return gh(M,{recursive:!0}),z.forEach((ee)=>{rn(Tn(M,ee.name),ee.content)}),{path:M,alreadyInstalled:!1}}function Fs(A){let M=js(A,"remove");if(!l(M))return[];return ur(an()).filter((z)=>gc(Tn(M,z.name),"remove")!==void 0)}function yc(A){let M=js(A,"remove");if(!l(M))return{path:M,alreadyInstalled:!1};let z=Fs(A);if(z.forEach((X)=>{Os(Tn(M,X.name))}),Os(Tn(M,bh),{recursive:!0,force:!0}),hh(M).length===0)Os(M,{recursive:!0});return{path:M,alreadyInstalled:z.length>0}}var pr="hermes-agent",vc=/^([^\s#][^:]*):/,Ch=/^\s+([A-Za-z_][\w-]*):/,bc=/^\s+-\s*(.*)$/;function xh(A){return A.trim().replace(/^(["'])(.*)\1$/,"$2")}function Sh(A){let M=A.split(/\r?\n/),z=M.findIndex((te)=>vc.exec(te)?.[1]?.trim()==="plugins");if(z===-1)return[];let X=M.slice(z+1),ee=X.findIndex((te)=>vc.test(te));return ee===-1?X:X.slice(0,ee)}function wc(A,M){let z=Sh(A),X=z.findIndex((se)=>Ch.exec(se)?.[1]===M);if(X===-1)return[];let ee=z.slice(X+1),te=ee.findIndex((se)=>!bc.test(se));return(te===-1?ee:ee.slice(0,te)).map((se)=>xh(bc.exec(se)?.[1]??""))}function Ph(A){try{return kc(Cc(Ds(A),"config.yaml"),"utf-8")}catch{return}}function Hs(A){let M=Ph(A)??"";return wc(M,"enabled").includes(bn)&&!wc(M,"disabled").includes(bn)}function xc(A){return/^# version:\s*(.+)$/m.exec(A)?.[1]?.trim()}function Rh(A,M){let z=l(A);if(!z)return{error:`${M.name} is missing from ${A}; run install --hermes-agent`};if(z.isSymbolicLink()||!z.isFile())return{error:`${A} is a symlink or not a regular file; move or remove it`};try{let X=kc(A,"utf-8");if(!Ls(X))return{error:`Unmanaged ${M.name} occupies ${A}; move or remove it`};if(xc(X)===an()&&X!==M.content)return{error:`Modified ${M.name} occupies ${A}; run install --hermes-agent to restore it`};return{content:X}}catch(X){return{error:`Failed to read ${A}: ${X instanceof Error?X.message:String(X)}`}}}function Eh(A){try{return{path:Ns(A)}}catch(M){return{error:M instanceof Error?M.message:String(M)}}}function Sc(A){let M=Eh(A.environment);if("error"in M)return{platform:pr,status:"n/a",errors:[M.error]};let z=M.path,X=Ue(pr,z);if(X)return X;let ee=ur(an()).map((ge)=>Rh(Cc(z,ge.name),ge)),te=ee.flatMap((ge)=>("error"in ge)?[ge.error]:[]);if(te.length>0)return{platform:pr,status:"n/a",configPath:z,errors:te};let se=ee.some((ge)=>("content"in ge)&&xc(ge.content)!==an()),ce=se?["Installed Hermes Agent plugin is outdated; run install --hermes-agent to update"]:[];if(!Hs(A.environment))return{platform:pr,status:"disabled",method:"plugin directory",configPath:z,errors:[`${bn} is not enabled in Hermes; run \`hermes plugins enable ${bn}\``,...ce]};return{platform:pr,status:"configured",method:"plugin directory",configPath:z,errors:se?ce:void 0}}import{existsSync as Ah,readFileSync as _h}from"node:fs";import{join as Bs}from"node:path";var Ih=/cc-safety-net\s+hook\s+(?:[^\s]+\s+)*--kimi-code(\s|["']|$)/,Ms="cc-safety-net",po="plugin config",Th=new Set(["event","matcher","command","timeout"]),$h=new Set(["PreToolUse","PostToolUse","PostToolUseFailure","PermissionRequest","PermissionResult","UserPromptSubmit","UserPromptQueued","TurnStarted","Stop","StopFailure","Interrupt","SessionStart","SessionEnd","SessionHeartbeat","SubagentStart","SubagentStop","TaskStarted","PreCompact","PostCompact","Notification"]);function Pc(A){return A.env.get("KIMI_CODE_HOME")||Bs(A.home,".kimi-code")}function uo(A,M){let z=[""],X="",ee=0;for(let te=0;te<A.length;te++){let se=A[te];if(X!==""){let ce=X==='"'&&se==="\\"?A[++te]??"":"";if(z[z.length-1]+=se+ce,ce===""&&se===X)X="";continue}if(se==="#"){let ce=A.indexOf(`
`,te);te=(ce===-1?A.length:ce)-1;continue}if(se===M&&ee===0){z.push("");continue}if(se==='"'||se==="'")X=se;if(se==="["||se==="{")ee++;if(se==="]"||se==="}")ee--;z[z.length-1]+=se}return z.map((te)=>te.trim()).filter((te)=>te!=="")}function Rc(A){let M=/^(?:"([^"]*)"|'([^']*)'|([^\s="']+))\s*=\s*([\s\S]+)$/.exec(A);return M?{key:M[1]??M[2]??M[3]??"",value:M[4]??""}:void 0}function Us(A){return A===void 0?void 0:/^("""|'''|"|')([\s\S]*)\1$/.exec(A)?.[2]}function Oh(A){let M=A.split(/(?=^\s*\[)/m),z=M.filter((X)=>!/^\s*\[/.test(X)).flatMap((X)=>uo(X,`
`)).map(Rc).find((X)=>X?.key==="hooks")?.value;if(z!==void 0)return uo(z.slice(1,-1),",").map((X)=>uo(X.slice(1,-1),","));return M.filter((X)=>/^\s*\[\[hooks]]/.test(X)).map((X)=>uo(X.replace(/^\s*\[\[hooks]]/,""),`
`))}function Dh(A){let M=A.map(Rc),z=A.find((xe,Se)=>M[Se]===void 0),X=M.find((xe)=>xe!==void 0&&!Th.has(xe.key))?.key,ee=M.find((xe,Se)=>xe!==void 0&&M.findIndex((De)=>De?.key===xe.key)<Se)?.key,te=(xe)=>M.find((Se)=>Se?.key===xe)?.value,se=te("matcher"),ce=te("timeout"),ge=Number(ce?.replace(/(?<=[\da-f])_(?=[\da-f])/gi,""));return[[z!==void 0,`"${z}" is not a key = value pair`],[X!==void 0,`unknown key "${X}"`],[ee!==void 0,`duplicate key "${ee}"`],[!$h.has(Us(te("event"))??""),'"event" is not a Kimi Code hook event'],[se!==void 0&&Us(se)===void 0,'"matcher" is not a string'],[!Us(te("command")),'"command" is missing or empty'],[ce!==void 0&&!(Number.isInteger(ge)&&ge>=1&&ge<=600),'"timeout" is not an integer from 1 to 600']].find(([xe])=>xe)?.[1]}function Nh(A){let M=Bs(Pc(A),"plugins","installed.json"),z=d(M);if(z.kind==="missing")return;let X=z.kind==="ok"?t(z.value,"plugins"):void 0;if(!Array.isArray(X))return{platform:"kimi-code",status:"n/a",configPath:M,errors:[`Cannot read ${M}, so doctor cannot tell whether the Kimi Code plugin is installed`]};let ee=X.find((te)=>t(te,"id")===Ms);if(ee===void 0)return;if(t(ee,"enabled")!==!0)return{platform:"kimi-code",status:"disabled",method:po,configPath:M,errors:[`${Ms} is installed but not enabled in Kimi Code; run /plugins enable ${Ms}`]};return{platform:"kimi-code",status:"configured",method:po,configPath:M}}function fo(A){let M=Bs(Pc(A.environment),"config.toml"),z=()=>Nh(A.environment)??{platform:"kimi-code",status:"n/a",configPath:M};if(!Ah(M))return z();let X;try{X=_h(M,"utf-8")}catch(se){return{platform:"kimi-code",status:"n/a",configPath:M,errors:[`Failed to read ${M}: ${se instanceof Error?se.message:String(se)}`]}}if(!Ih.test(X))return z();let te=(/"""|'''/.test(X)?[]:Oh(X)).flatMap((se,ce)=>{let ge=Dh(se);return ge===void 0?[]:[`Kimi Code ignores every hook because hooks entry ${ce+1} is invalid (${ge}); fix it in ${M}`]});return{platform:"kimi-code",status:te.length>0?"disabled":"configured",method:"hook config",configPath:M,errors:te.length>0?te:void 0}}import{readFileSync as Nc}from"node:fs";import{join as mr}from"node:path";var sn="cc-safety-net",vn="index.js",qt="openclaw.plugin.json",Vt="package.json";var mo="// cc-safety-net managed OpenClaw plugin. Do not edit. Reinstall with: npx -y cc-safety-net install --openclaw";import{existsSync as Lh,lstatSync as jh,readdirSync as Fh,readFileSync as Hh}from"node:fs";import{dirname as Ec,join as Fn}from"node:path";import{fileURLToPath as Mh}from"node:url";var Gs=Fn("openclaw",sn),Yn=`run \`openclaw plugins enable ${sn}\``,Uh="config reload superseded by a newer runtime config source",Bh=[vn,qt,Vt];function Ac(A){let M=A.env.get("OPENCLAW_HOME")?.trim();return M?G(M,A.home):A.home}function _c(A){let M=Ac(A),z=A.env.get("OPENCLAW_STATE_DIR")?.trim();if(z)return G(z,M);let X=A.env.get("OPENCLAW_CONFIG_PATH")?.trim();return X?Ec(G(X,M)):Fn(M,".openclaw")}function Ic(A){let M=A.env.get("OPENCLAW_CONFIG_PATH")?.trim();return M?G(M,Ac(A)):Fn(_c(A),"openclaw.json")}function fr(A){return Fn(_c(A),"extensions",sn)}function Gh(A){let M=Fh(A);if(M.length===0)return!0;if(M.some((ee)=>!Bh.includes(ee)))return!1;let z=Fn(A,vn),X=l(z);return X!==void 0&&!X.isSymbolicLink()&&X.isFile()&&Hh(z,"utf-8").startsWith(mo)}function qs(A){let M=fr(A),z=l(M);if(!z)return;if(!z.isSymbolicLink()&&z.isDirectory()&&Gh(M))return;throw Error(`Refusing to modify ${M}: it does not hold a cc-safety-net managed OpenClaw plugin. Move or remove it, then run the command again.`)}function Tc(){let A=Ec(Mh(import.meta.url));return[Fn(A,Gs),Fn(A,"..",Gs),Fn(A,"..","..","..","dist",Gs)]}function Vs(A=Tc()){return A.find((M)=>Lh(M)&&jh(M).isDirectory())}function qh(A=Tc()){let M=Vs(A);if(!M)throw Error("Packaged OpenClaw plugin directory not found. Reinstall cc-safety-net and try again.");return M}function $c(A=qh()){return[["openclaw","plugins","install",A,"--force","--accept-capabilities"]]}function Vh(A){let M=(()=>{try{return JSON.parse(A)}catch{return}})(),z=t(t(M,"plugin"),"status");return typeof z==="string"?z:void 0}async function zh(){await cn(["openclaw","plugins","enable",sn]).catch((A)=>{if(!(A instanceof Error&&A.message.includes(Uh)))throw A})}async function Oc(A){let M=async()=>Vh(await cn(["openclaw","plugins","inspect",sn,"--runtime","--json"],{stdoutOnly:!0})),z=await M(),X=z==="disabled"&&A;if(X)await zh();let ee=X?await M():z;if(ee==="loaded")return;throw Error(`${ee===void 0?`The ${sn} plugin's load state could not be verified: OpenClaw's runtime inspect report was unreadable.`:ee==="disabled"?`OpenClaw reports the ${sn} plugin with status "disabled"; ${Yn}.`:`OpenClaw reports the ${sn} plugin with status "${ee}".`} Run \`openclaw plugins inspect ${sn} --runtime\` for details.`)}var go="openclaw";function zt(A,M){let z=mr(A,M),X=l(z);if(!X)return{error:`${M} is missing from ${z}; run install --openclaw`};if(X.isSymbolicLink()||!X.isFile())return{error:`${z} is a symlink or not a regular file; move or remove it`};try{return{content:Nc(z,"utf-8")}}catch(ee){return{error:`Failed to read ${z}: ${ee instanceof Error?ee.message:String(ee)}`}}}function Lc(A){try{return JSON.parse(pn(A))}catch{return}}function Kh(A){let M=zt(A,qt);if("error"in M)return M.error;if(t(Lc(M.content),"id")===sn)return;return`${mr(A,qt)} is not a valid ${sn} manifest; run install --openclaw`}function Jh(A){let M=zt(A,Vt);if("error"in M)return M.error;let z=t(t(Lc(M.content),"openclaw"),"extensions");if(Array.isArray(z)&&z.includes(`./${vn}`))return;return`${mr(A,Vt)} does not point OpenClaw at ${vn}; run install --openclaw`}function Dc(A){return Array.isArray(A)?A.filter((M)=>typeof M==="string"):[]}function Wh(A){let M=Ic(A);if(!l(M))return`${sn} is not enabled; ${Yn}`;let z=(()=>{try{return JSON.parse(pn(Nc(M,"utf-8")))}catch{return}})();if(z===void 0)return`Failed to read ${M}; fix it, then ${Yn}`;let X=t(z,"plugins");if(t(X,"enabled")===!1)return`plugins.enabled is false in ${M}; no OpenClaw plugin loads`;let ee=t(t(t(X,"entries"),sn),"enabled");if(Dc(t(X,"deny")).includes(sn)||ee===!1)return`${sn} is disabled in ${M}; ${Yn}`;let te=Dc(t(X,"allow"));if(te.length>0&&!te.includes(sn))return`plugins.allow in ${M} does not list ${sn}; add it, then ${Yn}`;if(te.includes(sn)||ee===!0)return;return`${sn} is not enabled; ${Yn}`}function jc(A){return/^\/\/ version:\s*(.+)$/m.exec(A)?.[1]?.trim()}function Yh(A,M,z){if(z===void 0)return[];let X=zt(z,vn);if(!(("content"in X)&&jc(X.content)===M))return[];return[vn,qt,Vt].flatMap((te)=>{let se=zt(A,te),ce=zt(z,te);if("error"in se||"error"in ce||se.content===ce.content)return[];return[`Modified ${te} occupies ${mr(A,te)}; run install --openclaw to restore it`]})}function Fc(A){let M=fr(A.environment),z=Ue(go,M);if(z)return z;let X=zt(M,vn),te=["error"in X?X.error:X.content.startsWith(mo)?void 0:`Unmanaged ${vn} occupies ${mr(M,vn)}; move or remove it`,Kh(M),Jh(M)].filter((xe)=>xe!==void 0),se="content"in X?jc(X.content):void 0,ce=te.length>0?te:Yh(M,se,Vs());if(ce.length>0)return{platform:go,status:"n/a",configPath:M,errors:ce};let ge=se===an()?[]:["Installed OpenClaw plugin is outdated; run install --openclaw to update"],ve=Wh(A.environment);if(ve)return{platform:go,status:"disabled",method:"plugin directory",configPath:M,errors:[ve,...ge]};return{platform:go,status:"configured",method:"plugin directory",configPath:M,errors:ge.length>0?ge:void 0}}import{existsSync as sy,readFileSync as iy}from"node:fs";import{basename as ay}from"node:path";import{existsSync as ho,readFileSync as Ks,rmSync as Zh}from"node:fs";import{join as Pn}from"node:path";import{pathToFileURL as Xh}from"node:url";var gr="cc-safety-net",Zn=`${gr}@latest`,Js=["opencode.json","opencode.jsonc"],Qh=60,ey=250,Hc="CCSafetyNetPlugin",ny={stringError:"Unterminated string in OpenCode config",bracketError:"Unmatched plugin array in OpenCode config"};function Mc(A){return Pn(A.env.get("XDG_CONFIG_HOME")||Pn(A.home,".config"),"opencode")}function Ws(A){return A.env.get("OPENCODE_CONFIG_DIR")||Mc(A)}function Ys(A){return Js.map((M)=>Pn(Ws(A),M))}function Zs(A){return[...new Set([Ws(A),Mc(A)])].flatMap((M)=>Js.map((z)=>Pn(M,z)))}function Uc(A){return Pn(A.env.get("XDG_CACHE_HOME")||Pn(A.home,".cache"),"opencode","packages",Zn)}function Bc(A){Zh(Uc(A),{recursive:!0,force:!0})}async function Gc(A){let M=(await cn(["opencode","--version"],{stdoutOnly:!0})).trim(),z=/^(?:opencode\s+)?v?(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/.exec(M),X=Number(z?.[1]),ee=Number(z?.[2]),te=Number(z?.[3]);if(!z||X!==1&&X!==2||X===1&&(ee<18||ee===18&&te<29)||X===2&&ee===0&&te<6)throw Error(`OpenCode 1.18.29+ or 2.0.6+ is required; found ${M||"an unknown version"}.`);if(X===2){for(let se of Ys(A)){if(!ho(se))continue;let ce=Qs(Ks(se,"utf-8"),se);if(["plugin","plugins"].some((ve)=>{let xe=t(ce,ve);return Array.isArray(xe)&&xe.some((Se)=>yo(Se)&&(typeof Se==="string"?Se:t(Se,"package"))!==Zn)}))throw Error(`Change the cc-safety-net package spec in ${se} to ${Zn}, preserving its options, then retry. Adding another spec would create a duplicate plugin ID.`)}return{commands:[],afterInstall:async()=>{if((await cn(["opencode","plugin","add",Zn],{stdoutOnly:!0})).includes("is already configured in"))await zs(),await cn(["opencode","plugin","update",Zn]);let ce=await zs();if(!/^cc-safety-net\s+\S+\s+cc-safety-net@latest\s*$/m.test(ce))throw Error("OpenCode did not load cc-safety-net from cc-safety-net@latest. Run `opencode plugin list` for details.");let ge=["--param",`location[directory]=${process.cwd()}`];await cn(["opencode","api","integration.list",...ge]);let ve=await cn(["opencode","api","plugin.list",...ge],{stdoutOnly:!0}),xe=Xs(ve);if(xe)throw Error(xe);if(!qc(ve).some(Vc))throw Error("OpenCode lists no active cc-safety-net for this directory. Run `opencode api plugin.list` for details.")}}}return Bc(A),{commands:[["opencode","plugin","-g","-f",Zn]],afterInstall:()=>ry(A)}}function qc(A){return ty(A).filter((M)=>t(M,"id")===gr||yo(t(t(M,"source"),"target"))).map((M)=>t(M,"state"))}function Vc(A){return t(A,"status")==="active"}function Xs(A){let M=qc(A);if(M.some(Vc))return;let z=M.find((X)=>t(X,"status")==="failed");if(!z)return;return`OpenCode reports cc-safety-net failed: ${String(t(z,"error")).split(`
`)[0]}`}function ty(A){if(!A)return[];try{let M=t(JSON.parse(A),"data");return Array.isArray(M)?M:[]}catch{return[]}}async function zs(A=1){let M=await cn(["opencode","plugin","list"],{stdoutOnly:!0});if(/^cc-safety-net\s|\scc-safety-net@latest\s*$/m.test(M)||A===Qh)return M;return await new Promise((z)=>setTimeout(z,ey)),zs(A+1)}async function ry(A){let M=Pn(Uc(A),"node_modules",gr),z=Pn(M,"package.json");if(!ho(z))throw Error(`The OpenCode plugin cache at ${M} is missing its package, so OpenCode would load nothing and fail open. Run \`opencode plugin -g -f ${Zn}\` for details.`);let X=t(JSON.parse(Ks(z,"utf-8")),"main");if(typeof X!=="string")throw Error(`The cached OpenCode plugin at ${M} declares no "main" entry.`);let ee=Pn(M,X);if(typeof(await import(Xh(ee).href))[Hc]==="function")return;throw Error(`The cached OpenCode plugin at ${ee} does not export a callable ${Hc}, so OpenCode would load nothing and fail open.`)}function Qs(A,M){try{return JSON.parse(pn(A))}catch(z){if(z instanceof SyntaxError)throw Error(`Failed to parse OpenCode config ${M}: ${z.message}`);throw z}}function yo(A){let M=typeof A==="string"?A:t(A,"package");return typeof M==="string"&&(M===gr||M.startsWith(`${gr}@`))}function ei(A){return["plugin","plugins"].some((M)=>{let z=t(A,M);return Array.isArray(z)&&z.some(yo)})}function oy(A,M){let X=["plugin","plugins"].flatMap((ee)=>{let te=vl(A,ee,ny);if(!te)return[];let se=[],ce=0,ge=te.start+1,ve=A.slice(te.start+1,te.end).matchAll(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|[^"\s{}[\],/]+|[{}[\],]/g);for(let xe of ve){if(xe[0].startsWith("//")||xe[0].startsWith("/*"))continue;let Se=te.start+1+xe.index;if(ce===0)ge=Se;if(xe[0]==="{"||xe[0]==="[")ce++;if(xe[0]==="}"||xe[0]==="]")ce--;if(ce!==0||xe[0]===",")continue;let De=Se+xe[0].length;if(yo(JSON.parse(pn(A.slice(ge,De)))))se.push({start:ge,end:De})}return se}).sort((ee,te)=>ee.start-te.start).reverse().reduce((ee,te)=>{let se=/^(?:\s|\/\/[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)*,/.exec(ee.slice(te.end));if(se?.[0].includes("/")){let ce=te.end+se[0].length-1;return ee.slice(0,te.start)+ee.slice(te.end,ce)+ee.slice(ce+1)}return yl(ee,te)},A);return Qs(X,M),X}function zc(A){Bc(A);let M=Zs(A),z=M.find((te)=>ho(te)),X=[],ee=[];for(let te of M){if(!ho(te))continue;try{let se=Ks(te,"utf-8");if(!ei(Qs(se,te)))continue;rn(te,oy(se,te)),ee.push(te)}catch(se){X.push(se instanceof Error?se.message:String(se))}}if(X.length>0)throw Error(X.join(`
`));return{path:ee[0]??z??Pn(Ws(A),Js[0]),alreadyInstalled:ee.length>0}}function Kt(A){let M=[];for(let z of A.openCodeVersion?.startsWith("2.")?Ys(A.environment):Zs(A.environment))if(sy(z))try{let X=iy(z,"utf-8"),ee=pn(X),te=JSON.parse(ee);if(ei(te)){let se=Xs(A.openCodePluginListOutput);if(se)return{platform:"opencode",status:"disabled",method:"opencode api plugin.list",configPath:z,errors:[...M,se]};return{platform:"opencode",status:"configured",method:"plugin array",configPath:z,errors:M.length>0?M:void 0}}}catch(X){M.push(`Failed to parse ${ay(z)}: ${X instanceof Error?X.message:String(X)}`)}return{platform:"opencode",status:"n/a",errors:M.length>0?M:void 0}}import{join as Kc}from"node:path";var Wc="dist/pi/index.js",Jc=new Set([Wc,"index.js"]),ly=/[*?[\]{}]/;function ni(A){let M=A.env.get("PI_CODING_AGENT_DIR");return Kc(M?G(M,A.home):Kc(A.home,".pi","agent"),"settings.json")}function ti(A){if(typeof A!=="string")return!1;return A==="npm:cc-safety-net"||A.startsWith("npm:cc-safety-net@")}function cy(A){if(!Array.isArray(A)||A.length===0)return!1;if(!A.every((X)=>typeof X==="string"))return!1;let M=(X)=>A.some((ee)=>ee.startsWith(X)&&ee.slice(1).replace(/^\.[/\\]/,"")===Wc);if(M("-"))return!1;if(M("+"))return!0;let z=A.filter((X)=>!/^[-+!]/.test(X));return(z.length===0||z.some((X)=>Jc.has(X)))&&!A.some((X)=>X.startsWith("!")&&(Jc.has(X.slice(1))||ly.test(X)))}function Yc(A){let M=ni(A.environment),z=d(M);if(z.kind==="unreadable")return{platform:"pi",status:"not-inspected"};if(z.kind==="missing")return{platform:"pi",status:"n/a"};let X=t(z.value,"packages");if(!Array.isArray(X))return{platform:"pi",status:"n/a"};let ee=X.find((se)=>ti(typeof se==="string"?se:t(se,"source")));if(ee===void 0)return{platform:"pi",status:"n/a"};let te=t(ee,"extensions");if(te!==void 0&&!cy(te))return{platform:"pi",status:"disabled",method:"package config",configPath:M,errors:["npm:cc-safety-net is installed but its extension is disabled in Pi settings"]};return{platform:"pi",status:"configured",method:"package config",configPath:M}}import{join as dy}from"node:path";var Zc="cc-safety-net",ri="Copilot CLI plugin";function uy(A){return typeof A==="string"?A.split("/"):[]}function Xc(A){let M=dy(A.environment.home,".vscode","agent-plugins","installed.json"),z=d(M);if(z.kind==="unreadable")return{platform:"vscode",status:"not-inspected"};let X=z.kind==="ok"?t(z.value,"installed"):void 0;if(Array.isArray(X)&&X.some((te)=>t(te,"name")===Zc||uy(t(te,"relativePath")).includes(Zc)))return{platform:"vscode",status:"configured",method:"plugin config",configPath:M};let ee=Zr(A);if(A.vscodeVersion&&ee.status==="configured"&&ee.method==="plugin config")return{platform:"vscode",status:"configured",method:ri,configPath:ee.configPath};return{platform:"vscode",status:"n/a"}}var py={amp:ol,"antigravity-cli":il,"claude-code":ul,codex:fl,"copilot-cli":Zr,cursor:Hl,"deepseek-harness":wt,devin:Kl,droid:nc,"gemini-cli":tc,"grok-build":pc,"hermes-agent":Sc,"kimi-code":fo,openclaw:Fc,opencode:Kt,pi:Yc,vscode:Xc};function Jt(A,M,z){let X={...z,cwd:M,environment:A};return _r.map((ee)=>fy(py[ee](X)))}function fy(A){if(A.status==="not-inspected")return{platform:A.platform,detected:!1,configured:!1,inspectionStatus:"not-inspected"};return{platform:A.platform,detected:A.status!=="n/a",configured:A.status==="configured",inspectionStatus:A.status!=="n/a"?"verified":A.errors&&A.errors.length>0?"failed":"not-applicable",method:A.method,configPath:A.configPath,configPaths:A.configPaths,errors:A.errors}}import{join as my}from"node:path";var gy=Object.freeze([{command:"git reset --hard",description:"git reset --hard",expectBlocked:!0},{command:"rm -rf /",description:"rm -rf /",expectBlocked:!0},{command:"rm -rf ./node_modules",description:"rm in cwd (safe)",expectBlocked:!1}]),hy=Object.freeze({state:"ready",diagnostics:Object.freeze([]),ruleMetadata:Object.freeze({}),policy:Object.freeze({rules:Object.freeze([]),transparentWrappers:Object.freeze([]),heredocDataWrappers:Object.freeze([]),commandTools:Object.freeze([]),safety:Object.freeze({level:"standard"}),worktreeMode:!1,destructiveCommandProtectionEnabled:!0,destructiveCommandRuleOverrides:Object.freeze({}),destructiveCommandAllowPaths:Object.freeze([]),secretProtection:Object.freeze({enabled:!0,disabledRules:Object.freeze([]),denyPaths:Object.freeze([]),allowPaths:Object.freeze([])})})}),yy={strict:!1,paranoidRm:!1,paranoidInterpreters:!1,worktreeMode:!1,effectiveLevel:"standard",capabilities:{fail_closed:{enabled:!1,source:"preset",sources:[]},paranoid_rm:{enabled:!1,source:"preset",sources:[]},paranoid_interpreters:{enabled:!1,source:"preset",sources:[]}}};function Qc(A){let M=my(A.tmpdir,"cc-safety-net-self-test"),z=gy.map((X)=>{let ee=B(A,u("self-test",{command:X.command},{kind:"command",shell:"auto"},{configCwd:M,executionCwd:M},X.command),{guard:{dependencies:{loadPolicySnapshot:()=>hy,getModes:()=>yy,findPolicyMutation:()=>null}},audit:{agent:"self-test",getSessionId:()=>{return}}}),te=X.expectBlocked?"blocked":"allowed",se=ee.decision.kind==="deny"?"blocked":"allowed";return{command:X.command,description:X.description,expected:te,actual:se,passed:te===se,reason:ee.decision.kind==="deny"?ee.decision.reason:void 0,ruleId:ee.decision.kind==="deny"?ee.decision.ruleId:void 0}});return{passed:z.filter((X)=>X.passed).length,failed:z.filter((X)=>!X.passed).length,total:z.length,results:z}}function oi(A){let M=dn({label:"doctor",booleans:{json:["--json"],skipUpdateCheck:["--skip-update-check"]}},A);if(En(M.errors))return null;return{json:M.flags.json,skipUpdateCheck:M.flags.skipUpdateCheck}}async function ed(A,M={}){let z=await or(!M.json,()=>{let X=by(A,M);return{ready:X,finish:()=>X}},()=>rr(),{loadingMessage:"Checking system status…"});if(M.json)console.log(JSON.stringify(z,null,2));else wy(z);return z.engineSelfTest.failed>0||z.findings.some((X)=>X.severity==="error")?1:0}async function by(A,M){let z=M.cwd??process.cwd(),X=await jr((Le)=>Kt({environment:A,cwd:z,openCodeVersion:Le}).status!=="n/a",void 0,z),ee=Jt(A,z,{ampPluginListOutput:X.ampPluginListOutput,codexPluginListOutput:X.codexPluginListOutput,copilotCliVersion:X.versions["copilot-cli"],vscodeVersion:X.versions.vscode,openCodeVersion:X.versions.opencode,openCodePluginListOutput:X.openCodePluginListOutput}),te=ha(A,z),se=ya(A),ce=S(A,{cwd:z}),ge=ce.policy,ve=k(ge,A.env),xe=Z(ge,ve.capabilities),Se=Or(A,7),De=Qa(A,z),Oe=[Lt(z),jt(A)].filter((Le)=>vy(Le)),Ie=M.skipUpdateCheck?{currentVersion:an(),latestVersion:null,updateAvailable:!1}:await Ln(),Ne={hooks:ee,engineSelfTest:Qc(A),userConfig:te.userConfig,projectConfig:te.projectConfig,configState:Qe(ce),effectiveRules:te.effectiveRules,environment:se,effectiveSafety:{selectedPreset:ge.safety.level,level:ve.effectiveLevel,capabilities:ve.capabilities,ruleOverrides:ge.destructiveCommandRuleOverrides,weakenedRuleOverrides:Object.entries(xe).filter(([,Le])=>Le.source==="rule_override"&&Le.override==="off"&&Le.inheritedEnabled&&Le.changesInherited).map(([Le])=>Le),ruleCounts:{stored:Object.keys(ge.destructiveCommandRuleOverrides).length,effective:Object.values(xe).filter((Le)=>Le.changesInherited).length},...ce.policyScopes?{policyScopes:ce.policyScopes}:{}},...De.length>0?{v2Leftovers:De}:{},...Oe.length>0?{legacyConfigs:Oe}:{},posture:Ta(A,te.userConfig.path),activity:Se,update:Ie,system:X};return{...Ne,findings:ba(Ne)}}function wy(A){console.log(),console.log(ka(A.hooks)),console.log(),console.log(Ca(A.engineSelfTest)),console.log(),console.log(xa(A)),console.log(),console.log(Sa(A.environment)),console.log(),console.log(Pa(A)),console.log(),console.log(Ra(A.findings)),console.log(),console.log(Ea(A.activity)),console.log(),console.log(_a(A.system)),console.log(),console.log(Aa(A.update)),console.log(Ia(A))}import{existsSync as ky}from"node:fs";var Cy=/^[A-Za-z0-9_@%+=:,./-]+$/,si="Usage: cc-safety-net explain [--json] [--cwd <path>] [--shell <auto|posix|powershell>] <command>",xy=["auto","posix","powershell"];function ii(A){let M=dn({label:"explain",booleans:{json:["--json"]},values:{cwd:["--cwd"],shell:["--shell"]},positionals:"tail"},A);if(En(M.errors))return console.error(si),console.error("Pass -- before a command that starts with dashes."),null;if(M.values.cwd!==void 0&&!ky(M.values.cwd))return console.error(`Error: --cwd path does not exist: ${M.values.cwd}`),null;let z=xy.find((ee)=>ee===M.values.shell);if(M.values.shell!==void 0&&!z)return console.error(`Error: --shell must be auto, posix, or powershell, got: ${M.values.shell}`),console.error(si),null;let X=M.positionals.length===1?M.positionals[0]:M.positionals.map((ee)=>Cy.test(ee)?ee:`'${ee.replaceAll("'",z==="powershell"?"''":"'\\''")}'`).join(" ");if(!X)return console.error("Error: No command provided"),console.error(si),null;return{json:M.flags.json,cwd:M.values.cwd,shell:z,command:X}}function nd(A){if(A)return{dh:"=",dv:"|",dtl:"+",dtr:"+",dbl:"+",dbr:"+",h:"-",v:"|",tl:"+",tr:"+",bl:"+",br:"+",sh:"="};return{dh:"═",dv:"║",dtl:"╔",dtr:"╗",dbl:"╚",dbr:"╝",h:"─",v:"│",tl:"┌",tr:"┐",bl:"└",br:"┘",sh:"━"}}function td(A,M){let X=M-18;return[`${A.dtl}${A.dh.repeat(M)}${A.dtr}`,`${A.dv}  Command Analysis${" ".repeat(X)}${A.dv}`,`${A.dbl}${A.dh.repeat(M)}${A.dbr}`]}function ai(A){return JSON.stringify(A)}function rd(A,M=0){return`[${A.map((X,ee)=>wa(X,ee,M)).join(",")}]`}function hr(A,M,z=70){let X=A.split(" "),ee=[],te="";for(let se of X)if(te&&te.length+se.length+1>z)ee.push(te),te=se;else te=te?`${te} ${se}`:se;if(te)ee.push(te);return ee.map((se,ce)=>ce===0?se:`${M}${se}`)}function od(A,M,z){let X=[];switch(A.type){case"parse":return null;case"env-strip":return X.push(""),X.push(`STEP ${M} ${z.h} Strip environment variables`),X.push(`  Removed: ${A.envVars.map((ee)=>`${ee}=<redacted>`).join(", ")}`),X.push(`  Tokens:  ${ai(A.output)}`),{lines:X,incrementStep:!0};case"leading-tokens-stripped":return X.push(""),X.push(`STEP ${M} ${z.h} Strip wrappers`),X.push(`  Removed: ${A.removed.join(", ")}`),X.push(`  Tokens:  ${ai(A.output)}`),{lines:X,incrementStep:!0};case"shell-wrapper":return X.push(""),X.push(`STEP ${M} ${z.h} Detect shell wrapper`),X.push(`  Wrapper: ${A.wrapper} -c`),X.push(`  Inner:   ${A.innerCommand}`),{lines:X,incrementStep:!0};case"interpreter":{if(X.push(""),X.push(`STEP ${M} ${z.h} Detect interpreter`),X.push(`  Interpreter: ${A.interpreter}`),X.push(`  Code:        ${A.codeArg}`),A.paranoidBlocked)X.push("  Result:      ✗ BLOCKED (paranoid mode)");return{lines:X,incrementStep:!0}}case"busybox":return X.push(""),X.push(`STEP ${M} ${z.h} Busybox wrapper`),X.push(`  Subcommand: ${A.subcommand}`),{lines:X,incrementStep:!0};case"transparent-wrapper":return X.push(""),X.push(`STEP ${M} ${z.h} Transparent wrapper`),X.push(`  Wrapper: ${A.wrapper}`),X.push(`  Tokens:  ${ai(A.output)}`),{lines:X,incrementStep:!0};case"recurse":return{lines:[],incrementStep:!1};case"script-file":return X.push(""),X.push(`STEP ${M} ${z.h} Read script file`),X.push(`  Path: ${A.path}`),X.push(`  Size: ${A.bytes} bytes`),{lines:X,incrementStep:!0};case"rule-check":{if(X.push(""),X.push(`STEP ${M} ${z.h} Match rules`),X.push(`  Rule:   ${A.rule}()`),A.matched)X.push("  Result: MATCHED");else X.push("  Result: No match");return{lines:X,incrementStep:!0}}case"worktree-relaxation":return X.push(""),X.push(`STEP ${M} ${z.h} Worktree relaxation`),X.push(`  Mode:   ${n.worktree.name}`),X.push(`  Git cwd: ${A.gitCwd}`),X.push("  Result: Allowed local discard in linked worktree"),{lines:X,incrementStep:!0};case"temp-root-relaxation":return X.push(""),X.push(`STEP ${M} ${z.h} Temp-root relaxation`),X.push(`  Git cwd: ${A.gitCwd}`),X.push("  Result: Allowed git discard in a temp-root repository"),{lines:X,incrementStep:!0};case"tmpdir-check":return null;case"fallback-scan":{if(A.embeddedCommandFound)return X.push(""),X.push(`STEP ${M} ${z.h} Fallback scan`),X.push(`  Found: ${A.embeddedCommandFound}`),{lines:X,incrementStep:!0};return null}case"custom-rules-check":{if(A.rulesChecked){if(X.push(""),X.push(`STEP ${M} ${z.h} Custom rules`),A.matched)X.push("  Result: MATCHED");else X.push("  Result: No match");return{lines:X,incrementStep:!0}}return null}case"cwd-change":return null;case"dangerous-text":{if(A.matched)return X.push(""),X.push(`STEP ${M} ${z.h} Dangerous text check`),X.push(`  Token:  ${A.token}`),X.push("  Result: MATCHED"),{lines:X,incrementStep:!0};return null}case"strict-unparseable":return X.push(""),X.push(`STEP ${M} ${z.h} Strict mode check`),X.push(`  Command: ${A.rawCommand}`),X.push("  Result:  ✗ UNPARSEABLE"),{lines:X,incrementStep:!0};case"segment-skipped":return null;case"error":return X.push(""),X.push(`ERROR: ${A.message}`),{lines:X,incrementStep:!1};default:return A}}function li(A,M){let z=nd(M?.asciiOnly??!1),X=58,ee=[],te=1;ee.push(...td(z,58)),ee.push("");let se=A.trace.steps.find((Ie)=>Ie.type==="error");if(se&&se.type==="error"){ee.push("ERROR"),ee.push(`  ${se.message}`),ee.push(""),ee.push("RESULT"),ee.push(`  Status: ${A.result==="blocked"?Fe.red("BLOCKED"):Fe.green("ALLOWED")}`),ee.push(""),ee.push("CONFIG");let Ie=A.configSource??"none";return ee.push(`  Path: ${Ie}`),ee.join(`
`)}let ce=A.trace.steps.find((Ie)=>Ie.type==="parse");if(ce&&ce.type==="parse"){ee.push("INPUT"),ee.push(`  ${ce.input}`),ee.push(""),ee.push(`STEP ${te} ${z.h} Split shell commands`),te++;for(let Ie=0;Ie<ce.segments.length;Ie++){let Ne=ce.segments[Ie];if(Ne){let Le=Math.random();ee.push(`  Segment ${Ie+1}: ${rd(Ne,Le)}`)}}}let ge=A.trace.segments,ve=ge.length>1;for(let Ie of ge){if(ve){ee.push("");let Me="";if(ce&&ce.type==="parse"){let Go=ce.segments[Ie.index];if(Go)Me=Go.join(" ")}let nn=54,on=Me,Ge=` Segment ${Ie.index+1}: `,tn=" ";if(Me){if(Ge.length+Me.length+tn.length>nn){let ef=nn-Ge.length-tn.length;on=`${Me.substring(0,ef-1)}…`}}let xn=Me?`${Ge}${on}${tn}`:` Segment ${Ie.index+1} `,$t=Me?`${Ge}${Fe.cyan(on)}${tn}`:xn,Bi=58-xn.length,Gi=Math.floor(Bi/2),Qp=Bi-Gi;ee.push(`${z.sh.repeat(Gi)}${$t}${z.sh.repeat(Qp)}`)}if(Ie.steps.find((Me)=>Me.type==="segment-skipped")){ee.push(""),ee.push("  (skipped — prior segment blocked)");continue}let Le=!1,Ze=!1;for(let Me of Ie.steps){let nn=od(Me,te,z);if(nn){if(Ze=!0,Me.type==="recurse"){ee.push("");let on=" RECURSING ",Ge=58-on.length-4;ee.push(`  ${z.tl}${z.h}${on}${z.h.repeat(Ge)}`),ee.push(`  ${z.v}`),Le=!0;continue}for(let on of nn.lines)if(Le)ee.push(`  ${z.v} ${on}`);else ee.push(on);if(nn.incrementStep)te++}}if(Le)ee.push(`  ${z.v}`),ee.push(`  ${z.bl}${z.h.repeat(56)}`);if(!Ze)ee.push(""),ee.push(`  ${Fe.green("✓")} Allowed (no matching rules)`)}if(ee.push(""),ee.push("RESULT"),A.result==="blocked"){if(ee.push(`  Status: ${Fe.red("BLOCKED")}`),A.customRule){if(ee.push(`  Rule: ${A.customRule.id}`),A.customRule.rulebook)ee.push(`  Rulebook: ${A.customRule.rulebook.name} ${A.customRule.rulebook.version}`);if(A.customRule.source)ee.push(`  Source: ${A.customRule.source}`);if(A.customRule.override)ee.push(`  Override: reason ${A.customRule.override.reason}`)}if(A.reason){let Ie=hr(A.reason,"          ");ee.push(`  Reason: ${Ie[0]}`);for(let Ne=1;Ne<Ie.length;Ne++)ee.push(Ie[Ne]??"")}}else ee.push(`  Status: ${Fe.green("ALLOWED")}`);ee.push(""),ee.push("CONFIG");let xe=A.configSource??"none",Se=A.configValid?"":" (invalid)";ee.push(`  Path: ${xe}${Se}`);let De=A.safetyPresetScope;ee.push(`  Safety preset: ${A.selectedPreset??"standard"}${De?` (${Dr(De)})`:""}`),ee.push(`  Effective capabilities: ${A.effectiveLevel}`);let Oe=Object.entries(A.destructiveCommandRuleOverrides??{});if(ee.push(`  Rule customizations: ${Oe.length}`),A.ruleActivation)ee.push(`  Rule activation: ${A.ruleActivation.id} — ${A.ruleActivation.enabled?"on":"off"} via ${A.ruleActivation.source}`);return ee.join(`
`)}function ci(A){return JSON.stringify(A,null,2)}import{resolve as Ey}from"node:path";var sd=512,id={maxTextLength:2048,maxListLength:128,maxObjectProperties:128,maxDepth:16},Sy=["AKIA","ASIA","ghp_","gho_","ghu_","ghs_","ghr_","github_pat_","glpat-","xox","npm_","pypi-","rk_","sk-","sk_","gsk_","xai-","pplx-","bastn_","tgp_v1_","flp_","wfr_","fw_","fwp_","tp-","psk-"];function pi(A){let M=0,z={allocateSegment(){return M++},getNextSegmentIndex(){return M},branch(){let X=A.fork(),ee=pi(X);return{trace:ee,adopt(){A.replaceSegmentEvents(X.finish().events),M=ee.getNextSegmentIndex()}}},recordGlobal(X){A.record({scope:"global",step:X})},recordSegment(X,ee=z.currentSegmentIndex){if(ee===void 0)return;A.record({scope:"segment",segmentIndex:ee,step:X})}};return z}function fi(A=new Set){let M=[];return{record(z){if(M.length>=sd)return;vo(z.step,A,id),M.push({...z,step:di(z.step,id,A)})},fork(){return fi(A)},replaceSegmentEvents(z){M.splice(0,M.length,...[...M.filter((X)=>X.scope==="global"),...z].slice(0,sd))},finish(){return{events:M}}}}function vo(A,M,z,X=0,ee=new WeakSet){if(typeof A==="string"){let ce=A.slice(0,z.maxTextLength);if(!ut(ce))return;for(let ge of Et(ce))for(let ve of ge.match(/[^\s"'()$]+/g)??[])M.add(ad(ve));return}if(!A||typeof A!=="object"||X>=z.maxDepth||ee.has(A))return;if(ee.add(A),Array.isArray(A)){let ce=Math.min(A.length,z.maxListLength);for(let ge=0;ge<ce;ge++)vo(A[ge],M,z,X+1,ee);return}let te=0,se=new Set;for(let ce in A){if(!Object.hasOwn(A,ce))continue;if(te>=z.maxObjectProperties)break;te++,vo(ce,M,z);let ge=ui(ce,z,M);if(se.has(ge))continue;se.add(ge),vo(A[ce],M,z,X+1,ee)}}function di(A,M,z,X=0,ee=new WeakSet){if(typeof A==="string")return ui(A,M,z);if(!A||typeof A!=="object")return A;if(X>=M.maxDepth)return;if(ee.has(A))return;if(ee.add(A),Array.isArray(A)){let ce=[],ge=Math.min(A.length,M.maxListLength);for(let ve=0;ve<ge;ve++)ce.push(di(A[ve],M,z,X+1,ee));return ce}let te={},se=0;for(let ce in A){if(!Object.hasOwn(A,ce))continue;if(se>=M.maxObjectProperties)break;se++;let ge=ui(ce,M,z);if(Object.hasOwn(te,ge))continue;Object.defineProperty(te,ge,{value:di(A[ce],M,z,X+1,ee),enumerable:!0,configurable:!0,writable:!0})}return te}function ui(A,M,z){let X=A.slice(0,M.maxTextLength),ee=ut(X)?lt(X):X,te=z.size>0?Ry(ee,z):ee;return(Py(te)?He(te):te).slice(0,M.maxTextLength)}function Py(A){return A.includes("PRIVATE KEY")||A.includes("://")||A.includes("eyJ")||A.includes(":")&&/(?:authorization|cookie|x-api-key|api-key|(?:^|\s)(?:-u|--user)(?:\s|=))/i.test(A)||A.length>=14&&Sy.some((M)=>A.includes(M))||A.length>=49&&/\b[a-f0-9]{32}\.[A-Za-z0-9]{16}\b/.test(A)}function Ry(A,M){return A.replace(/[^\s"'()$]+/g,(z)=>M.has(ad(z))?"<redacted>":z)}function ad(A){let M=2166136261,z=2166136261;for(let X=0;X<A.length;X++)M=Math.imul(M^A.charCodeAt(X),16777619),z=Math.imul(z^A.charCodeAt(A.length-X-1),16777619);return`${M>>>0}:${z>>>0}:${A.length}`}function yr(A,M={},z){let X=Ey(M.cwd??process.cwd()),ee=M.policySnapshot??S(z,{cwd:X,userConfigDir:M.userConfigDir}),te=k(ee.policy,z.env),se=Ae({policySnapshot:ee,effectiveCapabilities:te.capabilities,worktreeMode:te.worktreeMode}),ce={effectiveLevel:se.effectiveLevel,selectedPreset:ee.policy.safety.level,...ee.policyScopes?{safetyPresetScope:ee.policyScopes.levelScope}:{},effectiveCapabilities:se.effectiveCapabilities,destructiveCommandRuleOverrides:ee.policy.destructiveCommandRuleOverrides},{configSource:ge,configValid:ve}=_y(z,{cwd:X,userConfigDir:M.userConfigDir});if(!A||!A.trim())return{trace:{steps:[{type:"error",message:"No command provided"}],segments:[]},result:"allowed",configSource:ge,configValid:ve,...ce};let xe=M.shell??"auto",Se=E(A,xe);if(Se.status==="limited")throw new w;let De=xe==="auto"&&Se.dialect==="powershell"?E(A,"posix"):Se,Oe=Dt(De),Ie=fi(),Ne=pi(Ie);Ne.recordGlobal({type:"parse",input:A,segments:Oe.map(($t)=>[...$t])});let Le=u("Bash",{command:A},{kind:"command",shell:xe},{configCwd:X,executionCwd:X},A),Ze=H(Le,{environment:z,trace:Ne,dependencies:{loadPolicySnapshot:()=>ee}}),Me=Ze.decision.kind==="deny"?Ze.decision:null;if(Me&&(Ze.stage==="policy-protection"||Ze.stage==="secret-protection"))return{trace:{steps:[],segments:[{index:0,steps:[{type:"rule-check",rule:Ay(Me),matched:!0,reason:Me.reason}]}]},result:"blocked",reason:I(Me.reason),segment:I(ld(Me,A)),ruleId:I(Me.ruleId),configSource:ge,configValid:ve,...ce};let nn=Ne.getNextSegmentIndex();if(Me&&nn>0&&nn<Oe.length)Ne.recordSegment({type:"segment-skipped",index:nn,reason:"prior-segment-blocked"},nn);let on=Ie.finish(),Ge=Me?.ruleId??Iy(Le,ee,te,z),tn=Y.find(($t)=>$t.id===Ge&&$t.activationCapability),xn=tn?se.policy.effectiveDestructiveCommandRules[tn.id]:void 0;return{trace:$y(on),result:Me?"blocked":"allowed",reason:Me?I(Me.reason):void 0,segment:Me?I(ld(Me,A)):void 0,ruleId:Me?I(Me.ruleId):void 0,customRule:Ty(Oy(Me?.ruleId,ee)),configSource:ge,configValid:ve,...ce,...tn&&xn?{ruleActivation:{id:tn.id,...xn}}:{}}}function ld(A,M){return A.evidence?.segment??M}function Ay(A){if(A.reason===rt)return"policy-protection:findPolicyConfigMutationTargetInSemanticFacts";if(A.reason===nt)return"policy-apply-protection:findPolicyApplyInvocationInSemanticFacts";if(A.reason===y)return"git-metadata-protection:findGitMetadataMutationTargetInSemanticFacts";return"secret-protection:findSensitiveTargetInSemanticFacts"}function _y(A,M){let z=O(M.cwd),X=q(A,M),ee=re(A,{cwd:M.cwd,userConfigDir:M.userConfigDir});try{if(r(ee.projectConfigTarget)!==null){if(Nn(ee.projectConfigTarget).errors.length===0)return{configSource:z,configValid:!0};return{configSource:z,configValid:!1}}}catch(te){if(te instanceof o)return{configSource:z,configValid:!1};throw te}try{if(r(ee.userConfigTarget)!==null){let te=Nn(ee.userConfigTarget);return{configSource:X,configValid:te.errors.length===0}}return{configSource:null,configValid:!0}}catch(te){if(te instanceof o)return{configSource:X,configValid:!1};throw te}}function Iy(A,M,z,X){let ee=M.policy,te=ye({...ee,destructiveCommandProtectionEnabled:!0,destructiveCommandRuleOverrides:{...ee.destructiveCommandRuleOverrides,...Object.fromEntries(Y.flatMap((ce)=>ce.activationCapability?[[ce.id,"on"]]:[]))}},M.state==="degraded"?{diagnostics:M.diagnostics,reason:M.reason}:void 0),se=H(A,{environment:X,dependencies:{loadPolicySnapshot:()=>te,getModes:()=>({...z,strict:!0,paranoidRm:!0,paranoidInterpreters:!0,capabilities:{fail_closed:{...z.capabilities.fail_closed,enabled:!0},paranoid_rm:{...z.capabilities.paranoid_rm,enabled:!0},paranoid_interpreters:{...z.capabilities.paranoid_interpreters,enabled:!0}}}),findSensitiveTarget:()=>null}});return se.decision.kind==="deny"?se.decision.ruleId:void 0}function Ty(A){if(!A)return;return{id:I(A.id),...A.rulebook?{rulebook:{name:I(A.rulebook.name),version:I(A.rulebook.version)}}:{},...A.source?{source:I(A.source)}:{},...A.override?{override:{type:"reason",reason:I(A.override.reason)}}:{}}}function $y(A){let M=A.events.flatMap((X)=>X.scope==="global"?[X.step]:[]),z=new Map;for(let X of A.events){if(X.scope!=="segment")continue;let ee=z.get(X.segmentIndex)??{index:X.segmentIndex,steps:[]};ee.steps.push(X.step),z.set(X.segmentIndex,ee)}return{steps:M,segments:[...z.values()]}}function Oy(A,M){let z=A?.replace(/^custom\./,"");if(!z||!M.policy.rules.some((X)=>X.name===z))return;return M.ruleMetadata[z]??Object.freeze({id:z})}function cd(A){return new Promise((M)=>{process.stdout.write(`${A}
`,()=>M())})}async function dd(A,M){let z=ii(M);if(!z)return 1;try{let X=yr(z.command,{cwd:z.cwd,shell:z.shell},A),ee=!!process.env.NO_COLOR||!process.stdout.isTTY;return await cd(z.json?ci(X):li(X,{asciiOnly:ee})),0}catch(X){let ee=Dy(X instanceof g?X.cause:X);if(ee===void 0)throw X;if(z.json)return await cd(JSON.stringify({error:ee})),1;return console.error(ee),1}}function Dy(A){if(A instanceof w)return A.message;if(A instanceof U)return A.message;if(A instanceof h)return A.message;if(A instanceof s&&c[A.kind].errorCode==="path-canonicalization-limit")return"Path canonicalization work limit exceeded.";return}var ud="2.11.0",Cn="  ",Xn="cc-safety-net";function pd(A){return A.argument?`${A.flags} ${A.argument}`:A.flags}function Ny(A){return Math.max(...A.map((M)=>pd(M).length))}function Ly(A){return Math.max(...A.map((M)=>M.usage.length))}function jy(A){return Math.max(...A.map((M)=>`${Xn} ${M.usage}`.length))}function Fy(A,M){let z=`${Xn} ${A.usage}`;return`${Cn}${z.padEnd(M+2)}${A.description}`}function kn(A,M){return`${Cn}${A.padEnd(Math.max(40,A.length+2))}${M}`}function Wt(A,M=console.log){let z=[];if(z.push(`${Xn} ${A.name}`),z.push(""),z.push(`${Cn}${A.description}`),z.push(""),z.push("USAGE:"),z.push(`${Cn}${Xn} ${A.usage}`),z.push(""),A.subcommands&&A.subcommands.length>0){z.push("SUBCOMMANDS:");let X=Ly(A.subcommands);for(let ee of A.subcommands)z.push(`${Cn}${ee.usage.padEnd(X+2)}${ee.description}`);z.push("")}if(A.options.length>0){z.push("OPTIONS:");let X=Ny(A.options);for(let ee of A.options){let te=pd(ee),se=ee.default?`${ee.description} (default: ${ee.default})`:ee.description;z.push(`${Cn}${te.padEnd(X+2)}${se}`)}z.push("")}if(A.examples&&A.examples.length>0){z.push("EXAMPLES:");for(let X of A.examples)z.push(`${Cn}${X}`)}M(z.join(`
`))}function mi(){let A=jy(Tr),M=[];M.push(`${Xn} v${ud}`),M.push(""),M.push("Blocks destructive commands and secret access."),M.push(""),M.push("COMMANDS:");for(let z of Tr)M.push(Fy(z,A));M.push(""),M.push("GLOBAL OPTIONS:"),M.push(`${Cn}-h, --help       Show help (use with command for command-specific help)`),M.push(`${Cn}-V, --version    Show version`),M.push(""),M.push("HELP:"),M.push(`${Cn}${Xn} help <command>     Show help for a specific command`),M.push(`${Cn}${Xn} <command> --help   Show help for a specific command`),M.push(""),M.push("ENVIRONMENT VARIABLES:"),M.push(kn(`${n.level.name}=standard|strict|paranoid`,"Set session safety level")),M.push(kn(`${n.worktree.name}=1`,"Allow local git discards in linked worktrees")),M.push(kn(`${n.debug.name}=1`,"Print diagnostic messages to stderr")),M.push(kn(`${n.auditScope.name}=all|blocked`,"Record all command decisions, or denials only")),M.push(kn(`${n.projectTightenOnly.name}=1`,"Ignore project policy settings that weaken the user policy")),M.push(kn(`${n.blockOnHookFailure.name}=1`,"Block a tool call when CC Safety Net fails before reaching a verdict")),M.push(kn("CC_SAFETY_NET_HOME","Override rule config home directory")),M.push(""),M.push("LEGACY ENVIRONMENT VARIABLES (STILL SUPPORTED):"),M.push(kn(`${n.strict.name}=1`,"Force safety.overrides.fail_closed on")),M.push(kn(`${n.paranoid.name}=1`,"Force paranoid_rm and paranoid_interpreters on")),M.push(kn(`${n.paranoidRm.name}=1`,"Force safety.overrides.paranoid_rm on")),M.push(kn(`${n.paranoidInterpreters.name}=1`,"Force safety.overrides.paranoid_interpreters on")),M.push(""),M.push("Documentation:        https://ccsafetynet.com/docs"),console.log(M.join(`
`))}function fd(){console.log(ud)}function vr(A,M=console.log){let z=$r(A);if(!z)return!1;if(z.name.toLowerCase()!==A.toLowerCase())return!1;return Wt(z,M),!0}import{existsSync as Po,readFileSync as hu}from"node:fs";import{join as So}from"node:path";import*as Hn from"node:readline";function Hy(A){return A==="install"?"Install":"Uninstall"}function My(A){return A==="install"?"Installing":"Uninstalling"}function Uy(A){return A==="install"?"into":"from"}function hd(A){return A?.available===!0}function By(A,M){let z=new Set(M);return A.filter((X)=>z.has(X.target)).map((X)=>X.target)}function md(A,M,z){if(A.every((X)=>!X.available))return M;return Array.from({length:A.length},(X,ee)=>ee+1).map((X)=>(M+X*z+A.length)%A.length).find((X)=>hd(A[X]))}function Gy(A,M,z){if(z.ctrl&&z.name==="c")return"interrupt";if(z.name==="escape"||M==="q")return"abort";if(A==="install"&&(M==="u"||M==="U"))return"update";if(z.name==="up"||M==="k")return"up";if(z.name==="down"||M==="j")return"down";if(z.name==="space"||M===" ")return"toggle";if(z.name==="return"||z.name==="enter")return"confirm";return null}function qy(A){return{cursor:A.findIndex((M)=>M.available),selected:[]}}function Vy(A,M,z){if(z==="confirm"||z==="update"||z==="abort"||z==="interrupt")return{state:A,done:z};if(z==="up")return{state:{...A,cursor:md(M,A.cursor,-1)}};if(z==="down")return{state:{...A,cursor:md(M,A.cursor,1)}};let X=M[A.cursor];if(!hd(X))return{state:A};let ee=A.selected.includes(X.target)?A.selected.filter((te)=>te!==X.target):By(M,[...A.selected,X.target]);return{state:{...A,selected:ee}}}var yd="◉",vd="◯",bd=">",wd=" ";function zy(A,M,z){return["",`${Hy(A)} CC Safety Net ${Uy(A)}:`,"",...M.map((X,ee)=>{let te=z.selected.includes(X.target),se=ee===z.cursor,ce=te?yd:vd,ge=se?bd:wd,ve=X.available?"":` (${X.unavailableReason??"not installed"})`,xe=`${ce} ${X.label}${ve}`,Se=!X.available?Fe.dim(xe):te?Fe.green(xe):se?Fe.bold(xe):xe;return`${ge} ${Se}`}),"",A==="install"?"Space: select  Enter: confirm  u: update installed  Up/Down: move  q/Esc: cancel":M.some((X)=>X.available)?"Space: select  Enter: confirm  Up/Down: move  q/Esc: cancel":`No selectable integrations found for ${A}. q/Esc: close`].join(`
`)}var gd=["global-hook","plugin"];function Ky(A,M,z={}){let X=z.color!==!1?Fe.bold:(te)=>te;return["","Install the Kimi Code integration as:","",...[`Global hook — ${M?"already installed; selecting it reports the current state":"write the hook into ~/.kimi-code/config.toml now"}`,"Native Kimi plugin — print the steps to run inside Kimi Code"].map((te,se)=>{let ce=se===A,ge=`${ce?yd:vd} ${te}`;return`${ce?bd:wd} ${ce?X(ge):ge}`}),"","Enter: confirm  Up/Down: move  q/Esc: cancel"].join(`
`)}function kd(A){let{input:M,output:z}=A;Hn.emitKeypressEvents(M);let X=M.isRaw===!0;M.setRawMode(!0),M.resume();let ee=0,te=()=>{if(ee===0)return;Hn.moveCursor(z,0,-ee),Hn.cursorTo(z,0),Hn.clearScreenDown(z)},se=()=>{te();let ce=A.render();z.write(`${ce}
`),ee=ce.split(`
`).length};return new Promise((ce)=>{let ge=(xe)=>{M.off("keypress",ve),M.setRawMode(X),M.pause(),te(),ce(xe)};function ve(xe,Se){A.onKey(xe,Se,{finish:ge,draw:se})}M.on("keypress",ve),se()})}function Cd(A={}){let M=0;return kd({input:A.input??process.stdin,output:A.output??process.stdout,render:()=>Ky(M,A.globalHookInstalled===!0),onKey:(z,X,ee)=>{if(X.ctrl&&X.name==="c"){ee.finish(null),(A.onInterrupt??(()=>process.kill(process.pid,"SIGINT")))();return}if(X.name==="escape"||z==="q")return ee.finish(null);if(X.name==="return"||X.name==="enter")return ee.finish(gd[M]);if(X.name==="up"||X.name==="down"||z==="k"||z==="j")M=(M+1)%gd.length,ee.draw()}})}function gi(A=process.stdin,M=process.stdout){return Boolean(A.isTTY&&M.isTTY&&typeof A.setRawMode==="function")}function xd(A,M,z={}){let X=z.output??process.stdout,ee=qy(M);return kd({input:z.input??process.stdin,output:X,render:()=>zy(A,M,ee),onKey:(te,se,ce)=>{let ge=Gy(A,te,se);if(!ge)return;let ve=Vy(ee,M,ge);if(ee=ve.state,ve.done==="interrupt"){ce.finish(null),(z.onInterrupt??(()=>process.kill(process.pid,"SIGINT")))();return}if(ve.done==="abort")return ce.finish(null);if(ve.done==="update")return ce.finish("update");if(ve.done==="confirm"){if(ee.selected.length===0){X.write("\x07"),ce.draw();return}ce.finish([...ee.selected]),X.write(`${My(A)} selected integrations...
`);return}ce.draw()}})}import{existsSync as Sd,lstatSync as Wy,mkdirSync as Yy,mkdtempSync as Zy,readdirSync as Xy,readFileSync as Zt,rmSync as wo}from"node:fs";import{basename as Qy,dirname as ev,join as yn}from"node:path";import{fileURLToPath as nv}from"node:url";var hi="// cc-safety-net managed Amp plugin. Do not edit. Reinstall with: npx -y cc-safety-net install --amp",Qn="cc-safety-net",gt="cc-safety-net/index.ts";import{spawn as Jy}from"node:child_process";var yi=(A,M)=>{let z=Vn([...A],process.env);return new Promise((X)=>{let ee=Jy(z.cmd,z.args,{cwd:M,stdio:["ignore","pipe","pipe"],windowsVerbatimArguments:z.windowsVerbatimArguments}),te=ps(ee),se=!1,ce=setTimeout(()=>{se=!0,ee.kill()},120000);ee.on("error",(ge)=>{clearTimeout(ce),X({status:null,errorCode:ge.code,stdout:te.stdout,stderr:[ge.message,te.stderr].filter(Boolean).join(`
`)})}),ee.on("close",(ge)=>{clearTimeout(ce),X({status:se?null:ge,errorCode:se?"ETIMEDOUT":void 0,stdout:te.stdout,stderr:te.stderr})})})};var Yt="cc-safety-net.ts",vi=yn("amp",gt);function tv(A){return yn(A.home,".config","amp","plugins","cc-safety-net.ts")}function rv(){let A=ev(nv(import.meta.url)),M=yn(A,vi),z=yn(A,"..",vi),X=yn(A,"..","..","..","dist",vi);return[M,z,X]}function ov(A=rv()){let M=A.find((z)=>Sd(z)&&Wy(z).isFile());if(!M)throw Error("Packaged Amp plugin artifact not found. Reinstall cc-safety-net and try again.");return M}function Pd(A){try{return JSON.parse(A)}catch{return}}function ko(A){return A.subarray(0,Buffer.byteLength(hi)).toString("utf-8")===hi}async function br(A,M,z){let X=await A(M,z);if(X.status===0)return X;throw Error([`Failed to run ${M.join(" ")}${X.status===null?"":` (exit ${X.status})`}.`,[X.stdout,X.stderr].filter(Boolean).join(`
`).trim()].filter(Boolean).join(`
`))}async function Rd(A){let M=await A(["amp","plugins","repositories","--json"]);if(M.status===null)throw Error(`${M.errorCode==="ENOENT"?'Amp CLI not found. Install the amp CLI, sign in with "amp login", and rerun install --amp.':`amp plugins repositories --json did not finish (${M.errorCode??"terminated"}). Check that the amp CLI responds and rerun install --amp.`}
${M.stderr}`.trim());if(M.status!==0)throw Error(`Failed to run amp plugins repositories --json (exit ${M.status}). Sign in with "amp login" and rerun install --amp.
${[M.stdout,M.stderr].filter(Boolean).join(`
`)}`.trim());let z=Pd(M.stdout),X=(Array.isArray(z)?z:[]).filter((ee)=>t(ee,"scope")==="user"&&t(ee,"exists")===!0&&t(ee,"viewerCanWrite")===!0).map((ee)=>t(ee,"cloneRef")).find((ee)=>typeof ee==="string"&&ee.length>0);if(!X)throw Error('Your Amp account has no writable Personal Plugins repository. Sign in with "amp login", open Amp once to create it, and rerun install --amp.');return X}async function Ed(A,M,z){let X=Zy(yn(M.tmpdir,"cc-safety-net-amp-"));try{return await br(A,["amp","clone","user-plugins",X]),await z(X)}finally{wo(X,{recursive:!0,force:!0})}}function bi(A){return`rerun ${A==="overwrite"?"install":"uninstall"} --amp`}function Ad(A,M,z){let X=yn(A,M),ee=l(X);if(!ee)return;if(ee.isSymbolicLink()||!ee.isFile())throw Error(`Refusing to ${z} ${M} in your Amp personal plugins repository: not a regular file. Remove it there and ${bi(z)}.`);let te=Zt(X);if(ko(te))return te;throw Error(`Refusing to ${z} unmanaged file ${M} in your Amp personal plugins repository. Remove it there and ${bi(z)}.`)}function _d(A,M){let z=yn(A,Qn),X=l(z);if(!X)return;if(X.isSymbolicLink()||!X.isDirectory())throw Error(`Refusing to ${M} ${Qn} in your Amp personal plugins repository: not a regular directory. Remove it there and ${bi(M)}.`);return Ad(A,gt,M)}function sv(A){let M=yn(A,Yt),z=l(M);if(!z||z.isSymbolicLink()||!z.isFile())return;let X=Zt(M);return ko(X)?X:void 0}async function Id(A,M,z,X){if(await br(A,z,M),(await br(A,["git","status","--porcelain"],M)).stdout.trim()==="")return!1;return await br(A,["git","-c","commit.gpgsign=false","-c","user.name=cc-safety-net","-c","user.email=cc-safety-net@localhost","commit","-m",X],M),await br(A,["git","push","origin","HEAD"],M),!0}function bo(A,M){iv(A,M),av(A,M)}function Td(A,M){if(M==="keep")return;throw Error(`Local Amp plugin ${A} is not a managed copy and masks the personal plugin. Remove it and rerun install --amp.`)}function iv(A,M){let z=tv(A),X=l(z);if(!X)return;if(!X.isSymbolicLink()&&X.isFile()&&ko(Zt(z))){wo(z);return}Td(z,M)}function av(A,M){let z=yn(A.home,".config","amp","plugins",Qn),X=l(z);if(!X)return;if(!X.isSymbolicLink()&&X.isDirectory()&&lv(z)){wo(z,{recursive:!0});return}Td(z,M)}function lv(A){let M=Qy(gt);if(Xy(A).join("\x00")!==M)return!1;let z=yn(A,M),X=l(z);return!!X&&!X.isSymbolicLink()&&X.isFile()&&ko(Zt(z))}function cv(A){let M=p(A);if(!Sd(M))return"";let z=Pd(Zt(M,"utf-8"));if(!z||typeof z!=="object"||Array.isArray(z))return"";return`;globalThis.__CC_SAFETY_NET_EMBEDDED_POLICY__ = ${JSON.stringify(P(z,A.home))};
`}async function $d(A,M=ov(),z=yi){let X=Buffer.concat([Zt(M),Buffer.from(cv(A),"utf-8")]),ee=await Rd(z);return Ed(z,A,async(te)=>{let se=`${ee}/${Qn}`,ce=_d(te,"overwrite"),ge=Ad(te,Yt,"overwrite");if(ce?.equals(X)&&!ge)return bo(A,"fail"),{path:se,alreadyInstalled:!0};if(Yy(yn(te,Qn),{recursive:!0}),rn(yn(te,gt),X),ge)wo(yn(te,Yt));let ve=await Id(z,te,["git","add","--",gt,...ge?[Yt]:[]],`chore: update cc-safety-net plugin to v${an()}`);return bo(A,"fail"),{path:se,alreadyInstalled:!ve}})}async function Od(A,M=yi){let z=await Rd(M);return Ed(M,A,async(X)=>{let ee=_d(X,"remove"),te=sv(X),se=`${z}/${te&&!ee?Yt:Qn}`;if(!ee&&!te)return bo(A,"keep"),{path:se,alreadyInstalled:!1};return await Id(M,X,["git","rm","--",...ee?[gt]:[],...te?[Yt]:[]],`chore: remove cc-safety-net plugin v${an()}`),bo(A,"keep"),{path:se,alreadyInstalled:!0}})}import{existsSync as wi,readFileSync as dv}from"node:fs";var uv=hn["antigravity-cli"],pv="https://github.com/kenryu42/cc-safety-net/tree/plugin";function Co(A){return Boolean(A)&&typeof A==="object"&&!Array.isArray(A)}function Dd(A){return{commands:[["agy","plugin","install",pv],...is(A.home)?[["agy","plugin","enable",sr]]:[]],update:wi(Gr(A.home))}}function Nd(A){return{commands:wi(Gr(A.home))?[["agy","plugin","uninstall",sr]]:[],afterUninstall:()=>{ki(A)}}}function fv(A){let M=!1;for(let z of Object.values(A)){if(!Co(z)||!Array.isArray(z.PreToolUse))continue;z.PreToolUse=z.PreToolUse.flatMap((X)=>{if(!Co(X)||!Array.isArray(X.hooks))return[X];let ee=X.hooks.filter((te)=>!Co(te)||te.command!==uv);if(ee.length!==X.hooks.length)M=!0;return ee.length===0?[]:[{...X,hooks:ee}]})}return M}function ki(A){let M=Br(A.home);if(!wi(M))return;let z=mv(M);if(!fv(z))return;return rn(M,`${JSON.stringify(z,null,2)}
`),`Removed the legacy Antigravity CLI hook from ${M}`}function mv(A){try{let M=JSON.parse(dv(A,"utf-8"));if(!Co(M))throw Error("Antigravity hooks config must be a JSON object");return M}catch(M){if(M instanceof SyntaxError)throw Error(`Failed to parse Antigravity hooks config ${A}: ${M.message}`);throw M}}import{existsSync as Si,readlinkSync as vv}from"node:fs";import{join as Mn}from"node:path";import{spawn as gv}from"node:child_process";var Rn=wn.map((A)=>({target:A.id,flag:A.flag,label:ln(A.id),probeCommand:A.probeCommand}));function Ci(A){let M=new Set(A);return Rn.map((z)=>z.target).filter((z)=>M.has(z))}async function Ld(A,M){for(let z of A)await M(z)}var hv=5000;function wr(A){return A.join(" ")===er.join(" ")?yv(A):Ma(A[0],process.env)}function yv(A){return new Promise((M)=>{let z=Vn([...A],process.env),X=gv(z.cmd,z.args,{env:process.env,stdio:"ignore",windowsVerbatimArguments:z.windowsVerbatimArguments}),ee=!1,te=(ce)=>{if(ee)return;ee=!0,clearTimeout(se),M(ce)},se=setTimeout(()=>{X.kill(),te(!1)},hv);X.on("error",()=>te(!1)),X.on("close",(ce)=>te(ce===0))})}function jd(A=wr,M={}){let z=new Set(M.configuredTargets??[]);return Promise.all(Rn.map(async(X)=>({target:X.target,flag:X.flag,label:X.label,...Hd(M.action,await A(X.probeCommand)||X.target==="cursor"&&await A(ra),z.has(X.target))})))}function Fd(A,M){let z=new Set(M.configuredTargets??[]);return A.map((X)=>({...X,...Hd(M.action,X.available,z.has(X.target))}))}function Hd(A,M,z){if(A==="uninstall")return z?{available:!0}:{available:!1,unavailableReason:"not installed"};if(A==="install"&&z)return{available:!1,unavailableReason:"already installed"};if(!M)return{available:!1,unavailableReason:"CLI not installed"};return{available:!0}}var Un="cc-safety-net",Gd=["npx","-y",na],qd=600000,Md="DeepSeek Harness",Ud=["@deepseek-ai","dsh-desktop"],Vd="Quit DeepSeek Harness Desktop, then run this command again: Desktop plugins can only change while it is closed.",xi=(A)=>`DeepSeek Harness Desktop is not in its default location, so ${A} ${Un} from its Plugins page.`,zd=(A,M)=>Si(Mn(be(A),M,"package.json"));function Pi(A,M){let z=M.platform??process.platform,X=zd(A,"desktop"),ee=z==="darwin"?[Mn(A.home,"Applications"),M.systemApplications??"/Applications"].map((te)=>Mn(te,`${Md}.app`,"Contents","Resources","runtime","cli","bin","dsh")):z==="win32"?[Mn(A.env.get("LOCALAPPDATA")||Mn(A.home,"AppData","Local"),"Programs",Md,"resources","runtime","cli","bin","dsh.cmd")]:[];return{profile:X,cli:X?ee.find((te)=>Si(te)):void 0}}function Kd(A,M=process.platform){if(M==="win32")return Si(Mn(A.env.get("APPDATA")||Mn(A.home,"AppData","Roaming"),...Ud,"lockfile"));let z=bv(Mn(A.home,"Library","Application Support",...Ud,"SingletonLock")),X=Number(/-(\d+)$/.exec(z??"")?.[1]);return Number.isInteger(X)&&X>0&&wv(X)}function bv(A){try{return vv(A)}catch{return}}function wv(A){try{return process.kill(A,0),!0}catch(M){return M.code==="EPERM"}}async function Jd(A,M={}){let z=Pi(A,M);if(z.cli&&Kd(A,M.platform))throw Error(Vd);let X=!z.cli||zd(A,"web")||await(M.probe??wr)(er),ee=[...z.cli?[{profile:"desktop",label:"Desktop",dsh:[z.cli]}]:[],...X?[{profile:"web",label:"web",dsh:Gd}]:[]];return{timeoutMs:qd,commands:ee.map((te)=>[...te.dsh,"plugin","--profile",te.profile,"add",`${Un}@${an()}`]),afterInstall:async()=>{let te=new Set(st(A).filter((ce)=>ce.enabled).map((ce)=>ce.name)),se=ee.filter((ce)=>!te.has(ce.profile));if(se.length>0)throw Error(`DeepSeek Harness installed ${Un} in the ${Bd(se)} but did not enable it. Enable it from the Plugins page.`)},message:[`Added ${Un} to the DeepSeek Harness ${Bd(ee)}.`,...z.profile&&!z.cli?[xi("add")]:[]].join(`
`)}}function Bd(A){return`${A.map((M)=>M.label).join(" and ")} profile${A.length>1?"s":""}`}function Wd(A,M={}){let z=new Set(st(A).map((te)=>te.name));if(!z.has("desktop")&&!z.has("web"))throw Error(`${Un} is not installed in the DeepSeek Harness web or Desktop profile`);let X=z.has("desktop")?Pi(A,M).cli:void 0,ee=z.has("desktop")&&!X;if(ee&&!z.has("web"))throw Error(xi("remove"));if(X&&Kd(A,M.platform))throw Error(Vd);return{timeoutMs:qd,commands:[...X?[[X,"plugin","--profile","desktop","remove",Un]]:[],...z.has("web")?[[...Gd,"plugin","--profile","web","remove",Un]]:[]],...ee?{afterUninstall:()=>{throw Error(`Removed ${Un} from the DeepSeek Harness web profile, but ${xi("remove")}`)}}:{}}}function Yd(A,M,z={}){let X=Pi(M,z).cli!==void 0;return A.map((ee)=>ee.target==="deepseek-harness"&&X?{...ee,available:!0,unavailableReason:void 0}:ee)}import{existsSync as kv,readdirSync as Cv,rmSync as xv}from"node:fs";import{join as Sv}from"node:path";function Zd(A,M=process.platform,z){if(!kv(A))return;let X=M==="win32"?/^bunx-\d+-cc-safety-net@/:new RegExp(`^bunx-${process.getuid?.()??0}-cc-safety-net@`);Cv(A).filter((ee)=>ee!==z&&X.test(ee)).forEach((ee)=>{xv(Sv(A,ee),{recursive:!0,force:!0})})}import{existsSync as Xd,readdirSync as Pv,rmSync as Rv}from"node:fs";import{join as Xt}from"node:path";function xo(A,M=process.platform){let z=Xt(A.env.get("npm_config_cache")||(M==="win32"?Xt(A.env.get("LOCALAPPDATA")||Xt(A.home,"AppData","Local"),"npm-cache"):Xt(A.home,".npm")),"_npx");if(!Xd(z))return;Pv(z).filter((X)=>Xd(Xt(z,X,"node_modules","cc-safety-net"))).forEach((X)=>{Rv(Xt(z,X),{recursive:!0,force:!0})})}import{existsSync as ou,mkdirSync as Av,readFileSync as su}from"node:fs";import{dirname as _v,join as ru}from"node:path";function Ev(A,M){if(A[M]!=="#")return M;let z=A.indexOf(`
`,M+1);return z===-1?A.length:z+1}function Ri(A,M,z){let X=new RegExp(`^(\\s*)${M}\\s*=\\s*\\[`),ee=0;for(let te of A.split(`
`)){if(/^\s*\[/.test(te))return;let se=X.exec(te);if(se){let ce=ee+se[0].lastIndexOf("[");return{start:ce,end:cs(A,ce,{skipComment:Ev,...z})}}ee+=te.length+1}return}function Qd(A,M,z){let X=A.slice(0,M.end).trimEnd(),ee=hl(A,M.end),te=ee===""?"     ":`${ee}  `,se=!X.endsWith("[")&&!X.endsWith(",");return`${X}${se?",":""}
${te}${z}${A.slice(M.end)}`}function eu(A,M,z){let X=A.indexOf(z,M.start);if(X===-1||X>M.end)return A;return`${A.slice(0,X)}${A.slice(X+z.length).replace(/^\s*,/,"")}`}function nu(A,M){let z=new RegExp(`^\\s*${M}\\s*=\\s*\\[\\s*]\\s*(?:#.*)?$`),X=A.split(`
`),ee=X.findIndex((ce)=>/^\s*\[/.test(ce)),te=ee===-1?X:X.slice(0,ee),se=ee===-1?[]:X.slice(ee);return[...te.filter((ce)=>!z.test(ce)),...se].join(`
`)}function tu(A,M,z){let X=new RegExp(`^\\s*\\[\\[${M}]]\\s*$`,"m");return A.split(/(?=^\s*\[)/m).filter((ee)=>!X.test(ee)||!ee.includes(z)).join("").trimEnd()}var kr=hn["kimi-code"],Ei=`[[hooks]]
event = "PreToolUse"
command = "${kr}"`,iu=`{ event = "PreToolUse", command = "${kr}" }`,au={stringError:"Unterminated string in Kimi Code config",bracketError:"Unmatched hooks array in Kimi Code config"};function lu(A){return ru(A.env.get("KIMI_CODE_HOME")??ru(A.home,".kimi-code"),"config.toml")}function Iv(A){let M=Ri(A,"hooks",au);if(M&&A.slice(M.start+1,M.end).trim())return Qd(A,M,iu);let z=nu(A,"hooks").trimEnd();if(z==="")return`${Ei}
`;return`${z}

${Ei}
`}function cu(A){let M=lu(A);if(Av(_v(M),{recursive:!0}),!ou(M))return rn(M,`${Ei}
`),{path:M,alreadyInstalled:!1};let z=su(M,"utf-8");if(z.includes(kr))return{path:M,alreadyInstalled:!0};return rn(M,Iv(z)),{path:M,alreadyInstalled:!1}}function du(A){let M=lu(A);if(!ou(M))return{path:M,alreadyInstalled:!1};let z=su(M,"utf-8");if(!z.includes(kr))return{path:M,alreadyInstalled:!1};let X=Ri(z,"hooks",au),ee=X?eu(z,X,iu):`${tu(z,"hooks",kr)}
`;return rn(M,ee),{path:M,alreadyInstalled:!0}}var Ai="safety-net@cc-marketplace",uu=new Set(["antigravity-cli","claude-code","codex","copilot-cli","gemini-cli","hermes-agent","openclaw","opencode","pi"]),pu=new Set(["antigravity-cli","cursor","devin","droid","grok-build","hermes-agent","kimi-code"]);function _i(A){return/^\s*safety-net@cc-marketplace[^a-z0-9-][^\n]*installed,/m.test(A??"")}function yu(A){return/^\s*cc-safety-net[^a-z0-9-][^\n]*installed,/m.test(A??"")}function Tv(A){return/^Marketplace `cc-marketplace`\s*$/m.test(A??"")}var vu={"antigravity-cli":{installCommands:Dd,uninstallCommands:Nd},"claude-code":{installCommands:(A)=>{let M=zr(A,"cc-safety-net@cc-marketplace");return{commands:[...M?[["claude","plugin","marketplace","update","cc-marketplace"],["claude","plugin","update","cc-safety-net@cc-marketplace"]]:[["claude","plugin","marketplace","add","kenryu42/cc-marketplace"],["claude","plugin","marketplace","update","cc-marketplace"],["claude","plugin","install","cc-safety-net@cc-marketplace"]],...as(A).status==="disabled"?[["claude","plugin","enable","cc-safety-net@cc-marketplace"]]:[]],cleanupCommands:zr(A,Ai)?[["claude","plugin","uninstall",Ai]]:[],update:M}},uninstallCommands:[["claude","plugin","uninstall","cc-safety-net@cc-marketplace"],["claude","plugin","marketplace","remove","cc-marketplace"]]},codex:{installCommands:async(A,M)=>{let z=M??await cn(["codex","plugin","list","--marketplace","cc-marketplace"]),X=yu(z);return{commands:[X||Tv(z)?["codex","plugin","marketplace","upgrade","cc-marketplace"]:["codex","plugin","marketplace","add","kenryu42/cc-marketplace"],["codex","plugin","add","cc-safety-net@cc-marketplace"]],cleanupCommands:_i(z)?[["codex","plugin","remove","safety-net@cc-marketplace"]]:[],update:X}},uninstallCommands:[["codex","plugin","remove","cc-safety-net@cc-marketplace"],["codex","plugin","marketplace","remove","cc-marketplace"]],postInstallMessage:pl},"copilot-cli":{installCommands:async()=>{let A=await cn(["copilot","plugin","list"]),M=[...Sl(A)?[["copilot","plugin","uninstall","copilot-safety-net"]]:[],...Pl(A)?[["copilot","plugin","uninstall",kl]]:[]];if(Cl(A))return{commands:[["copilot","plugin","marketplace","update","cc-marketplace"],["copilot","plugin","update",Sn]],cleanupCommands:M,update:!0};return{commands:[xl(await cn(["copilot","plugin","marketplace","list"]))?["copilot","plugin","marketplace","update","cc-marketplace"]:["copilot","plugin","marketplace","add","kenryu42/cc-marketplace"],["copilot","plugin","install",Sn]],cleanupCommands:M}},uninstallCommands:[["copilot","plugin","uninstall","cc-safety-net@cc-marketplace"],["copilot","plugin","marketplace","remove","cc-marketplace"]]},"gemini-cli":{installCommands:(A)=>{let M=_s(A);if(M.status==="configured")return{commands:[["gemini","extensions","update","gemini-safety-net"]],update:!0};if(M.status==="disabled")return{commands:[["gemini","extensions","update","gemini-safety-net"],["gemini","extensions","enable","gemini-safety-net"]],update:!0};return{commands:[["gemini","extensions","install","https://github.com/kenryu42/gemini-safety-net","--consent"]]}},uninstallCommands:[["gemini","extensions","uninstall","gemini-safety-net"]]},openclaw:{beforeInstall:qs,installCommands:(A)=>{let M=!Po(So(fr(A),vn));return{commands:$c(),afterInstall:()=>Oc(M)}},uninstallCommands:[["openclaw","plugins","uninstall",sn,"--force"]],postInstallMessage:["Restart the OpenClaw Gateway to apply the change.","If plugins.allow is set in openclaw.json, it must also list cc-safety-net."].join(`
`)},opencode:{installCommands:Gc},pi:{installCommands:[["pi","install","npm:cc-safety-net"]],uninstallCommands:[["pi","uninstall","npm:cc-safety-net"]]},"deepseek-harness":{installCommands:(A)=>Jd(A),uninstallCommands:(A)=>Wd(A)}};function bu(A,M=(z)=>z){try{let z=JSON.parse(M(hu(A,"utf-8")));if(!z||typeof z!=="object"||Array.isArray(z))throw Error(`Settings file ${A} must be a JSON object`);return z}catch(z){if(z instanceof SyntaxError)throw Error(`Failed to parse ${A}: ${z.message}`);throw z}}function $v(A){let M=So(lr(A),"settings.json");if(!Po(M))return;let z=bu(M,pn),X=z.enabledPlugins;if(!X||typeof X!=="object"||Array.isArray(X))return;if(X[Sn]!==!1)return;let ee=hu(M,"utf-8"),te=ee.replace(new RegExp(`("${Sn}"\\s*:\\s*)false`),"$1true");return X[Sn]=!0,rn(M,te!==ee?te:`${JSON.stringify(z,null,2)}
`),`Enabled ${Sn} plugin in ${M}`}function Ov(A){let M=ni(A);if(!Po(M))return;let z=bu(M);if(!Array.isArray(z.packages))return;let X=z.packages.find((ee)=>!!ee&&typeof ee==="object"&&!Array.isArray(ee)&&ti(ee.source)&&("extensions"in ee));if(!X)return;return delete X.extensions,rn(M,`${JSON.stringify(z,null,2)}
`),`Enabled npm:cc-safety-net extensions in ${M}`}function fu(A,M){let z=dn({label:M,booleans:Object.fromEntries(Rn.map((te)=>[te.target,[te.flag]]))},A),X=z.errors[0];if(X)throw Error(X);let ee=Rn.filter((te)=>z.flags[te.target]).map((te)=>te.target);if(ee.length!==1)throw Error(`Choose exactly one ${M} target: ${Rn.map((te)=>te.flag).join(", ")}`);return ee[0]}async function wu(A,M=Ft){let[z,X,ee,te]=await Promise.all([M(["amp","plugins","list"],30000),M(["codex","plugin","list","--marketplace","cc-marketplace"],30000),M(["copilot","--version"]),M(["code","--version"])]);return{codexPluginListOutput:X,hooks:Jt(A,process.cwd(),{ampPluginListOutput:z,codexPluginListOutput:X,copilotCliVersion:ee,vscodeVersion:te})}}async function Dv(A,M,z=Ft){let X=await wu(A,z);return X.hooks.filter((ee)=>M==="install"?ee.configured:ee.detected&&ee.method!==no||ee.inspectionStatus==="not-inspected").filter((ee)=>!xu(ee)).filter((ee)=>ee.platform!=="codex"||!_i(X.codexPluginListOutput)||yu(X.codexPluginListOutput)).map((ee)=>ee.platform)}function Nv(A,M,z,X){if(z.length>0)return{finish:async()=>[fu(z,M)]};if(!X.selectTargets&&!gi(X.input,X.output))return{finish:async()=>[fu(z,M)]};let ee=X.detectConfiguredTargets??(()=>Dv(A,M,X.fetchVersion)),te=Promise.all([jd(X.probeTargets).then((se)=>Yd(se,A)),ee()]);return{ready:te,finish:async()=>{let[se,ce]=await te,ge=Fd(se,{action:M,configuredTargets:ce}),ve=X.selectTargets?await X.selectTargets(M,gu(M,ge)):await xd(M,gu(M,ge),{input:X.input,output:X.output});if(ve==="update")return ve;if(!ve||ve.length===0)return null;return Ci(ve)}}}async function Lv(A,M,z=!1,X){let ee=vu[A];ee.beforeInstall?.(M);let te=typeof ee.installCommands==="function"?await ee.installCommands(M,X):{commands:ee.installCommands};return await fs(te.commands,{timeoutMs:te.timeoutMs}),await Tl(te.cleanupCommands??[]),await te.afterInstall?.(),[`${te.update||z?"Updated":"Installed"} ${ln(A)} integration`,te.message??ee.postInstallMessage].filter(Boolean).join(`
`)}async function jv(A,M){let z=vu[A];if(!z.uninstallCommands)throw Error(`${ln(A)} uninstall is not supported`);let X=typeof z.uninstallCommands==="function"?z.uninstallCommands(M):{commands:z.uninstallCommands};return await fs(X.commands,{timeoutMs:X.timeoutMs}),X.afterUninstall?.(),`Uninstalled ${ln(A)} integration`}function Fv(A){let M=zc(A);return M.alreadyInstalled?`Uninstalled OpenCode plugin from ${M.path}`:`OpenCode plugin not installed in ${M.path}`}var ku={cursor:{install:jl,uninstall:Fl},devin:{install:Vl,uninstall:zl},droid:{install:Ql,uninstall:ec},"grok-build":{install:lc,uninstall:cc},"kimi-code":{install:cu,uninstall:du}};function Hv(A,M,z,X=!1){if(A==="install"&&!X)xo(z);let ee=ku[M][A](z),te=ln(M),se=A!=="install"?"Uninstalled":X?"Updated":"Installed";return A==="install"&&ee.alreadyInstalled?X?`${te} hook up to date in ${ee.path}`:`${te} hook already installed in ${ee.path}`:A==="uninstall"&&!ee.alreadyInstalled?`${te} hook not installed in ${ee.path}`:`${se} ${te} hook ${A==="install"?"in":"from"} ${ee.path}`}var Cu={amp:{install:$d,uninstall:Od,restartNote:'Amp personal plugins apply to every Amp session, including Orb threads. Restart Amp or run "plugins: reload" to apply the change.'},"hermes-agent":{install:hc,uninstall:yc,afterInstall:async(A)=>{let M=Hs(A);return await cn(["hermes","plugins","enable",bn,"--no-allow-tool-override"]),!M},beforeUninstall:async(A)=>{Fs(A);try{await cn(["hermes","plugins","disable",bn])}catch(M){console.warn(`${M instanceof Error?M.message:String(M)}
Removing the plugin files anyway; ${bn} may still be listed in the Hermes config.`)}},restartNote:"Restart Hermes to apply the change."}};async function Mv(A,M,z,X=!1){let ee=Cu[M];if(A==="uninstall")await ee.beforeUninstall?.(z);let te=A==="install"?await ee.install(z):await ee.uninstall(z),se=A==="install"&&await ee.afterInstall?.(z),ce=ln(M),ge=!se&&(A==="install"&&te.alreadyInstalled||A==="uninstall"&&!te.alreadyInstalled);return[ge?A==="install"?`${ce} plugin ${X?"up to date":"already installed"} at ${te.path}`:`${ce} plugin not installed at ${te.path}`:`${A!=="install"?"Uninstalled":X?"Updated":"Installed"} ${ce} plugin ${A==="install"?"at":"from"} ${te.path}`,ge?void 0:ee.restartNote].filter(Boolean).join(`
`)}var Uv={"antigravity-cli":{afterInstall:ki},"copilot-cli":{afterInstall:$v},cursor:{afterUninstall:Ol},"hermes-agent":{beforeInstall:(A,M)=>{if(!M)xo(A)}},openclaw:{beforeUninstall:qs},pi:{afterInstall:Ov}};function Bv(A){return A in ku}function Gv(A){return A in Cu}var mu=["Install CC Safety Net as a native Kimi Code plugin:","","  1. Start Kimi Code and run: /plugins install https://github.com/kenryu42/cc-safety-net/tree/plugin","     Confirm the trust prompt; it defaults to cancel.","  2. Run /reload, or start a new session.","","Note: Kimi Code hooks are fail-open. When the hook process cannot start, crashes, or times","out, Kimi Code allows the tool call."].join(`
`),qv={install:["Install CC Safety Net from inside VS Code:","","  1. Open this link, or add kenryu42/cc-marketplace under Chat Customizations > Plugins >","     Manage Marketplaces:","       vscode://chat-plugin/add-marketplace?ref=kenryu42%2Fcc-marketplace",'  2. Choose "VS Code" as the install location and trust the marketplace.',"  3. Install cc-safety-net from the plugin list.","","With GitHub Copilot CLI installed, `cc-safety-net install --copilot-cli` covers VS Code too:","VS Code loads Copilot CLI plugins."].join(`
`),uninstall:["VS Code has no uninstall for agent plugins. Switch cc-safety-net off under","Chat Customizations > Plugins: a plugin that is switched off runs no hooks.","A copy that GitHub Copilot CLI installed is removed with:","  cc-safety-net uninstall --copilot-cli"].join(`
`)};function xu(A){return A.platform==="kimi-code"&&A.method===po}function Su(A){return fo({environment:A,cwd:process.cwd()}).method==="hook config"}function Vv(A){if(!Su(A))return mu;return[mu,"",Fe.red(["CAUTION: the global Kimi Code hook is installed and will run alongside the plugin.","After the plugin is active, remove it with: cc-safety-net uninstall --kimi-code"].join(`
`))].join(`
`)}function gu(A,M){return M.map((z)=>A==="install"&&z.target==="kimi-code"&&z.unavailableReason==="already installed"?{...z,available:!0,unavailableReason:void 0,label:`${z.label} (global hook installed)`}:z)}function zv(A,M){if(A.selectKimiInstallMethod)return A.selectKimiInstallMethod();if(!gi(A.input,A.output))return Promise.resolve("global-hook");return Cd({input:A.input,output:A.output,globalHookInstalled:Su(M)})}async function Pu(A,M,z,X=!1,ee){if(M==="vscode")return qv[A];let te=Uv[M];if(A==="install")te?.beforeInstall?.(z,X);if(A==="uninstall")te?.beforeUninstall?.(z);if(Bv(M))return[Hv(A,M,z,X),A==="uninstall"?await te?.afterUninstall?.(z):void 0].filter(Boolean).join(`
`);if(Gv(M))return Mv(A,M,z,X);if(A==="uninstall")return M==="opencode"?Fv(z):jv(M,z);return[await Lv(M,z,X,ee),await te?.afterInstall?.(z)].filter(Boolean).join(`
`)}function Kv(A){let M=dn({label:"update"},A).errors[0];if(M)throw Error(M)}async function Jv(A,M=Ft){let z=await wu(A,M),X=So(lr(A),"installed-plugins");return{targets:Ci([...z.hooks.filter((te)=>te.platform!=="copilot-cli"&&te.detected&&te.method!==no&&te.method!==bs&&te.method!==ri).map((te)=>te.platform),...[Kr,wl,bl].flatMap((te)=>Po(So(X,...te))?["copilot-cli"]:[]),...zr(A,Ai)?["claude-code"]:[],..._i(z.codexPluginListOutput)?["codex"]:[]]),codexPluginListOutput:z.codexPluginListOutput,kimiPlugin:z.hooks.some(xu)}}async function Wv(A){let M=a(),z=A.output??process.stdout,X=(A.scriptPath??process.argv[1]??"").split(/[\\/]/),ee=X.find((Oe)=>/^bunx-\d+-/.test(Oe)),te=ee!==void 0||X.includes("_npx")?null:(A.checkLatestVersion??Ln)(),se=async()=>{let Oe=te&&await te;if(Oe?.updateAvailable)z.write(`
Update available: cc-safety-net ${Oe.currentVersion} → ${Oe.latestVersion}. Update this CLI with your package manager, e.g. \`npm i -g cc-safety-net@latest\` for a global install.
`)},ce=Jv(M,A.fetchVersion??Ft).then(async(Oe)=>{let Ie=new Set(Oe.targets);return{targets:Oe.targets,codexPluginListOutput:Oe.codexPluginListOutput,kimiPlugin:Oe.kimiPlugin,available:new Map(await Promise.all(Rn.filter((Ne)=>Ie.has(Ne.target)&&uu.has(Ne.target)).map(async(Ne)=>[Ne.target,await wr(Ne.probeCommand)])))}}),ge=await or(A.showBanner??!0,()=>({ready:ce,finish:()=>ce}),()=>rr({input:A.input??process.stdin,output:z}),{loadingMessage:"Checking installed integrations…",output:z}),ve=await Promise.resolve().then(()=>(Zd(M.tmpdir,process.platform,ee),null)).catch((Oe)=>Cr(Oe));if(ge.targets.length===0){if(z.write("No installed integrations found. Run `cc-safety-net install` to set one up.\n"),ve!==null)console.error(ve);return await se(),ve===null?0:1}let xe=ge.targets.some((Oe)=>pu.has(Oe))?await Promise.resolve().then(()=>(xo(M),null)).catch((Oe)=>Cr(Oe)):null,Se=await Mr(Promise.all(ge.targets.map((Oe)=>{if(Oe==="kimi-code"&&ge.kimiPlugin)return Promise.resolve({message:"Kimi Code plugin skipped: update it in Kimi Code from /plugins (Installed tab, select cc-safety-net, press Enter)",failed:!1});if(Oe==="vscode")return Promise.resolve({message:"VS Code plugin skipped: update it in VS Code under Chat Customizations > Plugins",failed:!1});if(uu.has(Oe)&&!ge.available.get(Oe))return Promise.resolve({message:`${ln(Oe)} not found; skipped`,failed:!1});if(xe!==null&&pu.has(Oe)&&Oe!=="antigravity-cli")return Promise.resolve({message:xe,failed:!0});return Pu("install",Oe,M,!0,ge.codexPluginListOutput).then((Ie)=>({message:Ie,failed:!1}),(Ie)=>({message:Cr(Ie),failed:!0}))})),{loadingMessage:`Updating ${ge.targets.length} integration${ge.targets.length===1?"":"s"}…`,output:z}),De=ve===null?Se:[...Se,{message:ve,failed:!0}];return De.forEach((Oe)=>Oe.failed?console.error(Oe.message):z.write(`${Oe.message}
`)),await se(),De.some((Oe)=>Oe.failed)?1:0}function Ii(A,M={}){return Promise.resolve().then(()=>Kv(A)).then(()=>Wv(M)).catch((z)=>(console.error(Cr(z)),1))}async function xr(A,M,z={}){try{let X=a(),ee=await or(!0,()=>Nv(X,A,M,z),()=>rr({input:z.input??process.stdin,output:z.output??process.stdout}),{loadingMessage:A==="install"?"Checking available integrations…":"Checking installed integrations…",output:z.output??process.stdout});if(!ee)return(z.output??process.stdout).write(`Cancelled: nothing was ${A}ed.
`),0;if(ee==="update")return(z.runUpdate??(()=>Ii([],{fetchVersion:z.fetchVersion,input:z.input,output:z.output,showBanner:!1})))();let te=z.output??process.stdout;return await Ld(ee,async(se)=>{if(se==="kimi-code"&&A==="install"){let ge=await zv(z,X);if(ge===null){te.write(`Cancelled: Kimi Code integration was not installed.
`);return}if(ge==="plugin"){te.write(`${Vv(X)}
`);return}}let ce=await Mr(Pu(A,se,X),{loadingMessage:`${A==="install"?"Installing":"Uninstalling"} ${ln(se)} integration…`,output:te});te.write(`${ce}
`)}),0}catch(X){return console.error(Cr(X)),1}}function Cr(A){let M=A instanceof Error?A.message:String(A),z=typeof A==="object"&&A!==null&&"code"in A?A.code:null;if(z==="EACCES"||z==="EPERM")return`${M}
Check file permissions for the target config file and parent directory.`;if(z==="ENOENT")return`${M}
Check that the target config path and parent directory exist.`;if(z==="ENOTDIR")return`${M}
Check that every parent path component is a directory.`;return M}import{mkdirSync as nb}from"node:fs";import{dirname as tb}from"node:path";import{createInterface as rb}from"node:readline";import{existsSync as Au,readFileSync as Yv}from"node:fs";function kt(A,M){let z=xt(A,M);return{policy:z.policy,errors:fe(mt(z.issues,vt,(X)=>X.kind==="custom")," "," ")}}function Sr(A,M){return kt(A,M).errors}function Ru(A,M){return{"safety.level":A.safety.level,...Ro("safety.overrides",A.safety.overrides),"workflow.worktree_mode":String(A.workflow.worktree_mode),"destructive_command_protection.enabled":String(A.destructive_command_protection.enabled),...Ro("destructive_command_protection.overrides",A.destructive_command_protection.overrides),...Eu("destructive_command_protection.messages",A.destructive_command_protection.messages),"destructive_command_protection.allow_paths":Ti(A.destructive_command_protection.allow_paths),"secret_protection.enabled":String(A.secret_protection.enabled),...Ro("secret_protection.overrides",A.secret_protection.overrides),...Eu("secret_protection.messages",A.secret_protection.messages),"secret_protection.deny_paths":Ti(A.secret_protection.deny_paths),"secret_protection.allow_paths":Ti(A.secret_protection.allow_paths),...M?{"audit.retention_days":String(A.audit.retention_days)}:{}}}function Eo(A,M,z){let X=Ru(A,z),ee=Ru(M,z);return[...new Set([...Object.keys(X),...Object.keys(ee)])].flatMap((te)=>X[te]===ee[te]?[]:[{field:te,before:X[te],after:ee[te]}])}function Pr(A,M){let z=p(A,M);if(!Au(z))return{baseline:P(globalThis.__CC_SAFETY_NET_EMBEDDED_POLICY__,A.home),diagnostics:[]};let X=At(z),ee=kt(X.value,A.home);return{baseline:ee.policy,diagnostics:X.errors.length>0?X.errors:ee.errors}}function At(A){if(!Au(A))return{errors:[`${A}: file not found`]};try{return{value:JSON.parse(Yv(A,"utf-8")),errors:[]}}catch(M){let z=M instanceof Error?M.message:String(M);return{errors:[`${A}: ${M instanceof SyntaxError?`Invalid JSON: ${z}`:z}`]}}}function Ao(A,M){let z=Zv(A)?A:{};return{version:M.version,...Object.fromEntries(["safety","workflow","destructive_command_protection","secret_protection"].filter((X)=>z[X]!==void 0).map((X)=>[X,z[X]]))}}function Ro(A,M){return Object.fromEntries(Object.entries(M).flatMap(([z,X])=>X===void 0?[]:[[`${A}.${z}`,String(X)]]))}function Eu(A,M={}){return Ro(A,Object.fromEntries(Object.entries(M).map(([z,X])=>[z,JSON.stringify(X)])))}function Ti(A){return A.length===0?"(none)":A.join(", ")}function Zv(A){return!!A&&typeof A==="object"&&!Array.isArray(A)}import{chmodSync as Xv,existsSync as _u,mkdirSync as Qv,readFileSync as Iu}from"node:fs";import{dirname as eb}from"node:path";function Tu(A,M={}){let z=p(A,M);if(!_u(z))return{path:z,exists:!1,raw:"",policy:D(),errors:[]};let X=Iu(z,"utf-8");if(!X.trim())return{path:z,exists:!0,raw:X,policy:D(),errors:["Config file is empty"]};try{let ee=kt(JSON.parse(X),A.home);return{path:z,exists:!0,raw:X,policy:ee.policy,errors:ee.errors}}catch(ee){return{path:z,exists:!0,raw:X,policy:D(),errors:[`Invalid JSON: ${ee instanceof Error?ee.message:String(ee)}`]}}}function $n(A,M,z={}){let X=p(A,z),ee=kt(M,A.home);if(ee.errors.length>0)return{path:X,policy:D(),errors:ee.errors};let te=ee.policy;return Qv(eb(X),{recursive:!0,mode:448}),v(le(X),`${JSON.stringify(te,null,2)}
`,384),Xv(X,384),{path:X,policy:te,errors:[]}}function $u(A,M){let z=kt(M,A.home);if(z.errors.length>0)return{errors:z.errors};return{preview:Ye(z.policy,A.env),errors:[]}}function Ou(A,M={}){let z=p(A,M);if(!_u(z))return $n(A,ie,M);let X=Iu(z,"utf-8");if(!X.trim())return $n(A,ie,M);try{return $n(A,P(JSON.parse(X),A.home),M)}catch{return $n(A,ie,M)}}var Du=new Set(["check","apply"]),Nu="(unset)";async function ju(A,M,z={}){let X=dn({label:"policy",booleans:{global:["-g","--global"]},positionals:"list"},M),ee=X.positionals[0],te=[...X.errors,...ee&&!Du.has(ee)?[`Unknown policy subcommand: ${ee}`]:[],...ee&&Du.has(ee)&&!X.positionals[1]?[`policy ${ee} requires a file`]:[],...X.positionals.slice(2).map((Ne)=>`Unexpected policy argument: ${Ne}`)];if(te.length>0){for(let Ne of te)console.error(Ne);return 1}let se=X.positionals[1];if(!ee||!se)return Wt(Ir,console.error),1;let ce=z.cwd??process.cwd(),ge=X.flags.global?p(A):x(ce);if(!X.flags.global&&N(A,{cwd:ce}))return console.error(`${ge} is the user policy, not a project policy; use --global for the user scope, or run from a project directory`),1;let ve=At(se),xe=[...ve.errors,...Sr(ve.value,A.home).map((Ne)=>`${se}: ${Ne}`),...!X.flags.global&&ib(ve.value)&&ve.value.audit!==void 0?[`${se}: audit settings are user scope only; remove the audit section from a project proposal`]:[],...(X.flags.global?[]:Je(ve.value)).map((Ne)=>`${se}: ${Ne}`)];if(xe.length>0){for(let Ne of xe)console.error(Ne);return 1}let Se=P(ve.value,A.home);if(console.log(`Scope: ${X.flags.global?"user":"project"} (${ge})`),console.log(`Proposal: ${se}`),X.flags.global)Lu(P(At(ge).value,A.home),Se,!0);if(!X.flags.global){let Ne=Pr(A).baseline;console.log("Effective policy (user + project merged):"),Lu(oe(Ne,he(At(ge).value,A.home).policy).policy,oe(Ne,he(ve.value,A.home).policy).policy,!1)}if(ee==="check")return 0;let De=z.input??process.stdin,Oe=z.output??process.stdout;if(!De.isTTY||!Oe.isTTY)return console.error("policy apply confirms interactively; run this yourself in a terminal:"),console.error(`  cc-safety-net policy apply ${se}${X.flags.global?" --global":""}`),1;if(!await ob(`Apply this policy to ${ge}? [y/N] `,De,Oe))return console.log("Cancelled; nothing was written."),0;return sb(A,ge,ve.value,Se,X.flags.global),console.log(`Policy applied: ${ge}`),0}function ob(A,M,z){let X=rb({input:M,output:z,terminal:!1});return new Promise((ee)=>{X.once("close",()=>ee(!1)),X.question(A,(te)=>{ee(/^y(es)?$/i.test(te.trim())),X.close()})})}function sb(A,M,z,X,ee){if(ee){$n(A,X);return}nb(tb(M),{recursive:!0}),mn(M,Ao(z,X))}function Lu(A,M,z){let X=Eo(A,M,z);if(X.length===0){console.log("No changes.");return}console.log(`Changes (${X.length}):`);for(let ee of X)console.log(`  ${ee.field}: ${ee.before??Nu} -> ${ee.after??Nu}`)}function ib(A){return!!A&&typeof A==="object"&&!Array.isArray(A)}import{join as gw}from"node:path";var Fu="# Custom Rules Reference\n\nAgent reference for generating CC Safety Net rulebook configuration.\n\n## Config Locations\n\n| Scope | Config path | Rulebook path | Priority |\n|-------|-------------|---------------|----------|\n| User | `~/.cc-safety-net/rules/rule.json` | `~/.cc-safety-net/rules/<rulebook-name>/rulebook.json` | First |\n| Project | `.cc-safety-net/rules/rule.json` | `.cc-safety-net/rules/<rulebook-name>/rulebook.json` | Second |\n| GitHub source | Listed in a local `rule.json` | Vendored into the consumer's `<rulebook-name>/rulebook.json` by `rule add` | Source order |\n\nEvery rulebook is a live file: the runtime reads it on each tool call, so an edit applies to the next command with no publishing step.\n\nUser scope is evaluated before project scope; within a scope, sources apply in `rules` array order. A duplicate active rulebook name keeps the first claim and ignores the later rulebook with a warning, so a user-scoped name shadows a project-scoped one.\n\nUse `cc-safety-net rule init` to create an inert local config. Use `--global` for user scope. Use `cc-safety-net rule init --example` to also create an inactive example rulebook. `CC_SAFETY_NET_HOME` overrides the `~/.cc-safety-net` user root.\n\nLegacy inline `.safety-net.json` and `~/.cc-safety-net/config.json` files are not loaded at runtime. Convert them with `cc-safety-net rule migrate`.\n\n## rule.json Schema\n\n```json\n{\n  \"version\": 1,\n  \"rules\": [\"project-rules\", \"owner/repo#main/team-rules\"],\n  \"overrides\": {\n    \"project-rules/block-docker-system-prune\": {\n      \"reason\": \"Use targeted Docker cleanup commands.\"\n    },\n    \"team-rules/block-npm-global\": \"off\"\n  },\n  \"transparent_wrappers\": [\"rtk\"]\n}\n```\n\n- `version`: Required. Must be `1`.\n- `$schema`: Optional. `cc-safety-net rule verify` inserts it into a valid `rule.json` that lacks it.\n- `rules`: Optional array of rulebook source strings. Missing `rules` is treated as `[]`.\n- `overrides`: Optional object keyed by `<rulebook-name>/<rule-name>`.\n- `overrides` values are either `\"off\"` to disable a rule or an object with a required `reason` (replacement block reason) and an optional `intent` (one of `hard_stop`, `use_alternative`, `scope_down`, `manual_only`, `stop_and_explain`).\n- A project override cannot target a user-scoped rule: only that override is ignored, the user rule keeps its configured state, and `rule verify` reports the diagnostic as a failure.\n- `transparent_wrappers`: Optional array of command names that transparently execute a visible child command.\n- `caffeinate`, `exec`, `nice`, `nohup`, `setsid`, `stdbuf`, `time`, and `timeout` are built-in transparent wrappers and need no configuration. Configure only other wrappers you intentionally trust, such as `\"rtk\"`.\n- Use `cc-safety-net rule wrapper add rtk` to configure RTK without manually editing `rule.json`.\n- `command_tools`: Optional array of shell tools that a plugin adds to an agent and that CC Safety Net does not know. Each entry is a tool name such as `\"ops_bash\"`, or `{ \"name\": \"ops_run_background\", \"cwd\": \"cwd\" }` when the tool takes its working directory in a named argument (otherwise `workdir`, `cwd`, or `working_directory` is read). Use `{ \"name\": \"phone_shell\", \"cwd\": false }` for a tool whose working directory is not on this machine, such as one that runs commands on a remote host: CC Safety Net reads no working-directory argument for it and checks its commands against the session directory. A call to a declared tool with a non-empty string `command` is analyzed like a built-in shell command. User and project lists merge; the user entry wins a name declared in both.\n- Built-in file tools such as `read` are already analyzed and cannot be declared; `rule verify` reports one declared by hand. A shell tool name that another agent has built in, such as `shell`, can be declared: the declaration applies to an agent that does not already analyze that name. Hermes Agent and OpenClaw pass only their own tools to CC Safety Net, so a declaration has no effect there.\n- Use `cc-safety-net rule tool add ops_bash ops_run_background` to declare tools in the user config, or add `--project` for the project config. Add `--cwd-arg <name>` to name the working-directory argument, or `--no-cwd-arg` to read none.\n\n## Rulebook Sources\n\n- Local sources are bare rulebook names such as `project-rules`; the rulebook file is `.cc-safety-net/rules/project-rules/rulebook.json`.\n- Run `cc-safety-net rule add owner/repo` to add every rulebook currently present on the repository's default branch.\n- Use `--only` to select one or more rulebooks while preserving their order: `cc-safety-net rule add owner/repo --only aws gcloud`.\n- Use `--ref` to select a branch, tag, or commit instead of the default branch: `cc-safety-net rule add owner/repo --ref v2 --only aws`.\n- GitHub sources are stored in canonical form as `owner/repo#ref/<rulebook-name>`. That form remains valid in `rule.json` and as direct CLI input.\n- GitHub refs may contain `/`-separated path segments, such as `feature/rulebook-v2`.\n- The GitHub source name, the repository directory name, and the rulebook `name` must match exactly.\n- Rulebook source strings must be unique in a config.\n\n## rulebook.json Schema\n\n```json\n{\n  \"rulebook_version\": 1,\n  \"name\": \"project-rules\",\n  \"version\": \"1.0.0\",\n  \"description\": \"Project-specific CC Safety Net rules.\",\n  \"author\": \"project\",\n  \"allowed_commands\": [\"docker\"],\n  \"rules\": [\n    {\n      \"name\": \"block-docker-system-prune\",\n      \"command\": \"docker\",\n      \"subcommand\": \"system\",\n      \"block_args\": [\"prune\"],\n      \"reason\": \"Use targeted cleanup instead.\"\n    }\n  ],\n  \"tests\": [\n    {\n      \"command\": \"docker system prune\",\n      \"expect\": \"blocked\",\n      \"rule\": \"block-docker-system-prune\"\n    },\n    {\n      \"command\": \"docker ps\",\n      \"expect\": \"allowed\"\n    }\n  ]\n}\n```\n\n### Rulebook Fields\n\n| Field | Required | Constraints |\n|-------|----------|-------------|\n| `rulebook_version` | Yes | Must be `1` or `2` |\n| `name` | Yes | `^[a-zA-Z][a-zA-Z0-9_-]{0,63}$` |\n| `version` | Yes | Non-empty string |\n| `description` | No | Free text; not type-checked at runtime |\n| `author` | No | Free text; not type-checked at runtime |\n| `allowed_commands` | Yes | Unique command names matching `^[a-zA-Z][a-zA-Z0-9_-]*$` |\n| `rules` | Yes | Array of rule objects |\n| `options_with_values` | No | `rulebook_version` 2 only. Object keyed by a rule's `command`; each value is a non-empty array of unique options that start with `-` |\n| `tests` | No | Array of fixtures |\n\n### Rule Fields\n\n| Field | Required | Constraints |\n|-------|----------|-------------|\n| `name` | Yes | Unique within the rulebook (case-insensitive); same pattern as rulebook `name` |\n| `command` | Yes | Must be listed in `allowed_commands`; basename only, not path |\n| `subcommand` | No | Same pattern as `command`; omit to match any subcommand |\n| `intent` | No | One of `hard_stop`, `use_alternative`, `scope_down`, `manual_only`, `stop_and_explain` |\n| `block_args` | Yes | Non-empty array of non-empty strings |\n| `reason` | Yes | Non-empty string, max 256 chars |\n\n### Rule Fields (`rulebook_version` 2)\n\nVersion 2 replaces `subcommand` and `block_args` with an exact-token `match` object. Version 1 rulebooks keep their fields and their behavior; a client that does not support version 2 rejects the rulebook instead of applying broader version 1 semantics.\n\n```json\n{\n  \"name\": \"block-terraform-apply-destroy\",\n  \"command\": \"terraform\",\n  \"match\": {\n    \"command_path\": [\"apply\"],\n    \"any_args\": [\"-destroy\", \"--destroy\"]\n  },\n  \"reason\": \"Review a destroy plan first with 'terraform plan -destroy'.\",\n  \"intent\": \"use_alternative\"\n}\n```\n\n| Field | Required | Constraints |\n|-------|----------|-------------|\n| `name` | Yes | Same as version 1 |\n| `command` | Yes | Same as version 1 |\n| `match.command_path` | Yes | Non-empty array of non-empty command words |\n| `match.any_args` | No | Non-empty array of unique non-empty argument tokens |\n| `match.exclude_args` | No | Non-empty array of unique non-empty argument tokens |\n| `intent` | No | Same as version 1 |\n| `reason` | Yes | Same as version 1 |\n\n### Matching Behavior (`rulebook_version` 2)\n\n- **Command**: Normalized to lowercase basename, as in version 1.\n- **Command path**: After recognized options and their values are skipped, the next command words must equal `command_path` exactly. AWS, gcloud, and Azure CLI value-taking global options are built in; Terraform's `-chdir=dir` is `=`-joined and is skipped with its own token.\n- **Options that take a value**: For any other command, declare them once in the rulebook's `options_with_values`, such as `\"options_with_values\": { \"kubectl\": [\"-n\", \"--namespace\", \"--context\"] }`. The token after a declared option is read as its value for every rule of that command, so `kubectl -n payments delete pod api` matches `\"command_path\": [\"delete\"]`. Declared options add to the built-in ones.\n- **Unrecognized options**: A token starting with `-` that is neither built in nor declared is skipped without consuming a value, so a value-taking option with a separate value (`--newflag value`) makes the rule miss. This fails open deliberately; declare the option to close the gap. A client older than this key ignores it and keeps missing those commands; it also refuses to add or update a rulebook whose `blocked` fixture depends on a declared option, because that fixture fails there.\n- **`any_args`**: At least one listed token must appear literally among the arguments.\n- **`exclude_args`**: Any listed token appearing literally among the arguments prevents the match, which is how a safe preview such as `aws s3 rm --dryrun` stays allowed.\n- **No short-option expansion**: Arguments compare as exact tokens, so list every accepted spelling (`\"-destroy\"` and `\"--destroy\"`).\n- **Literal and case-sensitive**: No regex, glob, or substring matching. The first matching rule wins.\n- Release channels are separate rules: `gcloud beta compute instances delete` needs its own `command_path`.\n\n### Test Fixture Fields\n\n| Field | Required | Constraints |\n|-------|----------|-------------|\n| `command` | Yes | Non-empty shell command string |\n| `expect` | Yes | `\"blocked\"` or `\"allowed\"` |\n| `rule` | Required for blocked fixtures | Rule name expected to block the command |\n\nFixtures are optional documentation of intended behavior. Version 1 fixtures are shape-validated only. Version 2 fixtures are evaluated when a source is fetched by `rule add` or `rule update`, and by `rule verify`; a failing fixture rejects that source before it is written. Each fixture is read the way the hook reads a command, against this rulebook's rules only, so a wrapped spelling such as `sudo docker system prune`, `env FOO=1 docker system prune`, or `bash -c 'docker system prune'` is a valid `blocked` fixture. Built-in rules that can be turned off are not applied. A `blocked` fixture that another rule blocks first fails and names that rule; an `allowed` fixture fails only when one of this rulebook's rules matches. Wrappers from `transparent_wrappers` are not applied, because a rulebook must verify the same for every consumer. For the same reason no file is read: a fixture that runs a script by path, such as `bash deploy.sh`, is judged on its command line alone. Loading a rulebook does not re-evaluate fixtures. CC Safety Net never executes fixture commands; they are analyzer inputs only.\n\n## Matching Behavior\n\nThe subcommand, argument, and option rules below describe `rulebook_version` 1 rules; version 2 rules match as described in Matching Behavior (`rulebook_version` 2). Execution order and transparent wrappers apply to both.\n\n- **Command**: Normalized to lowercase basename with any trailing `.exe` removed (`/usr/bin/git` → `git`).\n- **Subcommand**: The first command token after recognized Git and Docker global options and their values; `--` ends option parsing. An unrecognized option without `=` may consume the following token as its value.\n- **Arguments**: Each `block_args` value is compared literally against every command token, including expanded short options. The command is blocked if **any** item matches.\n- **Short options**: Expanded (`-Ap` matches `-A`).\n- **Long options**: Exact match (`--all-files` does not match `--all`).\n- **Execution order**: Built-in rules first, then custom rulebooks. Custom rules only add restrictions.\n- **Transparent wrappers**: A configured wrapper such as `rtk` lets `rtk git commit` be analyzed as `git commit` only when `git` is protected by built-in analyzers or active custom rules. `rtk -- git commit` is also supported.\n\n## Workflow\n\n1. Run `cc-safety-net rule init` or create `rule.json` manually.\n2. Optionally run `cc-safety-net rule init --example` to create an inactive example rulebook.\n3. Use `cc-safety-net rule wrapper add rtk` for trusted transparent wrappers.\n4. Run `cc-safety-net rule add <source>` after creating or choosing a rulebook source; add `--only <rulebook...>` or `--ref <ref>` for repository selection. The command adds the selected sources and syncs them.\n5. Edit a local rulebook whenever you like: the edit is enforced on the next command, so there is nothing to run afterwards.\n6. Run `cc-safety-net rule update [source]` to re-fetch remote sources and rewrite the vendored copies; the command prints what changed. A source with an ordinary update failure keeps its vendored copy while the other selected sources still update. Resource-limit failures remain fatal for the whole update.\n7. Run `cc-safety-net rule verify` to validate config, local rulebooks, and shareable GitHub-source rulebook directories in the current repository (it does not fetch remote content).\n8. Run `cc-safety-net rule list` to inspect active rulebooks and transparent wrappers.\n\nA missing or invalid rulebook file makes that source inactive, and an unreadable or invalid `rule.json` makes every source in its scope inactive. Inactive sources stop applying their rules while other custom rules and all built-in protections stay active. Fix the file named in the diagnostic, or run `cc-safety-net rule update` when a remote source has not been vendored yet. Run `cc-safety-net status` to see degraded sources.\n";function _o(A,M){if(!A.ok){qu(A);return}Uu(A,M)}function Mu(A,M,z){if(A.ok)console.log(z);if(!A.add){_o(A,`Added rulebook source: ${M}`);return}if(!A.ok){qu(A);return}if(A.add.added.length>0)console.log(`Added ${A.add.added.length} ${A.add.added.length===1?"rulebook":"rulebooks"} from ${A.add.source} at ${A.add.ref}:`),A.add.added.forEach((X)=>{console.log(`  - ${X}`)});if(A.add.alreadyConfigured.length>0)console.log(`Rulebooks already configured from ${A.add.source} at ${A.add.ref}: ${A.add.alreadyConfigured.join(", ")}`);if(A.add.commits.length>0)console.log(`Vendored at ${A.add.commits.map((X)=>X.slice(0,7)).join(", ")}.`);Uu(A,"Rule config updated.")}function Uu(A,M){for(let z of A.changes??[])console.log(z);console.log(M),console.log(""),ab(A.entries)}function ab(A){if(A.length===0){console.log("Active rulebooks: (none)");return}console.log(`Active rulebooks (${A.length}):`);for(let M of A)console.log(`  - ${M.name} ${M.version} (${lb(M.ruleCount)})`),console.log(`    Source: ${M.spec}`)}function lb(A){return`${A} ${A===1?"rule":"rules"}`}function Bu(A){Bn("Active sources",A.rulebooks,(M)=>[`[${M.source}] ${M.name} ${M.version}`,`  Source: ${M.spec}`]),Bn("Active rules",A.rules,(M)=>[`[${db(A,M.name)}] ${M.name}`,...cb(M),`  Reason: ${M.reason}`]),Bn("Disabled rules",Hu(A,"off"),(M)=>[M.key]),Bn("Reason overrides",Hu(A,"reason"),(M)=>[M.key,`  Reason: ${M.value.reason}`]),Bn("Transparent wrappers",A.transparent_wrappers,(M)=>[M]),Bn("Issues",A.errors,(M)=>[M]),Bn("Warnings",A.warnings,(M)=>[M])}function Gu(A){Bn("Command tools",A,(M)=>typeof M.tool==="string"?[`[${M.scope}] ${M.tool}`]:[`[${M.scope}] ${M.tool.name}`,...M.tool.cwd===void 0?[]:[`  Cwd argument: ${M.tool.cwd===!1?"none":M.tool.cwd}`]])}function Bn(A,M,z){if(M.length===0){console.log(`${A}: (none)`);return}console.log(`${A} (${M.length}):`);for(let X of M){let[ee,...te]=z(X);console.log(`  - ${ee}`);for(let se of te)console.log(`    ${se}`)}}function cb(A){if(!A.match)return[`  Command: ${A.subcommand?`${A.command} ${A.subcommand}`:A.command}`,`  Block args: ${A.block_args.join(", ")}`];return[`  Command: ${[A.command,...A.match.command_path].join(" ")}`,...A.match.any_args?[`  Any args: ${A.match.any_args.join(", ")}`]:[],...A.match.exclude_args?[`  Exclude args: ${A.match.exclude_args.join(", ")}`]:[]]}function db(A,M){return A.rulebooks.find((z)=>z.rules.includes(M))?.source??"project"}function Hu(A,M){return Object.entries({...A.userConfig?.overrides,...A.projectConfig?.overrides}).filter((z)=>{if(M==="off")return z[1]==="off";return!!z[1]&&typeof z[1]==="object"}).map(([z,X])=>({key:z,value:X}))}function qu(A){for(let M of A.errors)console.error(M)}import{dirname as mp,join as jo}from"node:path";import{join as Di,resolve as kb}from"node:path";function Rr(A){let M=f(A);if(M.errors.length>0)return{ok:!1,result:{ok:!1,errors:M.errors,entries:[]}};return{ok:!0,config:M.config??pe}}function Vu(A){mn(A,pe)}function zu(A){mn(A,{rulebook_version:1,name:"example-rules",version:"1.0.0",description:"Project-specific CC Safety Net rules.",author:"project",allowed_commands:["docker"],rules:[{name:"block-docker-system-prune",command:"docker",subcommand:"system",block_args:["prune"],reason:"Use targeted cleanup instead."}],tests:[{command:"docker system prune",expect:"blocked",rule:"block-docker-system-prune"}]})}import{dirname as Oo}from"node:path";var Ku="custom.";function Io(A){if(A.rulebook_version!==2)return[];let M={effectiveCapabilities:k({},new Map).capabilities,environment:Rt(),protectedGitMetadata:null,policySnapshot:ye({rules:A.rules.map((z)=>({name:z.name,command:z.command,block_args:[],match:z.match,options_with_values:Ve(A,z.command),reason:z.reason,intent:z.intent})),transparentWrappers:[],heredocDataWrappers:[],commandTools:[],safety:{level:"standard"},worktreeMode:!1,destructiveCommandProtectionEnabled:!1,destructiveCommandRuleOverrides:{},destructiveCommandAllowPaths:[],secretProtection:{enabled:!1,disabledRules:[],denyPaths:[],allowPaths:[]}})};return(A.tests??[]).flatMap((z,X)=>{let ee=tt(()=>et(z.command,M),z.command).decision?.ruleId,te=ee?.startsWith(Ku)?ee.slice(Ku.length):void 0;if(z.expect==="blocked"){if(te===z.rule)return[];let se=ee?`"${te??ee}" matched first`:"no rule matched";return[`tests[${X}]: expected "${z.rule}" to block "${z.command}" but ${se}`]}return te?[`tests[${X}]: expected "${z.command}" to be allowed but "${te}" matched`]:[]})}var To=Object.freeze({concurrency:4,maxRequests:131,maxResponseBytes:67108864});function $o(A={}){return{requests:0,responseBytes:0,maxRequests:A.maxRequests??To.maxRequests,maxResponseBytes:A.maxResponseBytes??To.maxResponseBytes}}function On(A){return{controller:new AbortController,budget:$o(),resolveUrl:A}}function Ju(A){return A instanceof Error&&A.message==="Rule synchronization exceeds CC Safety Net's safe resource limits."}function Wu(A){if(A.requests>=A.maxRequests)throw Error("Rule synchronization exceeds CC Safety Net's safe resource limits.");A.requests++}function Yu(A,M){if(M>A.maxResponseBytes-A.responseBytes)throw A.responseBytes+=M,Error("Rule synchronization exceeds CC Safety Net's safe resource limits.");A.responseBytes+=M}var Qu=Object.freeze({timeoutMs:15000,metadataBytes:524288,commitBytes:262144,treeBytes:16777216,rawBytes:4194304});async function Zu(A,M,z=R(Oo(Oo(M)),"rules policy"),X=On()){if(_(A))return mb(A,X);return fb(A,M,z)}async function ep(A,M,z,X,ee,te){if(!_(A))return Zu(A,M,z,X);let se=ee?null:ub(A,M,z);if(se)return se;if(!ee&&!te)throw Error(`${A} is not vendored; run rule update ${A} to vendor it`);return Zu(A,M,z,X)}function ub(A,M,z=R(Oo(Oo(M)),"rules policy")){let X=F(A),ee=j(M,X.name),te=r(i(z,ee));if(te===null)return null;let se=me($i(te,`Invalid rulebook ${ee}.`));if(se.name!==X.name)throw Error(`rulebook name "${se.name}" in ${ee} must match "${X.name}"`);return{spec:A,rulebook:se,content:te}}async function np(A,M={}){if(!ne(A))throw Error(`Invalid GitHub repository source: ${A}`);let[z,X]=A.split("/");if(!z||!X)throw Error(`Invalid GitHub repository source: ${A}`);if(M.ref!==void 0&&!ue(M.ref))throw Error(`GitHub rulebook refs must use valid path segments: ${M.ref}`);let ee=M.operation??On(),te=M.ref??await pb(z,X,A,ee),se=await rp(z,X,te,A,ee),ce=await Do(`https://api.github.com/repos/${z}/${X}/git/trees/${se}?recursive=1`,"tree",ee),ge=ce.response;if(!ge.ok)throw Error(`Failed to inspect ${A}: GitHub tree returned ${ge.status}`);let ve=JSON.parse(ce.content);if(!Array.isArray(ve?.tree))throw Error(`Failed to inspect ${A}: unexpected GitHub tree response`);let xe=ve.tree,Se=[...new Set(xe.flatMap((De)=>{if(!De||typeof De!=="object")return[];let Oe=De;if(Oe.type!=="blob"||typeof Oe.path!=="string")return[];let Ie=Oe.path.match(Pt);return Ie?.[1]?[Ie[1]]:[]}))].sort();if(Se.length===0)throw Error(`No rulebooks found in ${A} under ${ke}/`);return{source:A,owner:z,repo:X,ref:te,commit:se,names:Se}}async function pb(A,M,z,X){let ee=await Do(`https://api.github.com/repos/${A}/${M}`,"metadata",X),te=ee.response;if(!te.ok)throw Error(`Failed to inspect ${z}: GitHub returned ${te.status}`);let ce=JSON.parse(ee.content)?.default_branch;if(typeof ce!=="string"||ce==="")throw Error(`Failed to inspect ${z}: missing default branch`);if(!ue(ce))throw Error(`GitHub returned an invalid default branch: ${ce}`);return ce}function fb(A,M,z){It(A);let X=j(M,A),ee=r(i(z,X));if(ee===null)throw Error(`Rulebook source not found: ${A}`);let te=tp($i(ee,"Invalid local rulebook source."));if(te.name!==A)throw Error(`rulebook name "${te.name}" must match local source "${A}"`);return{spec:A,rulebook:te,content:ee}}async function mb(A,M){let z=F(A),X=await rp(z.owner,z.repo,z.ref,A,M),ee=await Do(`https://raw.githubusercontent.com/${z.owner}/${z.repo}/${X}/${z.path}`,"raw",M),te=ee.response;if(!te.ok)throw Error(`Failed to fetch ${A}: GitHub raw returned ${te.status}`);let se=ee.content,ce=tp($i(se,"Invalid GitHub rulebook response."));if(ce.name!==z.name)throw Error(`rulebook name "${ce.name}" must match GitHub source "${z.name}"`);return{spec:A,rulebook:ce,content:se}}function tp(A){let M=me(A),z=Io(M);if(z.length>0)throw Error(z.join("; "));return M}function $i(A,M){try{return JSON.parse(A)}catch{throw Error(M)}}async function rp(A,M,z,X,ee){let te=await Do(`https://api.github.com/repos/${A}/${M}/commits/${encodeURIComponent(z)}`,"commit",ee),se=te.response;if(!se.ok)throw Error(`Failed to resolve ${X}: GitHub returned ${se.status}`);let ce=JSON.parse(te.content);if(typeof ce?.sha!=="string"||ce.sha==="")throw Error(`Failed to resolve commit for ${X}`);return ce.sha}async function gb(A,M,z={}){if(z.signal?.aborted)throw z.signal.reason;let X=z.budget??$o(),ee=new AbortController,te=()=>ee.abort(z.signal?.reason);z.signal?.addEventListener("abort",te,{once:!0});let se=!1,ce=setTimeout(()=>{if(ee.signal.aborted)return;se=!0,ee.abort()},z.timeoutMs??Qu.timeoutMs);try{if(z.signal?.aborted)throw z.signal.reason;Wu(X);let ge=await fetch(A,{signal:ee.signal,redirect:"error"});if(!ge.ok)return op(ge),{response:ge,content:""};return{response:ge,content:await hb(ge,M,X,()=>ee.abort())}}catch(ge){if(se)throw Error("GitHub request timed out",{cause:ge});if(z.signal?.aborted)throw z.signal.reason;throw ge}finally{clearTimeout(ce),z.signal?.removeEventListener("abort",te)}}function Do(A,M,z){return gb(z.resolveUrl?.(A)??A,M,{budget:z.budget,signal:z.controller.signal})}async function hb(A,M,z=$o(),X){let ee=Qu[`${M}Bytes`],te=Number(A.headers.get("content-length"));if(Number.isFinite(te)&&te>ee)throw op(A),Error(`GitHub ${M} response exceeds ${ee} bytes`);if(!A.body)return"";let se=A.body.getReader(),ce=[],ge=0;while(!0){let ve=await se.read();if(ve.done)break;try{Yu(z,ve.value.byteLength)}catch(xe){throw X?.(),Xu(se),xe}if(ge+=ve.value.byteLength,ge>ee)throw X?.(),Xu(se),Error(`GitHub ${M} response exceeds ${ee} bytes`);ce.push(Buffer.from(ve.value))}return Buffer.concat(ce,ge).toString("utf-8")}function op(A){if(!A.body)return;sp(()=>A.body?.cancel())}function Xu(A){sp(()=>A.cancel())}function sp(A){try{Promise.resolve(A()).catch(()=>{})}catch{}}var yb=/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)#(.+)$/;function ip(A,M){let z=cp(A.rules,M);if(z.length>0)return{ok:!0,specs:z};return lp(A.rules,M)}function ap(A,M){let z=cp(A,M);if(z.length>0)return{ok:!0,specs:z};let X=bb(A,M);if(X.length>0)return{ok:!0,specs:X};let ee=wb(A,M);if(!ee.ok)return ee;if(ee.specs.length>0)return{ok:!0,specs:ee.specs};return lp(A,M)}function lp(A,M){let z=A.filter((X)=>Oi(X)?.name===M);if(z.length===1)return{ok:!0,specs:z};return vb(M,z)}function vb(A,M){return{ok:!1,result:{ok:!1,errors:M.length===0?[`No configured rulebook matches ${A}`]:[`Ambiguous rulebook match ${A}: ${M.join(", ")}`],entries:[]}}}function cp(A,M){return A.filter((z)=>z===M)}function bb(A,M){let z=M.match(yb),X=z?.[1],ee=z?.[2],te=z?.[3];if(!X||!ee||!te||!ue(te))return[];return dp(A,(se)=>se.owner===X&&se.repo===ee&&se.ref===te)}function wb(A,M){if(!ne(M))return{ok:!0,specs:[]};let[z,X]=M.split("/"),ee=dp(A,(se)=>se.owner===z&&se.repo===X);if(new Set(ee.map((se)=>Oi(se)?.ref).filter((se)=>!!se)).size<2)return{ok:!0,specs:ee};return{ok:!1,result:{ok:!1,errors:[`Multiple refs are configured for ${M}. Use an explicit ref:`,`  cc-safety-net rule remove ${M}#<ref>`],entries:[]}}}function Oi(A){try{return F(A)}catch{return null}}function dp(A,M){return A.filter((z)=>{let X=Oi(z);return X?M(X):!1})}async function Lo(A,M={}){return Cb(A,M,await No(A,M,On()))}function Cb(A,M,z){if(!z.ok)return z;let X=fn(A,M),ee=[...new Set(J(X.configPath,X.filesystemScope))];if(ee.length===0)return z;return{ok:!1,errors:ee,entries:z.entries}}async function No(A,M,z,X={},ee=new Set,te=new Set){try{let se=fn(A,M),ce=Rr(se.configTarget);if(!ce.ok)return ce.result;let ge=ce.config,ve=M.only?ip(ge,M.only):{ok:!0,specs:ge.rules};if(!ve.ok)return ve.result;let xe=new Set([...M.refresh?ve.specs:[],...ee]),Se=(Ge)=>ep(Ge,se.configDir,se.filesystemScope,z,xe.has(Ge),!M.refresh||xe.has(Ge)),De=await $b(ge.rules,M.refresh?(Ge)=>Se(Ge).then((tn)=>({ok:!0,item:tn})).catch((tn)=>{if(Ju(tn))throw tn;return{ok:!1,spec:Ge,message:tn instanceof Error?tn.message:String(tn)}}):async(Ge)=>({ok:!0,item:await Se(Ge)}),z),Oe=De.filter((Ge)=>!Ge.ok),Ie=De.filter((Ge)=>Ge.ok).map((Ge)=>Ge.item),Ne=Ie.flatMap((Ge)=>xb(Ge,ge.rules)),Le=Ie.flatMap((Ge)=>Sb(Ge,te,se)),Ze=new Set([...Ne,...Le].map((Ge)=>Ge.spec)),Me=[...Oe,...Ne,...Le],nn=[],on=Rb(nn,()=>Ie.flatMap((Ge)=>Ze.has(Ge.spec)||Me.length>0&&te.has(Ge.spec)?[]:Pb(Ge,se,X,nn)));return{ok:Me.length===0,errors:Me.map((Ge)=>`Failed to update ${Ge.spec}: ${Ge.message}`),entries:Ie.map(Ab),changes:on}}catch(se){return Ar(se)}}function xb(A,M){if(!_(A.spec))return[];let z=Ke(A.spec),X=M.filter((ee)=>ee!==A.spec&&Ke(ee).toLowerCase()===z.toLowerCase());if(X.length===0)return[];return[{ok:!1,spec:A.spec,message:`rulebook name "${z}" is also claimed by ${X.join(", ")}; rename one of them`}]}function Sb(A,M,z){if(!M.has(A.spec)||!_(A.spec))return[];let X=j(z.configDir,A.rulebook.name),ee=r(i(z.filesystemScope,X));if(ee===null||ee===A.content)return[];return[{ok:!1,spec:A.spec,message:`${X} already exists and no configured source claims it; remove or rename the file, then re-run rule add`}]}function Pb(A,M,z,X){if(!_(A.spec))return[];let ee=j(M.configDir,A.rulebook.name),te=i(M.filesystemScope,ee),se=r(te);if(se===A.content)return[];return X?.push({target:te,previous:se}),v(te,A.content,void 0,z._testAfterPolicyRename),Eb(A,se)}function Rb(A,M){try{return M()}catch(z){for(let X of[...A].reverse()){if(X.previous===null){V(X.target);continue}v(X.target,X.previous)}throw z}}function Eb(A,M){if(M===null)return[`Vendored ${A.spec} (${A.rulebook.version})`];let z=Pe(M),X="problem"in z?null:z.rulebook,ee=new Map(X?.rules.map((se)=>[se.name,JSON.stringify(se)])??[]),te=new Set(A.rulebook.rules.map((se)=>se.name));return[`Updated ${A.spec} (${X?.version??"unreadable"} -> ${A.rulebook.version})`,...[...te].filter((se)=>!ee.has(se)).map((se)=>`  + ${se}`),...[...ee.keys()].filter((se)=>!te.has(se)).map((se)=>`  - ${se}`),...A.rulebook.rules.filter((se)=>{let ce=ee.get(se.name);return ce!==void 0&&ce!==JSON.stringify(se)}).map((se)=>`  ~ ${se.name}`)]}function Ab(A){return{spec:A.spec,name:A.rulebook.name,version:A.rulebook.version,ruleCount:A.rulebook.rules.length}}async function up(A,M,z={}){return _b(A,M,z,On())}async function _b(A,M,z,X,ee={}){let te=null,se=!1;try{let ce=fn(A,z),ge=r(ce.configTarget);te={target:ce.configTarget,content:ge};let ve=Rr(ce.configTarget);if(!ve.ok)return ve.result;let xe=ve.config,Se=ne(M)?await np(M,{ref:z.ref,operation:X}):null,De=Se?Ib(Se,z.rulebooks):[],Oe=Se?De.map((Me)=>Tb(xe.rules,Se,Me)??`${M}#${Se.ref}/${Me}`):[M],Ie=Oe.filter((Me)=>!xe.rules.includes(Me)),Ne=[...xe.rules,...Ie];if(Ne.length>Re)return Ob();if(Ne.length!==xe.rules.length)se=!0,mn(ce.configTarget,{...xe,rules:Ne},void 0,ee._testAfterPolicyRename);let Le=await No(A,z,X,ee,new Set(Ie),new Set(Ie));if(!Le.ok)Er(ce.configTarget,ge);if(!Le.ok||!Se)return Le;let Ze=De.filter((Me,nn)=>Ie.includes(Oe[nn]??""));return{...Le,add:{source:M,ref:Se.ref,selected:De,added:Ze,alreadyConfigured:De.filter((Me)=>!Ze.includes(Me)),commits:Ie.length>0?[Se.commit]:[]}}}catch(ce){if(se&&te)try{Er(te.target,te.content)}catch(ge){return Ar(ge)}return Ar(ce)}}function Ib(A,M){let z=M?[...new Set(M)]:A.names,X=z.filter((ee)=>!A.names.includes(ee));if(X.length>0)throw Error(`Rulebooks not found in ${A.source} at ${A.ref}: ${X.join(", ")}
Available rulebooks: ${A.names.join(", ")}`);return z}function Tb(A,M,z){let X=`${M.source}#${M.ref}/${z}`;if(A.includes(X))return X;let ee=`${M.source}#${M.commit}/${z}`;return A.find((te)=>te===ee)}async function $b(A,M,z=On()){if(A.length>Re)throw Error(_e);let X=[],ee=0,te,se=Array.from({length:Math.min(A.length,To.concurrency)},async()=>{while(!te){let ce=ee;if(ce>=A.length)return;ee++;try{X[ce]=await M(A[ce],ce,z.controller.signal)}catch(ge){if(!te)te={value:ge},ee=A.length,z.controller.abort(ge);return}}});if(await Promise.all(se),te)throw te.value;return X}function Ob(){return{ok:!1,errors:[_e],entries:[]}}async function pp(A,M,z={}){try{return await Db(A,M,z,{})}catch(X){return Ar(X)}}async function Db(A,M,z,X){let ee=fn(A,z),te=f(ee.configTarget);if(te.errors.length>0)return{ok:!1,errors:te.errors,entries:[]};if(!te.config)return{ok:!1,errors:[`No config found at ${ee.configPath}`],entries:[]};let se=ap(te.config.rules,M);if(!se.ok)return se.result;let ce=z.deleteSource?Nb(ee.configDir,se.specs,ee.filesystemScope):{ok:!0,dirs:[]};if(!ce.ok)return ce.result;let ge=r(ee.configTarget);if(ge===null)return Ar(Error("Rules config is unavailable."));try{mn(ee.configTarget,{...te.config,rules:te.config.rules.filter((Se)=>!se.specs.includes(Se))},void 0,X._testAfterPolicyRename)}catch(Se){throw Er(ee.configTarget,ge),Se}let ve=await No(A,z,On(),X);if(!ve.ok)return Er(ee.configTarget,ge),ve;let xe=Lb(ce.dirs,X,ee.filesystemScope);if(!xe.ok){Er(ee.configTarget,ge);let Se=await No(A,z,On(),X);if(!Se.ok)return{ok:!1,errors:[...xe.result.errors,...Se.errors],entries:Se.entries};return xe.result}return ve}function Nb(A,M,z){let X=M.flatMap((ce)=>m.test(ce)?[]:["--delete-source can only delete local rulebook sources"]),ee=M.map((ce)=>Di(A,ce)),te=X.length>0?[]:ee.flatMap((ce)=>fp(ce,z)),se=[...X,...te];return se.length>0?{ok:!1,result:{ok:!1,errors:se,entries:[]}}:{ok:!0,dirs:ee}}function fp(A,M){let z=kb(A),X=i(M,z),ee=Ce(X);if(!ee)return[`Local rulebook source directory not found: ${A}`];let te=ee.find((se)=>se.name==="rulebook.json");if(!te)return[`Local rulebook source directory is missing rulebook.json: ${A}`];if(te.kind!=="file")throw new o(M.label);if(r(i(M,Di(z,"rulebook.json"))),ee.length>1)return[`Local rulebook source directory contains extra files: ${A}. delete manually if you really want to remove the directory.`];return[]}function Lb(A,M,z){let X=A.flatMap((ee)=>{try{if(!Ce(i(z,ee)))return[];let te=fp(ee,z);if(te.length>0)return te;return jb(ee,M,z),[]}catch(te){return[`Failed to delete local rulebook source ${ee}: ${te instanceof Error?te.message:String(te)}`]}});return X.length>0?{ok:!1,result:{ok:!1,errors:X,entries:[]}}:{ok:!0}}function jb(A,M,z){if(M._testDeleteLocalSourceDir){M._testDeleteLocalSourceDir(A);return}V(i(z,Di(A,Ee))),Tt(i(z,A))}function Er(A,M){if(M===null){V(A);return}v(A,M)}function Ar(A){return{ok:!1,errors:[A instanceof Error?A.message:String(A)],entries:[]}}var Fb=".safety-net.json",Hb="~/.cc-safety-net/config.json";async function yp(A,M){let z=N(A,{cwd:M.cwd});if(z)console.log(`Skipped the project scope: ${O(M.cwd)} is the user rule config, not a project rule config`);return[z||await gp(A,{legacyPath:Lt(M.cwd),configPath:O(M.cwd),defaultRulebookName:"project-rules",migratedFrom:Fb,cleanup:M.cleanup,syncOptions:{cwd:M.cwd}}),await gp(A,{legacyPath:jt(A),configPath:q(A),defaultRulebookName:"user-rules",migratedFrom:Hb,cleanup:M.cleanup,syncOptions:{cwd:M.cwd,global:!0}})].every((ee)=>ee)?0:1}async function gp(A,M){let z=fn(A,M.syncOptions),X=i(z.filesystemScope,M.legacyPath),ee=r(X);if(ee===null)return console.log(`No legacy config found at ${M.legacyPath}`),!0;let te=Ub(ee);if(!te.ok){for(let Oe of te.errors)console.error(Oe);return!1}let se=f(z.configTarget);if(se.errors.length>0){for(let Oe of se.errors)console.error(Oe);return!1}let ce=se.config??pe,ge=Bb(mp(M.configPath),ce.rules,M.defaultRulebookName,M.migratedFrom,z.filesystemScope),ve=jo(mp(M.configPath),ge,"rulebook.json"),xe=i(z.filesystemScope,ve),Se=[hp(z.configTarget),hp(xe)],De=await Mb(A,M,z.configTarget,xe,ge,te.config.rules,{...ce,rules:ce.rules.includes(ge)?ce.rules:[...ce.rules,ge]});if(!De.ok){Vb(Se);for(let Oe of De.errors)console.error(Oe);return!1}if(!M.cleanup)return console.log(`Migrated legacy config at ${M.legacyPath}. Legacy file is no longer used.`),!0;if(!qb(z.configTarget,xe,ge,M.migratedFrom,te.config.rules))return console.error(`Migration cleanup verification failed for ${M.legacyPath}`),!1;return V(X),console.log(`Deleted legacy config at ${M.legacyPath}`),!0}async function Mb(A,M,z,X,ee,te,se){try{return mn(z,se),mn(X,Gb(ee,M.migratedFrom,te)),await Lo(A,M.syncOptions)}catch(ce){return{ok:!1,errors:[ce instanceof Error?ce.message:String(ce)]}}}function Ub(A){try{let M=JSON.parse(A),z=Wo(M);if(z.errors.length>0)return{ok:!1,errors:z.errors};return{ok:!0,config:{version:1,rules:M.rules??[]}}}catch{return{ok:!1,errors:["Invalid JSON"]}}}function Bb(A,M,z,X,ee){let te=M.find((se)=>zb(i(ee,jo(A,se,"rulebook.json")))===X);if(te)return te;if(r(i(ee,jo(A,z,"rulebook.json")))===null)return z;for(let se=2;;se++){let ce=`${z}-${se}`;if(r(i(ee,jo(A,ce,"rulebook.json")))===null)return ce}}function Gb(A,M,z){return{rulebook_version:1,name:A,version:"1.0.0",description:"Migrated CC Safety Net rules.",author:"project",migrated_from:M,allowed_commands:[...new Set(z.map((X)=>X.command))],rules:z,tests:z.map((X)=>({command:[X.command,X.subcommand,X.block_args[0]].filter(Boolean).join(" "),expect:"blocked",rule:X.name}))}}function qb(A,M,z,X,ee){if(!f(A).config?.rules.includes(z))return!1;try{let se=r(M);if(se===null)return!1;let ce=JSON.parse(se);return ce.migrated_from===X&&JSON.stringify(ce.rules)===JSON.stringify(ee)}catch{return!1}}function hp(A){return{target:A,content:r(A)}}function Vb(A){for(let M of A){if(M.content===null){V(M.target);continue}v(M.target,M.content)}}function zb(A){let M=r(A);if(M===null)return null;try{let z=JSON.parse(M);return typeof z.migrated_from==="string"?z.migrated_from:null}catch{return null}}import{mkdir as Kb,readFile as Jb,writeFile as Wb}from"node:fs/promises";import{dirname as Yb,join as Zb}from"node:path";var Xb=86400000,Qb=604800000;async function bp(A,M=Date.now()){if(A.env.get("CC_SAFETY_NET_NO_UPDATE_CHECK"))return null;let z=at(A);if(!z)return null;let X=Zb(z,".cc-safety-net","update-check.json"),ee=await ew(X,M);if(!ee.lastCheck||M-ee.lastCheck>Xb){let ce=await Ln();if(ee.lastCheck=M,ce.latestVersion)ee.latestVersion=ce.latestVersion;if(!await vp(X,ee))return null;if(ce.error)return null}let te=ee.latestVersion,se=an();if(!te||!ns(te,se))return null;if(ee.notifiedVersion===te&&ee.notifiedAt!==void 0&&M-ee.notifiedAt<Qb)return null;if(ee.notifiedVersion=te,ee.notifiedAt=M,!await vp(X,ee))return null;return`UPDATE_AVAILABLE: cc-safety-net v${te} is available (running v${se}). Ask the user once whether to run \`npx -y cc-safety-net@latest update\`; continue the current task either way and do not raise this again.`}async function ew(A,M){let z=await Jb(A,"utf8").then((te)=>JSON.parse(te)).catch(()=>{return});if(!z||typeof z!=="object"||Array.isArray(z))return{};let X=z,ee=(te)=>typeof te==="number"&&Number.isFinite(te)&&te<=M?te:void 0;return{lastCheck:ee(X.lastCheck),latestVersion:typeof X.latestVersion==="string"?X.latestVersion:void 0,notifiedVersion:typeof X.notifiedVersion==="string"?X.notifiedVersion:void 0,notifiedAt:ee(X.notifiedAt)}}async function vp(A,M){return Kb(Yb(A),{recursive:!0,mode:448}).then(()=>Wb(A,JSON.stringify(M),{mode:384})).then(()=>!0).catch(()=>!1)}import{join as nw,resolve as Ni}from"node:path";function Fo(A){if(C(A)!=="unknown")return`"${A}" is a built-in file tool, and is already analyzed. Built-in tools cannot be declared.`;return}var kp="CC Safety Net Config",tw="═".repeat(kp.length),rw="https://raw.githubusercontent.com/kenryu42/cc-safety-net/main/assets/cc-safety-net.schema.json",ow=new Set(["rule.json","rule.lock","cache"]);function Cp(A,M={}){try{return sw(A,M)}catch(z){if(z instanceof o)return console.error(z.message),1;throw z}}function sw(A,M){let z=M.cwd??process.cwd(),X=re(A,{cwd:z}),ee=jt(A),te=Lt(z),se=Ni(z,ke),ce=i(X.userScope,ee),ge=i(X.projectScope,te),ve=!1,xe=!1,Se=[],De=[],Oe=iw(i(X.projectScope,se));if(lw(),r(X.userConfigTarget)!==null){let Ie=Nn(X.userConfigTarget);if(Ie.errors.push(...J(X.userConfigPath,X.userScope),...wp(X.userConfigTarget)),Se.push({scope:"User",path:X.userConfigPath,result:Ie,schema:"rules",target:X.userConfigTarget}),Ie.errors.length>0)ve=!0}if(r(ce)!==null)if(xe=!0,r(X.userConfigTarget)!==null)De.push(Ho("user","cleanup"));else{let Ie=Yo(ce);if(Se.push({scope:"User",path:ee,result:Ie,schema:"legacy",inactive:!0,target:ce}),De.push(Ho("user",Ie.errors.length>0?"fix-or-delete":"migrate")),Ie.errors.length>0)ve=!0}if(r(X.projectConfigTarget)!==null){let Ie=Nn(X.projectConfigTarget);if(Ie.errors.push(...J(X.projectConfigPath,X.projectScope),...wp(X.projectConfigTarget)),Se.push({scope:"Project",path:Ni(X.projectConfigPath),result:Ie,schema:"rules",target:X.projectConfigTarget}),Ie.errors.length>0)ve=!0;if(r(ge)!==null)xe=!0,De.push(Ho("project","cleanup"))}else if(r(ge)!==null){xe=!0,ve=!0;let Ie=Yo(ge);Se.push({scope:"Project",path:Ni(te),result:Ie,schema:"legacy",inactive:!0,target:ge}),De.push(Ho("project",Ie.errors.length>0?"fix-or-delete":"migrate"))}if(Oe?.result.errors.length)ve=!0;if(Se.length===0&&!Oe)return console.log(`
No config files found. Using built-in rules only.`),0;for(let Ie of Se)if(Ie.inactive)dw(Ie.scope,Ie.path,Ie.result);else if(Ie.result.errors.length>0)uw(Ie.scope,Ie.path,Ie.result.errors);else{if(Ie.schema==="rules"&&mw(Ie.target))console.log(`
Added $schema to ${Ie.scope.toLowerCase()} config.`);cw(Ie.scope,Ie.path,Ie.result,Ie.schema)}for(let Ie of De)console.error(`
${Fe.red(Ie)}`);if(Oe)if(Oe.result.errors.length>0)fw(Oe.path,Oe.result.errors);else pw(Oe.path,Oe.result);if(ve)return console.error(`
Config validation failed.`),1;return console.log(xe?`
Configs valid with warnings.`:`
All configs valid.`),0}function wp(A){return(f(A).config?.command_tools??[]).flatMap((M)=>Fo(typeof M==="string"?M:M.name)??[])}function Ho(A,M){let z=`legacy ${A} config`;if(M==="cleanup")return`Warning: Legacy ${A} config is no longer needed. Run \`npx -y cc-safety-net rule migrate --cleanup\` to clean it up safely.`;if(M==="migrate")return`Warning: Legacy ${A} config is ignored by CC Safety Net. Run \`npx -y cc-safety-net rule migrate\`.`;return`Warning: Legacy ${A} config is no longer supported. Fix or delete the ${z}, then run \`npx -y cc-safety-net rule migrate\`.`}function iw(A){if(Ce(A)===null)return null;let M=aw(A);if(M.ruleNames.size===0&&M.errors.length===0)return null;return{path:A.path,result:M}}function aw(A){let M=[],z=new Set,X=(Ce(A)??[]).filter((ee)=>!ow.has(ee.name)).sort((ee,te)=>ee.name.localeCompare(te.name));if(X.length===0)return{errors:M,ruleNames:z};for(let ee of X){if(!m.test(ee.name)){M.push(`rulebook directory names must match ${m}: ${ee.name}`);continue}if(ee.kind!=="directory"){M.push(`${ee.name} must be a rulebook directory`);continue}let te=i(A.scope,nw(A.path,ee.name,"rulebook.json")),se=r(te);if(se===null){M.push(`${ee.name}/rulebook.json is required`);continue}try{let ce;try{ce=JSON.parse(se)}catch{M.push(`${ee.name}/rulebook.json: invalid JSON`);continue}let ge=me(ce);if(ge.name!==ee.name){M.push(`rulebook name "${ge.name}" must match folder "${ee.name}"`);continue}let ve=Io(ge);if(ve.length>0){M.push(...ve.map((xe)=>`${ee.name}/rulebook.json: ${xe}`));continue}z.add(ee.name)}catch(ce){M.push(ce instanceof Error?`${ee.name}/rulebook.json: ${ce.message}`:`${ee.name}/rulebook.json: ${String(ce)}`)}}return{errors:M,ruleNames:z}}function lw(){console.log(kp),console.log(tw)}function cw(A,M,z,X){if(console.log(`
✓ ${A} config: ${M}`),console.log(`  Schema: ${X==="rules"?"rulebook sources":"legacy inline rules"}`),z.ruleNames.size>0){console.log(`  ${X==="rules"?"Sources":"Rules"}:`);let ee=1;for(let te of z.ruleNames)console.log(`    ${ee}. ${te}`),ee++}else console.log(`  ${X==="rules"?"Sources":"Rules"}: (none)`)}function dw(A,M,z){if(console.error(`
✗ Legacy ${A.toLowerCase()} config: ${M}`),console.error("  Schema: legacy inline rules"),console.error("  Status: ignored by CC Safety Net"),z.errors.length>0){console.error("  Errors:");let X=1;for(let ee of z.errors)for(let te of ee.split("; "))console.error(`    ${X}. ${te}`),X++;return}if(z.ruleNames.size>0){console.error("  Rules:");let X=1;for(let ee of z.ruleNames)console.error(`    ${X}. ${ee}`),X++;return}console.error("  Rules: (none)")}function uw(A,M,z){xp(`${A} config`,M,z)}function pw(A,M){console.log(`
✓ GitHub source rules: ${A}`),console.log("  Rulebooks:");let z=1;for(let X of M.ruleNames)console.log(`    ${z}. ${X}`),z++}function fw(A,M){xp("GitHub source rules",A,M)}function xp(A,M,z){console.error(`
✗ ${A}: ${M}`),console.error("  Errors:");let X=1;for(let ee of z)for(let te of ee.split("; "))console.error(`    ${X}. ${te}`),X++}function mw(A){try{let M=r(A);if(M===null)return!1;let z=JSON.parse(M);if(z.$schema)return!1;return v(A,JSON.stringify({$schema:rw,...z},null,2)),!0}catch(M){if(M instanceof o)throw M;return!1}}var Sp=new Set(["init","add","remove","update","sync","list","wrapper","tool","migrate","doc","verify"]),hw=new Set(["init","add","remove","update","sync","wrapper"]),Rp=new Set(["add","remove","list"]),yw="cc-safety-net/rulebooks";async function Ep(A,M){try{return await vw(A,M)}catch(z){if(z instanceof o)return console.error(z.message),1;throw z}}async function vw(A,M){let z=ww(M),X=z.help?bw(z.positionals):null;if(X)return Wt(X),0;if(z.errors.length>0){for(let ve of z.errors)console.error(ve);return 1}let ee=z.positionals[0];if(!ee)return Wt(Nt,console.error),1;let te=z.positionals[1],se={global:z.global},ce=process.cwd();if((ee==="tool"?z.project:!z.global&&hw.has(ee)&&!(ee==="wrapper"&&te==="list"))&&N(A,{cwd:ce}))return console.error(`${O(ce)} is the user rule config, not a project rule config; ${ee==="tool"?"drop --project":"use --global"} for the user scope, or run from a project directory`),1;if(ee==="init"){let ve=fn(A,se);xw(ve.configTarget);let xe=gw(ve.configDir,"example-rules","rulebook.json"),Se=i(ve.filesystemScope,xe);if(z.example&&r(Se)===null)zu(Se);let De=J(ve.configPath,ve.filesystemScope);for(let Oe of De)console.error(Oe);if(De.length>0)return 1;return console.log("Rule config initialized."),0}if(ee==="add"){let ve=Ap(z);if(!ve)return console.error("rule add requires a source (pass --only <rulebook...> to select from cc-safety-net/rulebooks)"),1;let xe=fn(A,se),Se=await up(A,ve,{...se,ref:z.ref,rulebooks:z.only.length>0?z.only:void 0});return Mu(Se,ve,`Scope: ${z.global?"user":"project"} (${xe.configDir})`),Se.ok?0:1}if(ee==="remove"){if(!te)return console.error("rule remove requires a source"),1;let ve=await pp(A,te,{...se,deleteSource:z.deleteSource});return _o(ve,`Removed rulebook source: ${te}`),ve.ok?0:1}if(ee==="update"){let ve=await Lo(A,{...se,only:te,refresh:!0});return _o(ve,"Rule config updated."),ve.ok?0:1}if(ee==="sync")return Xa(A,{global:z.global});if(ee==="list"){let ve=K(A,{cwd:ce});return Bu(ve),ve.errors.length>0?1:0}if(ee==="wrapper")return Sw(A,z);if(ee==="tool")return Rw(A,z,ce);if(ee==="migrate")return yp(A,{cleanup:z.cleanup,cwd:ce});if(ee==="doc"){console.log(Fu);let ve=await bp(A);if(ve)console.error(ve);return 0}if(ee==="verify")return Cp(A);return 1}function bw(A){if(A.length===0)return Nt;let M=Nt.subcommands.filter((X)=>X.usage.split(" ")[0]===A[0]);if(M.length===0)return null;if(A.length===1&&M.length>1)return{name:`rule ${A[0]}`,description:`Subcommands of rule ${A[0]}`,usage:`rule ${A[0]} <subcommand>`,subcommands:M,options:[]};let z=A.length===1?M[0]:M.find((X)=>X.usage.split(" ")[1]===A[1]);if(!z)return null;return{name:`rule ${A[0]}`,description:z.description,usage:`rule ${z.usage}`,options:A[0]==="add"?zo:[],examples:A[0]==="add"?Ko:void 0}}function ww(A){let M=dn({label:"rule",booleans:{global:["-g","--global"],project:["--project"],cleanup:["--cleanup"],deleteSource:["--delete-source"],example:["--example"],noCwdArg:["--no-cwd-arg"]},values:{ref:["--ref"],cwdArg:["--cwd-arg"]},lists:{only:["--only"]},positionals:"list"},A),z={...M.flags,ref:M.values.ref,cwdArg:M.values.cwdArg,only:M.lists.only??[],help:M.help,positionals:M.positionals,errors:M.errors};return kw(z),z}function kw(A){let[M]=A.positionals;if(M&&!Sp.has(M))A.errors.push(`Unknown rule subcommand: ${M}`);if(A.deleteSource&&M!=="remove")if(M&&Sp.has(M))A.errors.push(`Unknown option for rule ${M}: --delete-source`);else A.errors.push("--delete-source is only valid with 'rule remove'");if(A.cleanup&&M!=="migrate")A.errors.push(Dn(M,"--cleanup"));if(A.example&&M!=="init")A.errors.push(Dn(M,"--example"));if(A.ref&&M!=="add")A.errors.push(Dn(M,"--ref"));if(A.only.length>0&&M!=="add")A.errors.push(Dn(M,"--only"));let z=M==="tool"?A.positionals[1]:void 0,X=z&&Rp.has(z)?`tool ${z}`:M;if(A.project&&z!=="add"&&z!=="remove")A.errors.push(Dn(X,"--project"));if(A.cwdArg!==void 0&&z!=="add")A.errors.push(Dn(X,"--cwd-arg"));if(A.noCwdArg&&z!=="add")A.errors.push(Dn(X,"--no-cwd-arg"));if(A.noCwdArg&&A.cwdArg!==void 0&&z==="add")A.errors.push("rule tool add takes --cwd-arg or --no-cwd-arg, not both");if(M==="tool"&&A.global)A.errors.push(Dn(M,"--global"));if(M==="add")Cw(A);if(M==="migrate"){if(A.global)A.errors.push(Dn(M,"--global"));if(A.positionals.length>1)A.errors.push(`Unexpected rule migrate argument: ${A.positionals[1]}`)}else if(M==="wrapper")Pp(A,"a command");else if(M==="tool")Pp(A,"a tool name");else if(A.positionals.length>2)A.errors.push(`Unexpected rule argument: ${A.positionals[2]}`);if(M==="list"&&A.global)A.errors.push("Unknown option for rule list: --global")}function Ap(A){if(A.positionals[1])return A.positionals[1];if(A.ref||A.only.length>0)return yw;return}function Cw(A){let M=Ap(A);if(!M)return;if((A.ref||A.only.length>0)&&!ne(M)){if(A.ref)A.errors.push(`--ref can only select a ref for an owner/repo source: ${M}`);if(A.only.length>0)A.errors.push("--only can only select rulebooks from an owner/repo source");return}if(A.ref&&!ue(A.ref))A.errors.push(`--ref must use valid path segments: ${A.ref}`);let z=A.only.filter((X)=>!m.test(X));if(z.length>0)A.errors.push(`Invalid rulebook names: ${z.join(", ")}`)}function Dn(A,M){return A?`Unknown option for rule ${A}: ${M}`:`Unknown option for rule: ${M}`}function Pp(A,M){let z=A.positionals[0],X=A.positionals[1],ee=A.positionals[2];if(!X){A.errors.push(`rule ${z} requires add, remove, or list`);return}if(!Rp.has(X)){A.errors.push(`Unknown rule ${z} action: ${X}`);return}if(X==="list"){if(ee)A.errors.push(`Unexpected rule ${z} argument: ${ee}`);return}if(!ee){A.errors.push(`rule ${z} ${X} requires ${M}`);return}if(z!=="tool"&&A.positionals.length>3)A.errors.push(`Unexpected rule ${z} argument: ${A.positionals[3]}`)}function xw(A){if(r(A)===null){Vu(A);return}let M=f(A);if(!M.config)return;mn(A,M.config)}async function Sw(A,M){let z=M.positionals[1],X=M.positionals[2],ee=fn(A,{global:M.global}).configTarget;if(z==="list"){let ge=f(ee);if(ge.errors.length>0){for(let ve of ge.errors)console.error(ve);return 1}return Pw(ge.config?.transparent_wrappers??[]),0}if(!X||!T.test(X))return console.error("transparent wrapper must match command pattern"),1;if(We(X))return console.error(`reserved command "${X}" cannot be a wrapper`),1;let te=f(ee);if(te.errors.length>0){for(let ge of te.errors)console.error(ge);return 1}let se=te.config??pe,ce=z==="add"?[...new Set([...se.transparent_wrappers??[],X])]:(se.transparent_wrappers??[]).filter((ge)=>ge!==X);return mn(ee,{...se,transparent_wrappers:ce}),console.log(z==="add"?`Added transparent wrapper: ${X}`:`Removed transparent wrapper: ${X}`),0}function Pw(A){if(A.length===0){console.log("Transparent wrappers: (none)");return}console.log(`Transparent wrappers (${A.length}):`);for(let M of A)console.log(`  - ${M}`)}function Rw(A,M,z){let X=M.positionals[1],ee=[...new Set(M.positionals.slice(2))];if(X==="list")return Ew(A,z);let te=[...ee.flatMap((xe)=>{if(!ze.test(xe))return[`"${xe}" is not a tool name: ${Te}.`];let Se=X==="add"?Fo(xe):void 0;return Se?[Se]:[]}),...M.cwdArg!==void 0&&!ze.test(M.cwdArg)?[`"${M.cwdArg}" is not an argument name: ${Te}.`]:[]];if(te.length>0){for(let xe of te)console.error(Fe.red(`Error: ${xe}`));return 1}let se=fn(A,{global:!M.project}),ce=Rr(se.configTarget);if(!ce.ok){for(let xe of ce.result.errors)console.error(xe);return 1}let ge=M.noCwdArg?!1:M.cwdArg,ve=ee.reduce((xe,Se)=>{let De=ge===void 0?Se:{name:Se,cwd:ge},Oe=(Ie)=>(typeof Ie==="string"?Ie:Ie.name)===Se;if(X==="remove")return xe.filter((Ie)=>!Oe(Ie));return xe.some(Oe)?xe.map((Ie)=>Oe(Ie)?De:Ie):[...xe,De]},ce.config.command_tools??[]);mn(se.configTarget,{...ce.config,command_tools:ve});for(let xe of ee)console.log(X==="add"?`Added command tool: ${xe}${ge===void 0?"":ge===!1?" (no cwd argument)":` (cwd argument: ${ge})`}`:`Removed command tool: ${xe}`);return console.log(`Scope: ${M.project?"project":"user"} (${se.configPath})`),0}function Ew(A,M){let z=(N(A,{cwd:M})?["user"]:["user","project"]).map((ee)=>{let te=fn(A,{global:ee==="user"});return{scope:ee,path:te.configPath,...f(te.configTarget)}}),X=z.flatMap((ee)=>ee.errors.map((te)=>`${ee.path}: ${te}`));if(X.length>0){for(let ee of X)console.error(ee);return 1}return Gu(z.flatMap((ee)=>(ee.config?.command_tools??[]).map((te)=>({scope:ee.scope,tool:te})))),0}import{sep as Ow}from"node:path";import{existsSync as Aw,readFileSync as _w}from"node:fs";import{join as Iw}from"node:path";async function Tw(A){if(A.isTTY)return null;return(await ht(A).catch(()=>null))?.trim()||null}function $w(A){let M=A.env.get("CLAUDE_SETTINGS_PATH");if(M)return M;return Iw(Vr(A),"settings.json")}function Li(A){let M=$w(A);if(!Aw(M))return!1;try{let z=_w(M,"utf-8"),X=JSON.parse(z);if(!X.enabledPlugins)return!1;let ee="cc-safety-net@cc-marketplace";if(!(ee in X.enabledPlugins))return!1;return X.enabledPlugins[ee]===!0}catch(z){if(b(n.debug,A.env))console.error(`CC Safety Net debug: failed to read Claude settings: ${M}: ${z instanceof Error?z.message:String(z)}`);return!1}}async function ji(A,M=process.stdin){let z=Li(A),X;if(!z)X="\uD83D\uDEE1️ CC Safety Net ❌";else{let te=S(A,{cwd:process.cwd()}),se=te.policy,ce=k(se,A.env),ge=Object.values(Z(se,ce.capabilities)).some((Se)=>Se.changesInherited),ve={standard:"✅",strict:"\uD83D\uDD12",paranoid:"\uD83D\uDC41️",custom:"\uD83D\uDD27"}[ge?"custom":ce.effectiveLevel],xe=te.policyScopes&&!te.policyScopes.weakeningsIgnored&&te.policyScopes.weakenings.length>0?"\uD83D\uDD3B":"";X=`\uD83D\uDEE1️ CC Safety Net ${ve}${ce.worktreeMode?"\uD83C\uDF33":""}${xe}${te.state==="degraded"?"⚠️":""}`}let ee=await Tw(M);if(ee&&!ee.startsWith("{"))console.log(`${ee} | ${X}`);else console.log(X)}function _p(A){let M=S(A,{cwd:process.cwd()}),z=M.policy,X=k(z,A.env),ee=!!process.env.NO_COLOR||!process.stdout.isTTY,te=Math.min(process.stdout.columns||80,100),se=ee?"ok":"✔",ce=ee?"OFF":"✘",ge=(Ne,Le)=>{let Ze=`  ${Ne.padEnd(13)}${Le}`;return(Ze.length>te?`${Ze.slice(0,te-1)}…`:Ze).replaceAll(ce,Fe.red(ce))},ve=Object.values(Z(z,X.capabilities)).some((Ne)=>Ne.changesInherited),xe=(Ne)=>Ne===A.home||Ne.startsWith(`${A.home}${Ow}`)?`~${Ne.slice(A.home.length)}`:Ne,Se={ready:Fe.green,degraded:Fe.yellow}[M.state],De=M.policyScopes?.weakenings??[],Oe=[...Li(A)?[]:["plugin cc-safety-net@cc-marketplace is disabled in Claude Code; nothing is enforced in Claude Code until it is re-enabled. Other integrations are not affected."],...M.diagnostics],Ie=ee?"-":"·";console.log([`${ee?"":"\uD83D\uDEE1️  "}CC Safety Net — ${Se(M.state)}`,"",ge("Protection",`destructive ${z.destructiveCommandProtectionEnabled?se:ce}   secrets ${z.secretProtection.enabled?se:ce}`),ge("Level",ve?`${X.effectiveLevel} (customised)`:X.effectiveLevel),ge("Rules",z.rules.length===0?"none active":`${z.rules.length} active`),ge("Policy",xe(p(A))),...M.policyScopes?[ge("Project",xe(x(process.cwd())))]:[],...X.worktreeMode?[ge("Worktree","relaxations active")]:[],"",...De.length===0?[]:[M.policyScopes?.weakeningsIgnored?"  Project policy (ignored)":"  Project policy",...De.flatMap((Ne)=>hr(Ne,"      ",te-6).map((Le,Ze)=>Ze===0?`    ${Le}`:Le)),""],...Oe.length===0?["  Everything configured is active."]:["  Not active",...Oe.flatMap((Ne)=>hr(Ne,"      ",te-6).map((Le,Ze)=>Ze===0?`    ${Ie} ${Le}`:Le)),"","  Full report: cc-safety-net doctor"]].join(`
`))}import{spawn as zp}from"node:child_process";import{randomBytes as Bw}from"node:crypto";import{existsSync as Kp,mkdirSync as Gw,readFileSync as qw}from"node:fs";import{createServer as Vw}from"node:http";import{dirname as Jp,join as zw}from"node:path";import{Writable as Kw}from"node:stream";var Mo=500;function Dw(A){let M=A.filter((ee)=>ee.decision!=="allow"),z=A.filter((ee)=>ee.decision==="allow"),X=Math.min(M.length,Math.max(Mo-z.length,Math.ceil(Mo/2)));return[...M.slice(0,X),...z.slice(0,Mo-X)]}function Ip(A,M,z=W(A)){if(z)Q(A,z);let X=(Le)=>new Date(Le.getFullYear(),Le.getMonth(),Le.getDate()).getTime(),ee=X(new Date),te=new Date(ee);te.setDate(te.getDate()-(M-1));let se=te.getTime(),ce=[],ge={count:0};for(let Le of z?Gn(z,ge):[])for(let Ze of Ot(Le,ge)){let Me=new Date(Ze.ts).getTime();if(!Number.isFinite(Me))continue;if(Me>=se)ce.push(Ze)}ce.sort((Le,Ze)=>new Date(Ze.ts).getTime()-new Date(Le.ts).getTime());let ve=Array.from({length:M},()=>0),xe=Array.from({length:M},()=>0),Se={},De={},Oe={},Ie=0,Ne=0;for(let Le of ce){let Ze=Le.agent||"unknown";Se[Ze]=(Se[Ze]??0)+1;let Me=Math.round((ee-X(new Date(Le.ts)))/86400000),nn=M-1-Me,on=Me>=0&&Me<M;if(on)xe[nn]=(xe[nn]??0)+1;if(Le.decision!=="allow"){if(Ie++,Le.ruleId)De[Le.ruleId]=(De[Le.ruleId]??0)+1;let Ge=qo(Le.segment||Le.command);if(Ge)Oe[Ge]=(Oe[Ge]??0)+1;if(Le.failureStage)Ne++;if(on)ve[nn]=(ve[nn]??0)+1}}return{days:M,logsDir:z,homeDir:A.home,totalInWindow:ce.length,truncated:ce.length>Mo,unreadable:ge.count,counts:{blocked:Ie,allowed:ce.length-Ie,agents:Se,blockedByDay:ve,analyzedByDay:xe,rules:De,commands:Oe,errors:Ne},entries:Dw(ce).sort((Le,Ze)=>new Date(Ze.ts).getTime()-new Date(Le.ts).getTime())}}import{spawn as Nw}from"node:child_process";import{existsSync as Lw,statSync as jw}from"node:fs";var Fw=120000,Uo="Choose the project folder",Hw=`try
  return POSIX path of (choose folder with prompt "${Uo}")
on error number -128
  return ""
end try`,Mw=`Add-Type -AssemblyName System.Windows.Forms
$dialog = New-Object System.Windows.Forms.FolderBrowserDialog
$dialog.Description = '${Uo}'
if ($dialog.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { [Console]::Out.Write($dialog.SelectedPath) }`,Tp=[{binary:"zenity",args:["--file-selection","--directory",`--title=${Uo}`]},{binary:"kdialog",args:["--getexistingdirectory",".","--title",Uo]}];function Fi(A,M){if(A==="darwin"||A==="win32")return!0;if(A!=="linux")return!1;if(!M.DISPLAY&&!M.WAYLAND_DISPLAY)return!1;return Tp.some((z)=>Lr(z.binary,M))}function Uw(A,M){if(A==="darwin")return{cmd:"osascript",args:["-e",Hw]};if(A==="win32")return{cmd:"powershell.exe",args:["-NoProfile","-STA","-Command",Mw]};let z=Tp.find((X)=>Lr(X.binary,M));return z?{cmd:z.binary,args:z.args}:null}function Hi(A=process.platform,M=process.env){let z=Uw(A,M);if(!z)return Promise.resolve({error:"No folder dialog is available on this system"});return new Promise((X)=>{let ee=Nw(z.cmd,z.args,{env:M,stdio:["ignore","pipe","pipe"]}),te="",se=!1,ce=(ve)=>{if(se)return;se=!0,clearTimeout(ge),X(ve)},ge=setTimeout(()=>{ee.kill(),ce({error:"The folder dialog timed out"})},Fw);ee.stdout.on("data",(ve)=>{te+=ve.toString()}),ee.on("error",()=>ce({error:`Could not open the folder dialog (${z.cmd})`})),ee.on("close",()=>{let ve=te.trim().replace(/\/+$/,"");if(!ve)return ce({cancelled:!0});if(!Lw(ve)||!jw(ve).isDirectory())return ce({error:"That selection is not a folder on disk"});ce({path:ve})})})}var $p=["en","ja","zh-CN"],Op=["light","dark"],Bo=(A,M)=>A.includes(M),Dp=(A)=>typeof A==="object"&&A!==null&&!Array.isArray(A),Np=(A)=>{let M=Dp(A)?A:{};return{...Bo($p,M.language)?{language:M.language}:{},...Bo(Op,M.theme)?{theme:M.theme}:{}}},Lp=(A)=>{if(!Dp(A))return null;let M=Object.keys(A).every((ee)=>ee==="language"||ee==="theme"),z=A.language===void 0||Bo($p,A.language),X=A.theme===void 0||Bo([...Op,"auto"],A.theme);return M&&z&&X?A:null},jp=(A,M)=>{let z=M.language??A.language,X=M.theme==="auto"?void 0:M.theme??A.theme;return{...z?{language:z}:{},...X?{theme:X}:{}}};var Fp=`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CC Safety Net</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22512%22%20height%3D%22512%22%20viewBox%3D%220%200%20512%20512%22%3E%3Crect%20width%3D%22512%22%20height%3D%22512%22%20rx%3D%22112%22%20fill%3D%22%2317161b%22%2F%3E%3Csvg%20x%3D%2240%22%20y%3D%2240%22%20width%3D%22432%22%20height%3D%22432%22%20viewBox%3D%22-172.38%20-172.38%20824.77%20824.77%22%3E%3Cg%20transform%3D%22rotate(45%20240%20240)%22%3E%3Crect%20x%3D%22-30%22%20y%3D%2214%22%20width%3D%22195%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22315%22%20y%3D%2214%22%20width%3D%22195%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22-30%22%20y%3D%2294%22%20width%3D%22115%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22235%22%20y%3D%2294%22%20width%3D%22170%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22155%22%20y%3D%22174%22%20width%3D%22170%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%2275%22%20y%3D%22254%22%20width%3D%22170%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22395%22%20y%3D%22254%22%20width%3D%22115%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22-30%22%20y%3D%22334%22%20width%3D%22195%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22315%22%20y%3D%22334%22%20width%3D%22195%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22-30%22%20y%3D%22414%22%20width%3D%22115%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%22235%22%20y%3D%22414%22%20width%3D%22170%22%20height%3D%2252%22%20rx%3D%229%22%20fill%3D%22%23f5f4f0%22%2F%3E%3Crect%20x%3D%2214%22%20y%3D%22155%22%20width%3D%2252%22%20height%3D%22170%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%2275%22%20width%3D%2252%22%20height%3D%22170%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%2294%22%20y%3D%22395%22%20width%3D%2252%22%20height%3D%22115%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%22-30%22%20width%3D%2252%22%20height%3D%22195%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%22315%22%20width%3D%2252%22%20height%3D%22195%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%22254%22%20y%3D%22-30%22%20width%3D%2252%22%20height%3D%22115%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%22254%22%20y%3D%22235%22%20width%3D%2252%22%20height%3D%22170%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%22334%22%20y%3D%22155%22%20width%3D%2252%22%20height%3D%22170%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%22414%22%20y%3D%2275%22%20width%3D%2252%22%20height%3D%22170%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3Crect%20x%3D%22414%22%20y%3D%22395%22%20width%3D%2252%22%20height%3D%22115%22%20rx%3D%229%22%20fill%3D%22%23e5602a%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E%3C%2Fsvg%3E%0A">
  <script id="ccsn-data" type="application/json"></script>
  <script>
// src/gui/frontend/gui-data.ts
var guiData = JSON.parse(document.getElementById("ccsn-data")?.textContent ?? "");

// src/gui/frontend/preferences.ts
var localeByLanguage = new Map([
  ["en", "en"],
  ["ja", "ja"],
  ["zh", "zh-CN"]
]);
var resolveLocale = (saved, languages) => saved ?? languages.map((tag) => localeByLanguage.get(tag.toLowerCase().split("-")[0] ?? "")).find((locale) => locale !== undefined) ?? "en";

// src/gui/frontend/head.ts
document.documentElement.lang = resolveLocale(guiData.preferences.language, navigator.languages);
if (guiData.preferences.theme)
  document.documentElement.style.colorScheme = guiData.preferences.theme;

  </script>
  <style>
:root {
  color-scheme: light dark;

  --font-sans: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  --bg: light-dark(#f2f2f3, #0f0f10);
  --surface: light-dark(#ffffff, #19191b);
  --sidebar: light-dark(#fafafa, #121213);
  --field-bg: light-dark(#ffffff, #141414);
  --fill: light-dark(rgb(0 0 0 / 4%), rgb(255 255 255 / 6%));
  --hover: light-dark(rgb(0 0 0 / 4.5%), rgb(255 255 255 / 5%));
  --selected: light-dark(rgb(0 0 0 / 7%), rgb(255 255 255 / 9%));
  --pill-on: light-dark(#ffffff, #444448);
  --line: light-dark(rgb(0 0 0 / 8%), rgb(255 255 255 / 8%));
  --line-strong: light-dark(rgb(0 0 0 / 14%), rgb(255 255 255 / 13%));
  --ring: light-dark(rgb(0 0 0 / 10%), rgb(255 255 255 / 10%));

  --ink: light-dark(#18181b, #f0f0f0);
  --muted: light-dark(#5c5f66, #b3b3b3);
  --faint: light-dark(#7c8088, #8c8c8c);
  --on-ink: light-dark(#ffffff, #141414);

  --switch-off: light-dark(#c4c7cc, #4a4a4a);
  --switch-on: light-dark(#16a34a, #22c55e);
  --focus-ring: light-dark(#2563eb, #6ea2ff);
  --accent: light-dark(#16a34a, #22c55e);
  --danger: light-dark(#b91c1c, #dc2626);
  --danger-hover: light-dark(#991b1b, #b91c1c);
  --star: light-dark(#b7791f, #f2c94c);

  --ok-fg: light-dark(#15803d, #4ade80);
  --ok-bg: light-dark(#effaf3, rgb(74 222 128 / 10%));
  --ok-border: light-dark(#bfe6cc, rgb(74 222 128 / 25%));
  --err-fg: light-dark(#b42318, #ff8a80);
  --err-bg: light-dark(#fef3f2, rgb(255 138 128 / 10%));
  --err-border: light-dark(#f4cdc8, rgb(255 138 128 / 25%));
  --warn-fg: light-dark(#a14a06, #fbbf24);
  --warn-bg: light-dark(#fffaeb, rgb(251 191 36 / 10%));
  --warn-border: light-dark(#f3dfb0, rgb(251 191 36 / 25%));
  --info-fg: light-dark(#1d4ed8, #93c5fd);
  --info-bg: light-dark(#eff5ff, rgb(147 197 253 / 10%));
  --info-border: light-dark(#c8d9f7, rgb(147 197 253 / 25%));
  --paranoid-fg: light-dark(#7e22ce, #d8b4fe);
  --paranoid-bg: light-dark(#faf5ff, rgb(216 180 254 / 10%));
  --paranoid-border: light-dark(#e6d1f5, rgb(216 180 254 / 25%));

  --radius-sm: 6px;
  --radius: 8px;
  --radius-lg: 12px;
  --control-h: 32px;
  --row-x: 12px;
  --card-x: 16px;
  --shadow-float: 0 0 0 1px var(--line-strong), 0 8px 24px rgb(0 0 0 / 16%);

  font-family: var(--font-sans);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-size: 14px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

[hidden] {
  display: none !important;
}

a {
  color: inherit;
}

p,
h1,
h2,
h3,
h4,
ul,
dl,
dd {
  margin: 0;
}

ul {
  padding: 0;
  list-style: none;
}

code,
.mono {
  font-family: var(--font-mono);
  font-size: 13px;
}

p code,
small code,
.empty code {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--fill);
  font-size: 12.5px;
}

strong {
  font-weight: 600;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.muted {
  color: var(--muted);
}

.count {
  color: var(--faint);
  font-size: 13px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
}

:where(a, button, summary, [tabindex], input[type='checkbox'], input[type='radio']):focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

:where(input[type='search'], input[type='text'], input[type='number'], textarea, select):focus {
  border-color: var(--focus-ring);
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--focus-ring) 20%, transparent);
}

.app-shell {
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr);
  min-height: 100vh;
}

.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 18px 10px;
  border-right: 1px solid var(--line);
  background: var(--sidebar);
}

.brand {
  padding: 0 10px;
}

.brand-logo {
  display: flex;
  color: light-dark(#17161b, #f5f4f0);
}

.brand-home {
  display: flex;
}

.brand-logo svg {
  width: auto;
  height: 28px;
}

.sidenav {
  display: grid;
  gap: 1px;
}

.sidenav a {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--radius-sm);
  color: var(--muted);
  font-weight: 500;
  text-decoration: none;
}

.sidenav a:hover {
  background: var(--hover);
  color: var(--ink);
}

.sidenav a[aria-current='page'] {
  background: var(--selected);
  color: var(--ink);
}

.sidenav svg {
  width: 16px;
  height: 16px;
  flex: none;
}

.nav-dirty {
  margin-left: auto;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--warn-bg);
  color: var(--warn-fg);
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
}

.sidebar-foot {
  margin-top: auto;
  display: grid;
  gap: 4px;
  padding: 0 10px;
  font-size: 13px;
}

.sidebar-foot a,
.app-foot a {
  color: var(--faint);
  text-decoration: none;
}

.sidebar-foot a:hover,
.app-foot a:hover {
  color: var(--ink);
}

.language-picker {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--faint);
}

.language-picker:hover,
.language-picker:focus-within {
  color: var(--ink);
}

.language-picker svg {
  width: 14px;
  height: 14px;
  flex: none;
}

.language-picker select {
  height: auto;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: inherit;
}

.app-foot {
  display: none;
}

.content {
  min-width: 0;
}

main {
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
  padding: 36px 40px 72px;
  display: grid;
  gap: 28px;
}

.view {
  display: grid;
  gap: 28px;
  min-width: 0;
}

.page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 20px;
}

.page-head:has(> .icon-button) {
  flex-wrap: nowrap;
  align-items: flex-start;
}

.page-head h2 {
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 30px;
}

.page-head p {
  margin-top: 2px;
  color: var(--muted);
}

.section {
  display: grid;
  gap: 10px;
  min-width: 0;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  min-height: 24px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.section-sub {
  margin-top: 2px;
  color: var(--muted);
  font-size: 13px;
}

.section-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card {
  min-width: 0;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: 0 0 0 1px var(--ring);
}

.card.pad {
  padding: var(--card-x);
}

.card.list {
  display: grid;
  padding: 4px;
}

.card.rows {
  padding: 0 var(--card-x);
}

.panel {
  display: grid;
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  padding: 14px var(--card-x) 14px 20px;
  border-bottom: 1px solid var(--line);
}

.panel-head > div:first-child {
  flex: 1 1 0;
  min-width: 0;
}

.panel-list {
  display: grid;
  padding: 4px;
}

.panel-rows {
  padding: 0 var(--card-x) 0 20px;
}

.list-row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 40px;
  padding: 6px var(--row-x);
  border-radius: var(--radius);
  color: inherit;
  text-decoration: none;
}

a.list-row:hover,
button.list-row:hover:not(:disabled) {
  background: var(--hover);
}

.setting-row {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 56px;
  padding: 12px 0;
}

.setting-row + .setting-row,
#safety-overrides + #workflow,
.path-list + .path-list {
  border-top: 1px solid var(--line);
}

#safety-overrides .setting-row:first-child {
  border-top: 0;
}

.setting-row.info {
  align-items: baseline;
  min-height: 48px;
}

.setting-text {
  display: grid;
  flex: 1;
  gap: 1px;
  min-width: 0;
}

label.setting-text {
  cursor: pointer;
}

.setting-text strong {
  font-weight: 500;
}

.setting-text small {
  color: var(--muted);
  font-size: 13px;
}

.setting-label {
  flex: none;
  width: 140px;
  color: var(--muted);
}

.setting-row.info code {
  flex: 1;
  min-width: 0;
}

.setting-row.info button {
  align-self: center;
}

.path-part {
  display: inline-block;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.icon-button {
  width: var(--control-h);
  padding: 0;
}

.icon-button svg {
  width: 16px;
  height: 16px;
}

.banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 16px;
  padding: 12px 16px;
  border: 1px solid var(--err-border);
  border-radius: var(--radius);
  background: var(--err-bg);
  color: var(--err-fg);
}

.banner p {
  flex: 1 1 100%;
}

.banner a {
  font-weight: 600;
}

button,
.star-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: var(--control-h);
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}

button:hover:not(:disabled),
.star-cta:hover {
  background: var(--hover);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button svg {
  width: 15px;
  height: 15px;
  flex: none;
}

button.primary {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--on-ink);
}

button.primary:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--ink) 85%, var(--bg));
  background: color-mix(in srgb, var(--ink) 85%, var(--bg));
}

button.danger {
  border-color: var(--danger);
  background: var(--danger);
  color: #fff;
}

button.danger:hover:not(:disabled) {
  border-color: var(--danger-hover);
  background: var(--danger-hover);
}

button.danger-quiet {
  color: var(--err-fg);
}

button.danger-quiet:hover:not(:disabled) {
  border-color: var(--err-border);
  background: var(--err-bg);
}

button.quiet {
  border-color: transparent;
  color: var(--muted);
}

button.quiet:hover:not(:disabled) {
  color: var(--ink);
}

button.small {
  height: 26px;
  padding: 0 8px;
  font-size: 13px;
}

button.icon-only {
  width: 28px;
  height: 28px;
  padding: 0;
}

.link-button {
  flex: none;
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
}

.link-button::after {
  content: ' →';
}

.link-button:hover {
  color: var(--ink);
}

input[type='search'],
input[type='text'],
input[type='number'],
textarea,
select {
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: var(--field-bg);
  color: var(--ink);
  font: inherit;
}

input[type='search'],
input[type='text'],
input[type='number'],
select {
  height: var(--control-h);
}

input[type='search'],
input[type='text'],
textarea {
  width: 100%;
  padding: 0 10px;
}

input.mono {
  font-family: var(--font-mono);
  font-size: 13px;
}

textarea {
  min-height: 96px;
  padding: 8px 10px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.55;
  resize: vertical;
}

select {
  padding: 0 8px;
  cursor: pointer;
}

input::placeholder,
textarea::placeholder {
  color: var(--faint);
}

input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

input[readonly] {
  color: var(--muted);
}

.input-row {
  display: flex;
  gap: 8px;
}

.input-row input {
  flex: 1 1 auto;
  min-width: 0;
}

.switch {
  appearance: none;
  position: relative;
  flex: none;
  width: 34px;
  height: 20px;
  margin: 0;
  border-radius: 999px;
  background: var(--switch-off);
  cursor: pointer;
}

.switch::before {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgb(0 0 0 / 25%);
}

.switch:checked {
  background: var(--switch-on);
}

.switch:checked::before {
  transform: translateX(14px);
}

.switch:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.pills {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 2px;
  padding: 3px;
  border-radius: var(--radius);
  background: var(--fill);
  box-shadow: inset 0 0 0 1px var(--line);
}

.pills button {
  height: 26px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--radius-sm);
  color: var(--muted);
  font-size: 13px;
}

.pills button:hover:not(:disabled) {
  background: transparent;
  color: var(--ink);
}

.pills button[aria-pressed='true'],
.pills button[aria-pressed='true']:hover:not(:disabled) {
  background: var(--pill-on);
  color: var(--ink);
  box-shadow:
    0 0 0 1px var(--line-strong),
    0 1px 2px rgb(0 0 0 / 12%);
}

.pills button[aria-pressed='true'] .count {
  color: var(--muted);
}

.pills .count {
  margin-left: 2px;
  font-size: 12.5px;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.toolbar-spacer {
  flex: 1;
}

.toolbar-search {
  position: relative;
  flex: 0 1 300px;
  min-width: 200px;
}

.toolbar-search svg {
  position: absolute;
  top: 50%;
  left: 11px;
  width: 16px;
  height: 16px;
  color: var(--muted);
  pointer-events: none;
  transform: translateY(-50%);
}

.toolbar-search input[type='search'] {
  padding-left: 34px;
  border-color: var(--line-strong);
  background: var(--surface);
}

.toolbar-search input::placeholder {
  color: var(--muted);
}

.toolbar-search:focus-within svg {
  color: var(--ink);
}

.primary-search {
  flex: 1 1 420px;
  max-width: 560px;
}

.primary-search input[type='search'] {
  height: 36px;
  font-size: 14px;
}

.policy-toolbar .pills button {
  height: 30px;
}

.policy-toolbar {
  position: sticky;
  top: 0;
  z-index: 20;
  margin: -12px -8px;
  padding: 12px 8px;
  background: var(--bg);
}

.filter-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: -16px;
  color: var(--muted);
  font-size: 13px;
}

.notice {
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--fill);
  white-space: pre-wrap;
}

.notice.ok {
  border-color: var(--ok-border);
  background: var(--ok-bg);
  color: var(--ok-fg);
}

.notice.error {
  border-color: var(--err-border);
  background: var(--err-bg);
  color: var(--err-fg);
}

.notice.warn {
  border-color: var(--warn-border);
  background: var(--warn-bg);
  color: var(--warn-fg);
}

.notice a {
  font-weight: 500;
}

.notices {
  display: grid;
  gap: 8px;
}

.field-error {
  color: var(--err-fg);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.empty {
  padding: 24px 16px;
  border: 1px dashed var(--line-strong);
  border-radius: var(--radius-lg);
  color: var(--muted);
  text-align: center;
}

.card .empty {
  border: 0;
}

.footnote {
  margin-top: -16px;
  color: var(--faint);
  font-size: 13px;
}

.footnote:empty {
  display: none;
}

.status-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
}

.status-headline {
  font-size: 17px;
  font-weight: 600;
}

.status-facts {
  margin-top: 2px;
  color: var(--muted);
}

.attention-row {
  justify-content: space-between;
}

.tiles {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.tiles:empty {
  display: none;
}

.tile {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: 0 0 0 1px var(--ring);
}

.tile span {
  color: var(--muted);
  font-size: 13px;
}

.tile strong {
  display: block;
  margin-top: 4px;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}

.tile-spark {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  width: min(45%, 160px);
  height: 34px;
}

.spark-bar {
  flex: 1 1 0;
  border-radius: 2px;
  background: var(--accent);
}

.spark-bar.spark-zero {
  background: var(--line-strong);
}

.compact-row,
.rule-count-row {
  align-content: center;
  align-items: baseline;
}

.compact-row {
  display: grid;
  grid-template-columns: 80px 110px minmax(0, 3fr) minmax(0, 2fr);
}

.compact-row time {
  color: var(--faint);
  font-size: 13px;
  white-space: nowrap;
}

.rule-count-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px;
}

.rule-count-row .count {
  text-align: right;
}

.rule-label {
  font-weight: 500;
}

.feed-agent {
  overflow: hidden;
  color: var(--muted);
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.feed-command {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.feed-rule {
  max-width: 30ch;
  overflow: hidden;
  color: var(--faint);
  font-family: var(--font-mono);
  font-size: 12.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.day-heading {
  padding: 12px var(--row-x) 4px;
  color: var(--faint);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.day-heading:first-child {
  padding-top: 8px;
}

.feed-row {
  border-radius: var(--radius);
}

.feed-row:has(> [aria-expanded='true']) {
  background: var(--fill);
}

.feed-summary {
  display: grid;
  grid-template-columns: 16px 68px 76px 112px minmax(0, 3fr) minmax(0, 2fr);
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 40px;
  padding: 0 var(--row-x);
  border: 0;
  border-radius: var(--radius);
  font-weight: 400;
  text-align: left;
}

.feed-summary time {
  color: var(--faint);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.decision {
  justify-self: start;
  padding: 0 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
}

.decision.deny {
  background: var(--err-bg);
  color: var(--err-fg);
}

.decision.allow {
  background: var(--ok-bg);
  color: var(--ok-fg);
}

.decision.error {
  background: var(--warn-bg);
  color: var(--warn-fg);
}

.feed-detail {
  display: grid;
  gap: 12px;
  padding: 4px var(--row-x) 14px;
}

code.block {
  display: block;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--surface);
  box-shadow: 0 0 0 1px var(--line);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.detail-rows {
  display: grid;
  gap: 4px;
}

.detail-rows div {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 12px;
}

.detail-rows dt {
  color: var(--faint);
}

.detail-rows dd {
  overflow-wrap: anywhere;
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.detail-actions button:not(.primary) {
  background: var(--surface);
}

.rule-id {
  color: var(--faint);
  font-family: var(--font-mono);
  font-size: 12.5px;
}

a.rule-id {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 3px;
}

a.rule-id:hover {
  text-decoration-color: currentColor;
}

.project-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: -12px;
  padding: 12px 16px;
  border: 1px solid var(--info-border);
  border-radius: var(--radius);
  background: var(--info-bg);
}

.project-bar code {
  overflow-wrap: anywhere;
}

.project-bar p {
  margin-top: 2px;
  color: var(--muted);
  font-size: 13px;
}

.project-chip {
  flex: none;
  height: 22px;
  padding: 0 8px;
  border: 0;
  border-radius: 999px;
  background: var(--info-bg);
  color: var(--info-fg);
  font-size: 12px;
  font-weight: 500;
  line-height: 22px;
}

button.project-chip:hover:not(:disabled) {
  background: var(--info-bg);
  text-decoration: line-through;
}

.project-chip.inherited {
  background: var(--fill);
  color: var(--faint);
  font-weight: 400;
}

.project-chip-slot:empty {
  display: none;
}

.recovery {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--err-border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.recovery p {
  margin-top: 4px;
}

.page-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.tester-dialog {
  width: min(600px, calc(100vw - 32px));
}

.prompt-field {
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
  height: var(--control-h);
  padding-left: 10px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: var(--field-bg);
  cursor: text;
}

.prompt-field:focus-within {
  border-color: var(--focus-ring);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--focus-ring) 20%, transparent);
}

.prompt {
  color: var(--faint);
  font-family: var(--font-mono);
  font-size: 13px;
}

.prompt-field input[type='text'] {
  height: 100%;
  padding: 0 10px 0 8px;
  border: 0;
  background: transparent;
}

.prompt-field input[type='text']:focus {
  box-shadow: none;
}

.tester-segment {
  margin-top: 6px;
}

.preset-status {
  margin-left: auto;
  color: var(--info-fg);
  font-size: 13px;
  font-weight: 500;
}

.preset-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.preset-card {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-content: start;
  gap: 2px 10px;
  padding: 14px 16px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: 0 0 0 1px var(--ring);
  cursor: pointer;
}

.preset-card:hover {
  box-shadow: 0 0 0 1px var(--line-strong);
}

.preset-card input {
  margin: 4px 0 0;
  accent-color: var(--preset-fg);
}

.preset-name {
  font-weight: 600;
}

.preset-description {
  grid-column: 2;
  color: var(--muted);
  font-size: 13px;
}

.preset-standard {
  --preset-fg: var(--ok-fg);
  --preset-bg: var(--ok-bg);
  --preset-border: var(--ok-border);
}

.preset-strict {
  --preset-fg: var(--info-fg);
  --preset-bg: var(--info-bg);
  --preset-border: var(--info-border);
}

.preset-paranoid {
  --preset-fg: var(--paranoid-fg);
  --preset-bg: var(--paranoid-bg);
  --preset-border: var(--paranoid-border);
}

.preset-card:has(input:checked) {
  background: var(--preset-bg);
  box-shadow: 0 0 0 1px var(--preset-border);
}

.preset-card:has(input:checked) .preset-name {
  color: var(--preset-fg);
}

details > summary {
  display: flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  list-style: none;
  cursor: pointer;
}

details > summary::-webkit-details-marker {
  display: none;
}

details > summary::before,
.chevron::before {
  content: '';
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: translateX(-1px) rotate(-45deg);
}

details > summary::before {
  flex: none;
  margin: 0 4px;
}

details[open] > summary::before,
[aria-expanded='true'] > .chevron::before {
  transform: translateY(-1px) rotate(45deg);
}

.disclosure > summary {
  gap: 10px;
  width: auto;
  min-height: 48px;
  padding: 0 var(--card-x) 0 calc(var(--row-x) + 4px);
  border-radius: var(--radius-lg);
  font-weight: 600;
}

.disclosure > summary:hover {
  background: var(--hover);
}

.disclosure > summary::before {
  color: var(--faint);
}

.disclosure[open] > summary {
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}

.disclosure-sub {
  overflow: hidden;
  color: var(--faint);
  font-size: 13px;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.disclosure-body {
  padding: 0 var(--card-x) 4px 38px;
  border-top: 1px solid var(--line);
}

#environment-overrides {
  font-size: 13px;
}

.master-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.master-state {
  color: var(--err-fg);
  font-size: 13px;
  font-weight: 500;
}

.master-state .state-on,
.master-switch:has(:checked) .master-state .state-off {
  display: none;
}

.master-switch:has(:checked) .master-state {
  color: var(--muted);
}

.master-switch:has(:checked) .master-state .state-on {
  display: inline;
}

.is-off .section-sub {
  color: var(--err-fg);
}

.rule-group + .rule-group {
  margin-top: 2px;
}

.rule-group-head {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 var(--row-x);
  border-radius: var(--radius);
}

.rule-group-head:hover {
  background: var(--hover);
}

.group-toggle {
  flex: 1;
  align-self: stretch;
  justify-content: flex-start;
  gap: 8px;
  height: auto;
  padding: 0;
  border: 0;
  border-radius: 0;
  font-weight: 600;
  text-align: left;
}

.group-toggle:hover:not(:disabled) {
  background: transparent;
}

.group-counts {
  margin-left: auto;
  color: var(--faint);
  font-size: 13px;
  font-weight: 400;
}

.off-count {
  color: var(--warn-fg);
}

.chevron {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  color: var(--faint);
}

.rule-list {
  padding-bottom: 4px;
}

.rule-row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 12px;
  padding: 10px var(--row-x) 10px calc(var(--row-x) + 24px);
  border-radius: var(--radius);
}

.rule-row > .switch {
  margin-top: 1px;
}

.rule-row:hover {
  background: var(--hover);
}

.rule-row.row-disabled .rule-body {
  opacity: 0.5;
}

.rule-body {
  flex: 1;
  min-width: 0;
}

.rule-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px 10px;
  min-height: 22px;
}

.rule-line .quiet.small {
  height: 22px;
  margin-left: -4px;
  padding: 0 6px;
}

.rule-name {
  font-weight: 500;
}

.rule-description {
  margin-top: 2px;
  color: var(--muted);
  font-size: 13px;
}

.tier-badge {
  align-self: center;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
}

.tier-badge.strict {
  background: var(--info-bg);
  color: var(--info-fg);
}

.tier-badge.paranoid {
  background: var(--paranoid-bg);
  color: var(--paranoid-fg);
}

.rule-note {
  color: var(--faint);
  font-size: 13px;
}

.rule-note::before {
  content: '· ';
}

.rule-note.changed {
  color: var(--warn-fg);
}

.rule-note.strict {
  color: var(--info-fg);
}

.rule-note.paranoid {
  color: var(--paranoid-fg);
}

.rule-note:empty {
  display: none;
}

.lock {
  display: inline-flex;
  flex: none;
  justify-content: center;
  width: 34px;
  height: 22px;
  align-items: center;
  color: var(--faint);
}

.lock svg {
  width: 15px;
  height: 15px;
}

.info-button,
.info-spacer {
  flex: none;
  width: 26px;
  height: 26px;
}

.info-button {
  margin: -2px -4px 0 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: var(--faint);
}

.info-button:hover:not(:disabled) {
  background: var(--hover);
  color: var(--ink);
}

.info-button svg {
  width: 16px;
  height: 16px;
}

.rule-row.message-open,
.rule-row.message-open:hover {
  background: var(--fill);
}

.message-button.has-message {
  color: var(--warn-fg);
}

.message-button[aria-expanded='true'] {
  background: var(--hover);
  color: var(--ink);
}

.rule-told {
  display: flex;
  align-items: baseline;
  justify-content: flex-start;
  gap: 6px;
  width: 100%;
  height: auto;
  margin-top: 6px;
  padding: 5px 8px;
  border: 0;
  background: var(--fill);
  color: var(--ink);
  font-size: 13px;
  font-weight: 400;
  text-align: left;
  white-space: normal;
}

.rule-told b {
  flex: none;
  color: var(--faint);
  font-weight: 500;
}

.rule-told span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.message-editor {
  display: grid;
  flex: 0 0 100%;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 14px 20px;
  padding: 10px 0 4px 46px;
}

.message-fields {
  display: grid;
  align-content: start;
  gap: 14px;
  min-width: 0;
}

.message-fields .field {
  min-width: 0;
}

.message-field-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.message-counter {
  color: var(--faint);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.message-counter.over {
  color: var(--err-fg);
  font-weight: 500;
}

.message-editor textarea {
  min-height: 76px;
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.5;
}

.message-editor select {
  justify-self: start;
  max-width: 100%;
}

.message-builtin {
  overflow-wrap: anywhere;
}

.message-builtin button {
  margin-left: 4px;
  vertical-align: baseline;
}

.message-preview {
  display: grid;
  align-content: start;
  gap: 6px;
  min-width: 0;
}

.message-preview pre {
  margin: 0;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--field-bg);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.message-preview mark {
  padding: 1px 2px;
  border-radius: 3px;
  background: var(--warn-bg);
  color: var(--ink);
}

.message-foot {
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
}

.message-foot small {
  color: var(--muted);
  font-size: 13px;
}

.message-foot div {
  display: flex;
  gap: 8px;
}

.path-list {
  display: grid;
  gap: 8px;
  padding: 16px 0;
}

.path-list-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.path-list-head strong {
  font-weight: 500;
}

.path-list-help {
  margin-top: -6px;
  color: var(--muted);
  font-size: 13px;
}

.paths {
  display: grid;
  gap: 4px;
}

.paths:empty {
  display: none;
}

.path-item {
  display: flex;
  align-items: center;
  gap: 8px;
  height: var(--control-h);
  padding: 0 2px 0 10px;
  border-radius: var(--radius-sm);
  background: var(--fill);
}

.path-item code {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.path-item.row-disabled code {
  opacity: 0.5;
}

.json-body {
  position: relative;
  display: grid;
  padding: var(--card-x);
}

.json-body button {
  position: absolute;
  top: calc(var(--card-x) + 6px);
  right: calc(var(--card-x) + 6px);
  height: 28px;
  padding: 0 8px;
}

#raw {
  min-height: 300px;
}

.savebar {
  position: sticky;
  bottom: 16px;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 10px 10px 18px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-float);
}

.savebar-text {
  display: grid;
  min-width: 0;
}

.savebar-text strong {
  font-weight: 500;
}

.savebar-text span {
  overflow: hidden;
  color: var(--muted);
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.savebar-actions {
  display: flex;
  gap: 8px;
}

.rulebook {
  display: grid;
  gap: 8px;
}

.rulebook + .rulebook {
  margin-top: 16px;
}

.rulebook-head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 12px;
  color: var(--muted);
  font-size: 13px;
}

.rulebook-head strong {
  color: var(--ink);
  font-size: 14px;
}

.rulebook-rule {
  display: grid;
  gap: 4px;
}

.rulebook-rule.focused {
  margin: 0 calc(-1 * var(--card-x));
  padding-right: var(--card-x);
  padding-left: calc(var(--card-x) - 3px);
  border-left: 3px solid var(--focus-ring);
  background: var(--fill);
}

.rulebook-rule-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
}

.rulebook-rule .command {
  font-weight: 600;
}

.rulebook-rule p.muted {
  font-size: 13px;
}

.form-grid {
  display: grid;
  gap: 18px;
}

.field {
  display: grid;
  gap: 6px;
}

.field-label {
  font-weight: 500;
}

.field .pills {
  justify-self: start;
}

.field small {
  color: var(--muted);
  font-size: 13px;
}

#rules-composer-input {
  font-family: var(--font-sans);
  font-size: 14px;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
}

.chip-row-label {
  color: var(--faint);
  font-size: 13px;
}

button.chip {
  height: 26px;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background: var(--fill);
  color: var(--muted);
  font-size: 13px;
}

button.chip:hover:not(:disabled) {
  background: var(--selected);
  color: var(--ink);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

.agent-groups {
  display: grid;
  gap: 28px;
}

.agent-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 200px) 130px 96px;
  align-items: baseline;
  gap: 4px 16px;
}

.agent-name {
  font-weight: 500;
}

.agent-version {
  overflow: hidden;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 12.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.agent-status {
  color: var(--muted);
  font-size: 13px;
}

.agent-status.active {
  color: var(--ok-fg);
}

.agent-status.disabled {
  color: var(--warn-fg);
}

.agent-action {
  justify-self: end;
}

.agent-row .notice {
  grid-column: 1 / -1;
}

.missing-agents summary {
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
}

.missing-agents summary:hover {
  color: var(--ink);
}

.retention-input {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--muted);
}

.retention-input input {
  width: 72px;
  padding: 0 8px;
  text-align: right;
}

#project-policy-notice {
  font-size: 13px;
}

.toast {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 200;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: min(400px, calc(100vw - 32px));
  padding: 12px 8px 12px 14px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-float);
}

.toast::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  margin-top: 6px;
  border-radius: 50%;
  background: var(--faint);
}

.toast.ok::before {
  background: var(--ok-fg);
}

.toast.error::before {
  background: var(--err-fg);
}

.toast-text {
  flex: 1;
  min-width: 0;
}

.toast-text strong {
  font-weight: 500;
}

.toast-text p {
  margin-top: 2px;
  color: var(--muted);
  font-size: 13px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.toast .icon-only {
  margin-top: -3px;
  border: 0;
  color: var(--faint);
}

.rule-example-popover,
.confirm-dialog {
  border: 0;
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--ink);
}

.rule-example-popover {
  position: fixed;
  inset: auto;
  width: min(380px, calc(100vw - 24px));
  margin: 0;
  padding: 14px;
  box-shadow: var(--shadow-float);
}

.rule-example-popover::backdrop {
  background: transparent;
}

.rule-example-popover > * {
  display: block;
}

.rule-example-label {
  color: var(--faint);
  font-size: 12px;
}

.rule-example-popover strong {
  margin-top: 2px;
  font-weight: 500;
}

.rule-example-popover p {
  margin: 2px 0 10px;
  color: var(--muted);
  font-size: 13px;
}

.rule-example-popover code {
  margin-top: 10px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  background: var(--fill);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.rule-example-popover p + code {
  margin-top: 0;
}

.confirm-dialog {
  width: min(440px, calc(100vw - 32px));
  padding: 0;
  box-shadow:
    0 0 0 1px var(--line-strong),
    0 16px 48px rgb(0 0 0 / 24%);
}

.confirm-dialog::backdrop {
  background: rgb(0 0 0 / 45%);
}

.confirm-dialog form {
  display: grid;
  gap: 12px;
  padding: 20px;
}

.confirm-dialog h2 {
  font-size: 16px;
  font-weight: 600;
}

.confirm-dialog form > p {
  color: var(--muted);
}

.confirm-dialog:has(.dialog-rows:not([hidden])) {
  width: min(640px, calc(100vw - 32px));
}

.report-dialog {
  width: min(680px, calc(100vw - 32px));
}

.dialog-detail {
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  background: var(--fill);
  overflow-wrap: anywhere;
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}

.dialog-rows {
  display: grid;
  gap: 8px;
  max-height: 46vh;
  overflow: auto;
}

.diff-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}

.diff-table th {
  padding: 4px 8px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-weight: 500;
}

.diff-table td {
  padding: 6px 8px;
  border-bottom: 1px solid var(--line);
  overflow-wrap: anywhere;
  vertical-align: top;
}

.diff-before {
  color: var(--muted);
  text-decoration: line-through;
}

.diff-after {
  font-weight: 500;
}

.report-field {
  display: grid;
  gap: 6px;
  color: var(--muted);
  font-size: 13px;
}

.star-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 12px 12px 16px;
  border-radius: var(--radius-lg);
  box-shadow: 0 0 0 1px var(--line);
}

.star-pitch {
  flex: 1;
  min-width: 0;
  color: var(--muted);
  font-size: 13px;
}

.star-pitch strong {
  color: var(--ink);
}

.star-cta {
  gap: 8px;
  text-decoration: none;
}

.star-icon {
  display: inline-flex;
  color: var(--star);
}

.star-icon svg {
  width: 15px;
  height: 15px;
}

.star-count {
  padding-left: 8px;
  border-left: 1px solid var(--line-strong);
  color: var(--muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
}

.star-cta.starred:disabled {
  opacity: 1;
  cursor: default;
}

@media (max-width: 860px) {
  .app-shell {
    grid-template-columns: minmax(0, 1fr);
  }

  .sidebar {
    z-index: 100;
    height: auto;
    flex-direction: row;
    align-items: center;
    gap: 12px;
    padding: 8px 16px;
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .brand {
    padding: 0;
  }

  .brand-logo svg {
    height: 22px;
  }

  .sidenav {
    display: flex;
    flex: 1;
    justify-content: flex-end;
  }

  .sidenav a {
    position: relative;
    padding: 0 8px;
  }

  .sr-only-collapse {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .nav-dirty {
    position: absolute;
    top: 3px;
    right: 2px;
    width: 7px;
    height: 7px;
    padding: 0;
    overflow: hidden;
    border-radius: 50%;
    background: var(--warn-fg);
    color: transparent;
  }

  .sidebar-foot {
    display: none;
  }

  .app-foot {
    display: flex;
    justify-content: center;
    gap: 28px;
    padding: 16px;
    border-top: 1px solid var(--line);
    font-size: 13px;
  }

  .preset-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .feed-summary {
    grid-template-columns: 16px 64px 72px minmax(0, 1fr);
  }

  .feed-summary .feed-agent,
  .feed-summary .feed-rule,
  .compact-row .feed-agent,
  .compact-row .feed-rule {
    display: none;
  }

  .compact-row {
    grid-template-columns: 72px minmax(0, 1fr);
  }

  .rule-count-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .agent-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .agent-status:empty {
    display: none;
  }

  .agent-version {
    display: none;
  }
}

@media (max-width: 640px) {
  main {
    padding: 24px 16px 56px;
  }

  .tiles {
    grid-template-columns: minmax(0, 1fr);
  }

  .panel-head {
    flex-direction: column;
    align-items: stretch;
  }

  .panel-head .section-actions {
    justify-content: space-between;
  }

  .panel-head .section-actions > .quiet {
    margin-left: -13px;
  }

  .setting-row.info button {
    align-self: flex-start;
    margin-left: -9px;
  }

  .toolbar-search {
    flex: 1 1 100%;
  }

  .rule-row {
    padding-left: var(--row-x);
  }

  .message-editor {
    grid-template-columns: minmax(0, 1fr);
    padding-left: 0;
  }

  .status-card,
  .savebar,
  .project-bar,
  .recovery,
  .setting-row {
    flex-direction: column;
    align-items: stretch;
  }

  .setting-label {
    width: auto;
  }

  .detail-rows div {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }
}

  </style>
</head>
<body>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <h1 class="brand-logo"><a class="brand-home" href="#overview" data-i18n-title="navOverview"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 476.62 104" role="img" aria-label="CC Safety Net"><defs><style>@font-face{font-family:'Exo 2 Kit';font-style:italic;font-weight:700;src:url(data:font/woff2;base64,d09GMgABAAAAAAbUAA8AAAAADAQAAAZ7AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGjYbgyQcVgZgP1NUQVRAAGwRCAqJMIdOCxgAATYCJAMsBCAFhDAHIBsHClEU84FMI2Xh/P0gqJpmz2glW7tm2AMGEwsNLDMfvC6JFAYQpPIEwhmU0xSaCF+QTsL/fr9W/1uXRBItlZA9tc/Z9Yv5Q0SSmDWGUAhNRJtlK9FLKKzDiVzMJj0vnDSdSSQEYLKYQBuCGLPALmhtxAISi2ZWHkV0ILcjDR6rs5GDaEcLyx1kdcyODZDVPebrJ2ugbWKILNkBQClYW9HvGxsiWjnNmOQ2JJovesQSRNmQRxoiskig7/FcAHZApkhZYgQ4vYi+qS95Gzs6m+iq/1ig/tdrUQqZrv4fjgwrgfpH/e7GW5n6Rzb9rL5X3/AAgsmcGyQaVq7JNiJbGiDQZxuRxpooiyzIdHCygPSC5IIkIFKwSFffp0/wUjYjKS5NoogLGOjtbnM8VaGhpYcTCWfSUjvZhhtRk4XySaxdpF961G+UqQ3YJJrZLFYS7HMtUh3GLHs+p7KqsoDrMJm1fKF2iC7aKbHDRFwSXCG+l/fnQdB25gYOKUdhafl0d8/Ev9X3TrQNCAYogYfEsePJ6XcDIkE+aQUGZDElS2BgChoenkQCb1eZHKGSOtroYoLZtB/wLvNdq75WT6sH1b3qBnWtukCdgz+U6igQShF/JUOyNCFZJfr1MiFZOyaLnIwFRmUW0AYPWrx061Lb+kxrvDXVyMy0tjTqLbHTwJjYnJjGp/YHQi8tc9z88su6/9Vng45g6C0jENnhfDGo+8Nhd0R+6HTjpbfquv/2rPrLr8/ST16b4dFbrrjDMAK3ZXovuy/TuPyG7Ib+QKjAcXM4rPsfvPHSjEsvu22Z87X3QmZQ3Fv3h13ul0IvGYFX7si+4vLbl7tefz+cf0NEFHQHQnb9D3+x/633mtcGb1txyzsfbFh3r8g+Gpy3czo9uns56BDzymeDRx1u9y2P/CLj4aXwT+UEQ48ZgUhkhfPGoK9H9QdeemmZQ/c/mtMY8MztbiPwRH5LJOJ0xLjd/Z4PFZ3Y2KYtKytYWYfM1o6jlwQ37O/v73Ps7++bmI0fbR0JDx8dmWNZVmJjm1AeGdoMne0IeN3GBh0HOR0H+47/9ql9Gn1m9n0WfSBpVlAV3nVM7PeauM3NbuRAaYXWwDZF2iOE1W3gy8gAWmccde8oddY6wmQ8F/50bf1ARjA/aBkrVUGtQ+mZVuBZ+mCJQ80mLVFUYBErNUGtRWlVmmNbxhaHh8ssJZYHzOfEQnHscF1eNIA2YKd06v4TI/YqqooRdgvH13JC60gb+dNZsyZgaeLjeTeYQgsIuaV6ZFg9EyySJdSi8LVsPNg1lNjs8IDyH5UCXAnVyeKiH6gIaBlPziUdcoFCeEFDY1VLvZSGhaPgkAJURRI/Etcax4TPRV3ADq+EqBCtdBkM8acG8n/WTmyMOum+94aU9/8kWIZ7JE1cEmziR2Lb9NVzFDEYBVzFT24KZagafAljfa6Nr4tkcvaRZg7DmKF1uBxVxJzJgMw2SeOKCqmtJbuMhakeWlnf0JhSETFCaifPzmNurIelamAwcovrEIBtbQEH3GHKZ1LEtMpIF1YNYgJVNa16jW9UBq5DCLa1PRzIPwZQuTI6s1ix6NIKmnp7RwtrwvDMtBSp1iS1Vk95QpnScY0vOaMZCCXYHVzJ/0V0Z4D0CrFjsjCpnT67jIWJMkZZz9CYUhExQmon72HF3qK6I/aC6qrHjZTrXjya2uRdsdfj2G8/WlVdm3VQeyi1af/KvcV1++0F1dUPfBzTGtEbvBoA6lkEIOU5eY+UL7TE7/0t2mL5EuCta2OSAD5Zdv4v/7v//0j7WSvBQguGTaGAOu3L1vj/3f/9qf1s+ZKzaorXNGQla2UJS+Vb5MgC4mUNGXIrGeJcdZG4FFMWsEz+oS7iw/pscwadRDFAVM3j1AUG/mu6Zh/brxcaWorkv2WoJI1PQy1s5V5RFi3mbBlqJYuJUBt5uArj2F4Xi9IvegbJKZJp8mhKaDVeephhBuikhAnaGKCXDtz46KWbHib2nScYYZzdbBj5hnWdjyG6RkVDTIDxdtE4PtYzzBjdFDCjVt/MOmzmahhjnF7zk0w2s56NbGKjCd5SzeVkczwA9lf2UEkVlRSwx9UIUAa4oSOESmYZI4wAOPjqFkwc9ODD9Cu/mrFxQx8+OoD8EJM8gfj645is5Ix30xt51CTtrKeDYQYD+g8zTDcD+NgsGmeDm+R1RP2rWpqtqT9BXclmNgA=) format('woff2')}</style></defs><svg x="0" y="0" width="96" height="96" viewBox="-172.38 -172.38 824.77 824.77"><g transform="rotate(45 240 240)"><rect x="-30" y="14" width="195" height="52" rx="9" fill="currentColor"/><rect x="315" y="14" width="195" height="52" rx="9" fill="currentColor"/><rect x="-30" y="94" width="115" height="52" rx="9" fill="currentColor"/><rect x="235" y="94" width="170" height="52" rx="9" fill="currentColor"/><rect x="155" y="174" width="170" height="52" rx="9" fill="currentColor"/><rect x="75" y="254" width="170" height="52" rx="9" fill="currentColor"/><rect x="395" y="254" width="115" height="52" rx="9" fill="currentColor"/><rect x="-30" y="334" width="195" height="52" rx="9" fill="currentColor"/><rect x="315" y="334" width="195" height="52" rx="9" fill="currentColor"/><rect x="-30" y="414" width="115" height="52" rx="9" fill="currentColor"/><rect x="235" y="414" width="170" height="52" rx="9" fill="currentColor"/><rect x="14" y="155" width="52" height="170" rx="9" fill="#e5602a"/><rect x="94" y="75" width="52" height="170" rx="9" fill="#e5602a"/><rect x="94" y="395" width="52" height="115" rx="9" fill="#e5602a"/><rect x="174" y="-30" width="52" height="195" rx="9" fill="#e5602a"/><rect x="174" y="315" width="52" height="195" rx="9" fill="#e5602a"/><rect x="254" y="-30" width="52" height="115" rx="9" fill="#e5602a"/><rect x="254" y="235" width="52" height="170" rx="9" fill="#e5602a"/><rect x="334" y="155" width="52" height="170" rx="9" fill="#e5602a"/><rect x="414" y="75" width="52" height="170" rx="9" fill="#e5602a"/><rect x="414" y="395" width="52" height="115" rx="9" fill="#e5602a"/></g></svg><text x="115.98" y="62.42" font-family="'Exo 2 Kit','Exo 2',sans-serif" font-style="italic" font-weight="700" font-size="56" letter-spacing="-0.56" fill="currentColor">CC Safety Net</text></svg>
</a></h1>
      </div>
      <nav class="sidenav" data-i18n-aria-label="navSections">
        <a href="#overview" data-nav="overview" data-i18n-title="navOverview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"></rect><rect x="14" y="3" width="7" height="5" rx="1.5"></rect><rect x="14" y="12" width="7" height="9" rx="1.5"></rect><rect x="3" y="16" width="7" height="5" rx="1.5"></rect></svg><span class="sr-only-collapse" data-i18n="navOverview"></span></a>
        <a href="#activity" data-nav="activity" data-i18n-title="navActivity"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-8 4 16 3-8h4"></path></svg><span class="sr-only-collapse" data-i18n="navActivity"></span></a>
        <a href="#policy" data-nav="policy" data-i18n-title="navProtections"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.4 3 8.4 7 10 4-1.6 7-5.6 7-10V6l-7-3Z"></path></svg><span class="sr-only-collapse" data-i18n="navProtections"></span><span class="nav-dirty" id="nav-dirty" data-i18n="navUnsaved" hidden></span></a>
        <a href="#rules" data-nav="rules" data-i18n-title="navCustomRules"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"></path><path d="M15 3v4h4"></path><path d="M9 12h6M9 16h4"></path></svg><span class="sr-only-collapse" data-i18n="navCustomRules"></span></a>
        <a href="#integrations" data-nav="integrations" data-i18n-title="navAgents"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v5"></path></svg><span class="sr-only-collapse" data-i18n="navAgents"></span></a>
        <a href="#settings" data-nav="settings" data-i18n-title="navSettings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h10M18 8h2M4 16h2M10 16h10"></path><circle cx="16" cy="8" r="2.2"></circle><circle cx="8" cy="16" r="2.2"></circle></svg><span class="sr-only-collapse" data-i18n="navSettings"></span></a>
      </nav>
      <div class="sidebar-foot">
        <a href="https://github.com/kenryu42/cc-safety-net" target="_blank" rel="noopener">GitHub</a>
        <a href="https://ccsafetynet.com/docs" target="_blank" rel="noopener" data-i18n="documentation"></a>
        <label class="language-picker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"></path></svg><select data-language-select data-i18n-aria-label="language"><option value="en" lang="en">English</option><option value="ja" lang="ja">日本語</option><option value="zh-CN" lang="zh-CN">简体中文</option></select></label>
      </div>
    </aside>
    <div class="content">
      <main>
        <div class="banner" id="protection-banner" role="alert" hidden></div>

        <section class="view" data-view="overview">
          <header class="page-head">
            <div>
              <h2 data-i18n="navOverview"></h2>
              <p data-i18n="overviewIntro"></p>
            </div>
          </header>
          <div class="card status-card" id="status-card" aria-live="polite"><p class="muted" data-i18n="loading"></p></div>
          <section class="section" id="attention" hidden>
            <div class="section-head"><h3 class="section-title" data-i18n="needsAttention"></h3></div>
            <ul class="card list" id="attention-list"></ul>
          </section>
          <div class="tiles" id="overview-tiles"></div>
          <section class="section">
            <div class="section-head">
              <h3 class="section-title" data-i18n="recentBlocks"></h3>
              <a class="link-button" href="#activity" data-i18n="allActivity"></a>
            </div>
            <div id="recent-blocks"></div>
          </section>
          <section class="section">
            <div class="section-head">
              <h3 class="section-title" id="top-rules-title" data-i18n="topRules"></h3>
            </div>
            <div id="top-rules"></div>
          </section>
          <div class="star-row" id="star-row" hidden>
            <p class="star-pitch"><span id="star-pitch-text"></span></p>
            <span id="star-slot"></span>
          </div>
        </section>

        <section class="view" data-view="activity" hidden>
          <header class="page-head">
            <div>
              <h2 data-i18n="navActivity"></h2>
              <p data-i18n="activityIntro"></p>
            </div>
            <button type="button" class="quiet icon-button" id="activity-refresh" data-i18n-aria-label="refreshActivity" data-i18n-title="refreshActivity"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"></path><path d="M20 4v7h-7"></path></svg></button>
          </header>
          <div class="toolbar">
            <div class="pills" id="activity-decision" role="group" data-i18n-aria-label="decisionFilter"></div>
            <span class="toolbar-spacer"></span>
            <label class="toolbar-search"><span class="sr-only" data-i18n="searchActivity"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg><input type="search" id="activity-search" autocomplete="off" data-i18n-placeholder="searchActivityPlaceholder"></label>
            <label class="toolbar-select"><span class="sr-only" data-i18n="agentFilter"></span><select id="activity-agent"></select></label>
            <label class="toolbar-select"><span class="sr-only" data-i18n="timeWindow"></span><select id="activity-days"></select></label>
          </div>
          <div class="filter-line" id="activity-command-filter" hidden></div>
          <div class="card list" id="activity-feed"><p class="empty" data-i18n="loadingActivity"></p></div>
          <p class="footnote" id="activity-count"></p>
        </section>

        <section class="view" data-view="policy" hidden>
          <header class="page-head">
            <div>
              <h2 data-i18n="navProtections"></h2>
              <p data-i18n="policyIntro"></p>
            </div>
            <div class="page-actions">
              <div class="pills" role="group" data-i18n-aria-label="policyScope">
                <button type="button" id="scope-user" aria-pressed="true" data-i18n="myPolicy"></button>
                <button type="button" id="project-draft-enter" aria-pressed="false" data-i18n="projectPolicy"></button>
              </div>
              <button type="button" id="tester-open" aria-haspopup="dialog" data-i18n="testCommand"></button>
            </div>
          </header>
          <div class="project-bar" id="project-draft-bar" hidden>
            <div>
              <strong data-i18n="editingProjectPolicy"></strong> <code id="project-draft-path"></code>
              <p data-i18n-html="projectBarHelp"></p>
            </div>
            <button type="button" id="project-draft-change" data-i18n="changeFolder" hidden></button>
          </div>
          <p class="notice error" id="project-draft-diagnostics" hidden></p>
          <div class="recovery" id="recovery" hidden>
            <div>
              <strong data-i18n="statusRepair"></strong>
              <p data-i18n="repairHelp"></p>
              <p class="notice error" id="policy-errors"></p>
            </div>
            <button class="primary" id="repair" type="button" data-i18n="repair"></button>
          </div>

          <section class="section">
            <div class="section-head">
              <div>
                <h3 class="section-title" data-i18n="safetyPreset"></h3>
                <p class="section-sub" data-i18n="safetyPresetSub"></p>
              </div>
              <span class="preset-status" id="safety-preset-status"></span>
              <span class="project-chip-slot" id="safety-level-chip"></span>
            </div>
            <div class="preset-grid" id="safety-level"></div>
            <p class="notice" id="environment-overrides" hidden></p>
            <details class="card disclosure">
              <summary><span class="disclosure-title" data-i18n="advancedSettings"></span><span class="disclosure-sub" data-i18n="advancedSettingsSub"></span></summary>
              <div class="disclosure-body">
                <div id="safety-overrides"></div>
                <div id="workflow"></div>
              </div>
            </details>
          </section>

          <div class="toolbar policy-toolbar">
            <label class="toolbar-search primary-search"><span class="sr-only" data-i18n="searchProtections"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg><input type="search" id="policy-search" autocomplete="off" aria-keyshortcuts="/" data-i18n-placeholder="searchProtectionsPlaceholder"></label>
            <div class="pills" role="group" data-i18n-aria-label="protectionsShown">
              <button type="button" data-policy-show="all" aria-pressed="true" data-i18n="filterAll"></button>
              <button type="button" data-policy-show="changed" aria-pressed="false"><span data-i18n="showChanged"></span> <span class="count" id="changed-count"></span></button>
            </div>
          </div>

          <section class="card panel" id="destructive-panel">
            <div class="panel-head">
              <div>
                <h3 class="section-title" id="destructive-label" data-i18n="commandProtection"></h3>
                <p class="section-sub" id="destructive-command-summary"></p>
              </div>
              <div class="section-actions">
                <button type="button" class="quiet" id="reset-rule-customizations" data-i18n="resetAll"></button>
                <span class="project-chip-slot" id="destructive-enabled-chip"></span>
                <label class="master-switch"><span class="master-state"><span class="state-on" data-i18n="switchOn"></span><span class="state-off" data-i18n="switchOff"></span></span><input type="checkbox" class="switch" id="destructive-enabled" aria-labelledby="destructive-label"></label>
              </div>
            </div>
            <div class="panel-list" id="destructive-command-rules"></div>
          </section>

          <section class="card panel" id="secret-panel">
            <div class="panel-head">
              <div>
                <h3 class="section-title" id="secret-label" data-i18n="secretProtection"></h3>
                <p class="section-sub" id="secret-summary"></p>
              </div>
              <div class="section-actions">
                <button type="button" class="quiet" id="reset-secret-customizations" data-i18n="resetAll"></button>
                <span class="project-chip-slot" id="secret-enabled-chip"></span>
                <label class="master-switch"><span class="master-state"><span class="state-on" data-i18n="switchOn"></span><span class="state-off" data-i18n="switchOff"></span></span><input type="checkbox" class="switch" id="secret-enabled" aria-labelledby="secret-label"></label>
              </div>
            </div>
            <div class="panel-list" id="secret-patterns"></div>
          </section>

          <section class="card panel">
            <div class="panel-head">
              <div>
                <h3 class="section-title" data-i18n="pathsTitle"></h3>
                <p class="section-sub" data-i18n-html="pathsSub"></p>
              </div>
            </div>
            <div class="panel-rows">
              <div class="path-list">
                <div class="path-list-head"><strong id="allow-paths-label" data-i18n="allowPathsLabel"></strong><span class="count" id="allow-paths-count"></span><span class="project-chip-slot" id="allow-paths-chip"></span></div>
                <p class="path-list-help" data-i18n-html="allowPathsHelp"></p>
                <div class="input-row"><input type="text" class="mono" id="allow-paths-input" data-path-input="allow-paths" autocomplete="off" spellcheck="false" data-i18n-placeholder="allowPathsPlaceholder" aria-labelledby="allow-paths-label"><button type="button" id="allow-paths-add-button" data-path-add="allow-paths" data-i18n="add"></button></div>
                <p class="field-error" id="allow-paths-hint" hidden></p>
                <ul class="paths" id="allow-paths-list"></ul>
              </div>
              <div class="path-list">
                <div class="path-list-head"><strong id="deny-paths-label" data-i18n="denyPathsLabel"></strong><span class="count" id="deny-paths-count"></span><span class="project-chip-slot" id="deny-paths-chip"></span></div>
                <p class="path-list-help" data-i18n="denyPathsHelp"></p>
                <div class="input-row"><input type="text" class="mono" id="deny-paths-input" data-path-input="deny-paths" autocomplete="off" spellcheck="false" data-i18n-placeholder="denyPathsPlaceholder" aria-labelledby="deny-paths-label"><button type="button" id="deny-paths-add-button" data-path-add="deny-paths" data-i18n="add"></button></div>
                <p class="field-error" id="deny-paths-hint" hidden></p>
                <ul class="paths" id="deny-paths-list"></ul>
              </div>
              <div class="path-list">
                <div class="path-list-head"><strong id="secret-allow-paths-label" data-i18n="secretAllowPathsLabel"></strong><span class="count" id="secret-allow-paths-count"></span><span class="project-chip-slot" id="secret-allow-paths-chip"></span></div>
                <p class="path-list-help" data-i18n-html="secretAllowPathsHelp"></p>
                <div class="input-row"><input type="text" class="mono" id="secret-allow-paths-input" data-path-input="secret-allow-paths" autocomplete="off" spellcheck="false" placeholder="~/code/**/.env.local" aria-labelledby="secret-allow-paths-label"><button type="button" id="secret-allow-paths-add-button" data-path-add="secret-allow-paths" data-i18n="add"></button></div>
                <p class="field-error" id="secret-allow-paths-hint" hidden></p>
                <ul class="paths" id="secret-allow-paths-list"></ul>
              </div>
            </div>
          </section>

          <details class="card disclosure">
            <summary><span class="disclosure-title" data-i18n="policyJson"></span><span class="disclosure-sub" id="raw-source" data-i18n="rawReadOnly"></span></summary>
            <div class="disclosure-body json-body">
              <button type="button" class="quiet" id="raw-copy"></button>
              <textarea id="raw" data-i18n-aria-label="policyJson" aria-describedby="raw-source" readonly></textarea>
            </div>
          </details>

          <div class="savebar" id="policy-savebar" hidden>
            <div class="savebar-text">
              <strong id="savebar-title" data-i18n="unsavedChanges"></strong>
              <span id="savebar-summary"></span>
            </div>
            <div class="savebar-actions">
              <button type="button" id="discard-changes" data-i18n="discard"></button>
              <button type="button" class="primary" id="save" data-i18n="save"></button>
            </div>
          </div>
        </section>

        <section class="view" data-view="rules" hidden>
          <header class="page-head">
            <div>
              <h2 data-i18n="navCustomRules"></h2>
              <p data-i18n="rulesIntro"></p>
            </div>
            <button type="button" class="quiet icon-button" id="rules-refresh" data-i18n-aria-label="refreshRules" data-i18n-title="refreshRules"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"></path><path d="M20 4v7h-7"></path></svg></button>
          </header>
          <section class="section" id="rules-diagnostics-panel" hidden>
            <div class="section-head">
              <div>
                <h3 class="section-title" data-i18n="problems"></h3>
                <p class="section-sub" data-i18n="problemsSub"></p>
              </div>
            </div>
            <div class="notices" id="rules-diagnostics"></div>
          </section>
          <section class="section">
            <div class="section-head">
              <div>
                <h3 class="section-title" data-i18n="rulebooks"></h3>
                <p class="section-sub" data-i18n="rulebooksSub"></p>
              </div>
            </div>
            <div id="rules-list"><p class="empty" data-i18n="loadingRules"></p></div>
          </section>
          <section class="section" id="rules-composer-panel">
            <div class="section-head">
              <div>
                <h3 class="section-title" data-i18n="createRule"></h3>
                <p class="section-sub" data-i18n="createRuleSub"></p>
              </div>
            </div>
            <div class="card pad">
              <div class="form-grid">
                <div class="field">
                  <span class="field-label" data-i18n="appliesTo"></span>
                  <div class="pills" role="group" data-i18n-aria-label="ruleScope">
                    <button type="button" data-rules-scope="project" aria-pressed="true" data-i18n="thisProject"></button>
                    <button type="button" data-rules-scope="user" aria-pressed="false" data-i18n="allProjects"></button>
                  </div>
                </div>
                <div class="field" id="rules-project-path-field">
                  <label class="field-label" id="rules-project-path-label" for="rules-project-path" data-i18n="projectFolder"></label>
                  <div class="input-row">
                    <input type="text" class="mono" id="rules-project-path" spellcheck="false" autocomplete="off" aria-describedby="rules-project-path-hint">
                    <button type="button" id="rules-choose-directory" data-i18n="chooseFolder" hidden></button>
                  </div>
                  <small id="rules-project-path-hint" data-i18n="projectFolderHint"></small>
                </div>
                <div class="field">
                  <label class="field-label" id="rules-composer-label" for="rules-composer-input" data-i18n="ruleRequest"></label>
                  <textarea id="rules-composer-input" spellcheck="false" data-i18n-placeholder="ruleRequestPlaceholder" aria-describedby="rules-composer-hint"></textarea>
                  <small id="rules-composer-hint" data-i18n="ruleRequestHint"></small>
                  <div class="chip-row">
                    <span class="chip-row-label" data-i18n="tryExamples"></span>
                    <button type="button" class="chip" data-rules-example="suggest" data-i18n="exampleSuggest"></button>
                    <button type="button" class="chip" data-rules-example="block" data-i18n="exampleBlock"></button>
                    <button type="button" class="chip" data-rules-example="verify" data-i18n="exampleVerify"></button>
                  </div>
                </div>
              </div>
              <div class="form-actions">
                <button type="button" class="primary" id="rules-copy-prompt" data-i18n="copyPrompt"></button>
              </div>
            </div>
          </section>
        </section>

        <section class="view" data-view="integrations" hidden>
          <header class="page-head">
            <div>
              <h2 data-i18n="navAgents"></h2>
              <p data-i18n="agentsIntro"></p>
            </div>
            <button type="button" class="quiet icon-button" id="integrations-refresh" data-i18n-aria-label="refreshAgents" data-i18n-title="refreshAgents"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"></path><path d="M20 4v7h-7"></path></svg></button>
          </header>
          <div class="agent-groups" id="integrations-list"><p class="empty" data-i18n="checkingAgents"></p></div>
        </section>

        <section class="view" data-view="settings" hidden>
          <header class="page-head">
            <div>
              <h2 data-i18n="navSettings"></h2>
              <p data-i18n="settingsIntro"></p>
            </div>
          </header>
          <section class="section">
            <div class="section-head"><h3 class="section-title" data-i18n="appearance"></h3></div>
            <div class="card rows">
              <div class="setting-row">
                <div class="setting-text"><strong data-i18n="theme"></strong><small data-i18n="preferenceHint"></small></div>
                <div class="pills" id="settings-theme" role="group" data-i18n-aria-label="theme">
                  <button type="button" data-theme-choice="auto" aria-pressed="true" data-i18n="themeAuto"></button>
                  <button type="button" data-theme-choice="light" aria-pressed="false" data-i18n="themeLight"></button>
                  <button type="button" data-theme-choice="dark" aria-pressed="false" data-i18n="themeDark"></button>
                </div>
              </div>
            </div>
          </section>
          <section class="section">
            <div class="section-head"><h3 class="section-title" data-i18n="auditLog"></h3></div>
            <div class="card rows">
              <div class="setting-row">
                <div class="setting-text"><label for="retention-days"><strong data-i18n="keepLogsFor"></strong></label><small id="retention-note" data-i18n="retentionNote"></small></div>
                <span class="retention-input"><input type="number" id="retention-days" min="1" max="365" step="1" inputmode="numeric" aria-describedby="retention-note"><span id="retention-unit"></span></span>
              </div>
              <div class="setting-row info"><span class="setting-label" data-i18n="logFolder"></span><code id="logs-path"></code><button type="button" class="quiet small" data-copy-path="logs-path" data-i18n-aria-label="copyLogFolder"></button></div>
            </div>
          </section>
          <section class="section">
            <div class="section-head"><h3 class="section-title" data-i18n="files"></h3></div>
            <div class="card rows">
              <div class="setting-row info"><span class="setting-label" data-i18n="policyFile"></span><code id="policy-path"></code><button type="button" class="quiet small" data-copy-path="policy-path" data-i18n-aria-label="copyPolicyPath"></button></div>
              <div class="setting-row info" id="project-policy-row" hidden><span class="setting-label" data-i18n="projectPolicy"></span><code id="project-policy-path"></code><button type="button" class="quiet small" data-copy-path="project-policy-path" data-i18n-aria-label="copyProjectPolicyPath"></button></div>
            </div>
            <p class="notice" id="project-policy-notice" hidden></p>
          </section>
          <section class="section">
            <div class="section-head"><h3 class="section-title" data-i18n="about"></h3></div>
            <div class="card rows">
              <div class="setting-row info"><span class="setting-label">CC Safety Net</span><code id="app-version"></code></div>
              <div class="setting-row info"><span class="setting-label">Node.js</span><code id="integrations-node-version"></code></div>
              <div class="setting-row info"><span class="setting-label" data-i18n="platform"></span><code id="integrations-platform"></code></div>
            </div>
          </section>
          <section class="section">
            <div class="section-head"><h3 class="section-title" data-i18n="dangerZone"></h3></div>
            <div class="card rows">
              <div class="setting-row">
                <div class="setting-text"><strong data-i18n="resetPolicy"></strong><small data-i18n="resetPolicyHelp"></small></div>
                <button type="button" class="danger-quiet" id="reset" data-i18n="resetPolicy"></button>
              </div>
            </div>
          </section>
        </section>
      </main>
      <footer class="app-foot">
        <a href="https://github.com/kenryu42/cc-safety-net" target="_blank" rel="noopener">GitHub</a>
        <a href="https://ccsafetynet.com/docs" target="_blank" rel="noopener" data-i18n="documentation"></a>
        <label class="language-picker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"></path></svg><select data-language-select data-i18n-aria-label="language"><option value="en" lang="en">English</option><option value="ja" lang="ja">日本語</option><option value="zh-CN" lang="zh-CN">简体中文</option></select></label>
      </footer>
    </div>
  </div>
  <div class="toast" id="toast" role="status" aria-live="polite" hidden>
    <div class="toast-text">
      <strong id="toast-title"></strong>
      <p id="toast-detail" hidden></p>
    </div>
    <button type="button" class="quiet icon-only" id="toast-close" data-i18n-aria-label="dismissMessage">✕</button>
  </div>
  <div class="rule-example-popover" id="rule-example-popover" popover="auto" role="dialog" aria-labelledby="rule-example-title" aria-describedby="rule-example-command">
    <span class="rule-example-label" id="rule-example-label"></span>
    <strong id="rule-example-title"></strong>
    <p id="rule-example-description"></p>
    <code id="rule-example-command"></code>
  </div>
  <dialog class="confirm-dialog" id="confirm-dialog" aria-labelledby="confirm-dialog-title" aria-describedby="confirm-dialog-body confirm-dialog-detail">
    <form method="dialog">
      <h2 id="confirm-dialog-title"></h2>
      <p id="confirm-dialog-body"></p>
      <div class="dialog-rows" id="confirm-dialog-rows" hidden></div>
      <p class="dialog-detail"><code id="confirm-dialog-detail"></code></p>
      <div class="dialog-actions">
        <button type="submit" id="confirm-dialog-cancel" value="cancel" data-i18n="cancel"></button>
        <button type="submit" class="danger" id="confirm-dialog-confirm" value="confirm"></button>
      </div>
    </form>
  </dialog>
  <dialog class="confirm-dialog tester-dialog" id="tester-dialog" aria-labelledby="tester-label" aria-describedby="tester-help">
    <form id="tester-form">
      <h2 id="tester-label" data-i18n="testCommand"></h2>
      <p id="tester-help" data-i18n="testerHelp"></p>
      <div class="input-row">
        <label class="prompt-field"><span class="prompt" aria-hidden="true">$</span><input type="text" id="tester-input" class="mono" autocomplete="off" spellcheck="false" placeholder="git push --force" aria-labelledby="tester-label"></label>
        <button type="submit" class="primary" id="tester-run" data-i18n="test"></button>
      </div>
      <div id="tester-result" class="notice" aria-live="polite" hidden></div>
      <div class="dialog-actions">
        <button type="button" id="tester-close" data-i18n="close"></button>
      </div>
    </form>
  </dialog>
  <dialog class="confirm-dialog report-dialog" id="report-dialog" aria-labelledby="report-dialog-title" aria-describedby="report-dialog-body">
    <form method="dialog">
      <h2 id="report-dialog-title" data-i18n="reportDialogTitle"></h2>
      <p id="report-dialog-body" data-i18n-html="reportDialogBody"></p>
      <label class="report-field"><span data-i18n="reportWhy"></span><textarea id="report-why" data-i18n-placeholder="reportWhyPlaceholder"></textarea></label>
      <label class="report-field"><span data-i18n="reportTitleField"></span><input id="report-title" type="text" spellcheck="false"></label>
      <label class="report-field"><span data-i18n="reportCommandField"></span><textarea id="report-command" spellcheck="false"></textarea></label>
      <label class="report-field"><span data-i18n="reportEntryField"></span><textarea id="report-entry" spellcheck="false"></textarea></label>
      <div class="dialog-actions">
        <button type="submit" id="report-dialog-cancel" value="cancel" data-i18n="cancel"></button>
        <button type="submit" class="primary" id="report-dialog-open" value="report" data-i18n="openGitHubForm"></button>
      </div>
    </form>
  </dialog>
  <script>
// src/gui/frontend/gui-data.ts
var guiData = JSON.parse(document.getElementById("ccsn-data")?.textContent ?? "");

// src/gui/frontend/locales/en.ts
var count = (value) => value.toLocaleString("en");
var plural = (value, one, many) => \`\${count(value)} \${value === 1 ? one : many}\`;
var days = (value) => plural(value, "day", "days");
var en = {
  navSections: "Sections",
  navOverview: "Overview",
  navActivity: "Activity",
  navProtections: "Protections",
  navCustomRules: "Custom rules",
  navAgents: "Agents",
  navSettings: "Settings",
  navUnsaved: "Unsaved",
  documentation: "Documentation",
  loading: "Loading…",
  dismissMessage: "Dismiss message",
  cancel: "Cancel",
  close: "Close",
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Copy failed",
  add: "Add",
  reset: "Reset",
  resetAll: "Reset all",
  repair: "Repair",
  save: "Save",
  discard: "Discard",
  savingStatus: "Saving…",
  saveFailed: "Save failed",
  reloadPage: "Reload the page.",
  unknownValue: "unknown",
  requestFailed: (status) => \`Request failed (status \${status}).\`,
  switchOn: "On",
  switchOff: "Off",
  stateOn: "on",
  stateOff: "off",
  stateDefault: "default",
  listSeparator: ", ",
  settingChange: (name, value) => \`\${name}: \${value}\`,
  dayUnit: (value) => value === 1 ? "day" : "days",
  dayCount: days,
  lastDays: (value) => \`last \${days(value)}\`,
  lastDaysOption: (value) => \`Last \${days(value)}\`,
  ruleCount: (value) => plural(value, "rule", "rules"),
  blockCount: (value) => plural(value, "block", "blocks"),
  pathCount: (value) => plural(value, "path", "paths"),
  justNow: "just now",
  today: "Today",
  yesterday: "Yesterday",
  overviewIntro: "What CC Safety Net has been doing on this machine.",
  needsAttention: "Needs attention",
  recentBlocks: "Recent blocks",
  allActivity: "All activity",
  topRules: "Most-triggered rules",
  statusRepair: "Your policy file needs repair",
  statusCheckingAgents: "Checking your agents…",
  statusNoAgent: "Not protecting any agent yet",
  statusPartlyProtected: "Partly protected",
  statusProtected: "Protected",
  commandProtectionIsOff: "Command protection is off",
  secretProtectionIsOff: "Secret protection is off",
  secretProtectionIsOn: "Secret protection on",
  presetFact: (preset, customized) => \`\${preset} preset\${customized ? ", customized" : ""}\`,
  commandRulesOn: (value) => \`\${count(value)} command rules on\`,
  hookActiveIn: (agents) => \`Hook active in \${agents}\`,
  agentCount: (value) => plural(value, "agent", "agents"),
  installHook: "Install a hook",
  configure: "Configure",
  review: "Review",
  fix: "Fix",
  releaseNotes: "Release notes",
  hookDisabledAttention: (agent) => \`\${agent} is detected but its hook is disabled.\`,
  suspectAttention: (blocks, window2) => \`\${plural(blocks, "block", "blocks")} in the last \${days(window2)} \${blocks === 1 ? "looks" : "look"} like a false positive.\`,
  guardErrorAttention: (errors, window2) => \`\${plural(errors, "guard error", "guard errors")} in the last \${days(window2)}: commands blocked because evaluation failed, not by policy.\`,
  updateAttention: (version) => \`Version \${version} is available.\`,
  tileBlocked: "Blocked",
  tileChecked: "Commands checked",
  perDayChart: (noun, values) => \`\${noun} per day, oldest to newest: \${values}\`,
  nothingBlocked: (window2) => \`Nothing was blocked in the last \${days(window2)}.\`,
  noCommandRecorded: "(no command recorded)",
  guardError: "guard error",
  noRuleBlocked: "No rule has blocked anything yet.",
  couldNotLoadActivity: (error) => \`Could not load activity: \${error}\`,
  starEvidence: (blocked, window2) => \`CC Safety Net has blocked <strong>\${count(blocked)}</strong> risky \${blocked === 1 ? "command" : "commands"} on this machine in the last \${days(window2)}.\`,
  starIfSaved: "If that saved your work, star the project on GitHub.",
  starIfUseful: "If CC Safety Net is useful to you, star it on GitHub.",
  starOnGitHub: "Star on GitHub",
  starButtonLabel: "Star CC Safety Net on GitHub",
  starLinkLabel: "Star CC Safety Net on GitHub (opens github.com)",
  starred: "Starred. Thank you.",
  starredLabel: "CC Safety Net starred on GitHub",
  activityIntro: "Commands your agents ran, newest first. Commands are secret-redacted when they are logged.",
  refreshActivity: "Refresh activity",
  decisionFilter: "Decision",
  searchActivity: "Search activity",
  searchActivityPlaceholder: "Search commands or rule IDs",
  agentFilter: "Agent",
  timeWindow: "Time window",
  loadingActivity: "Loading activity…",
  decisionBlocked: "Blocked",
  decisionAllowed: "Allowed",
  decisionError: "Error",
  filterErrors: "Errors",
  filterSuspect: "Likely false positive",
  filterAll: "All",
  allAgents: "All agents",
  showingBlocksOf: "Showing blocks of",
  showAllBlocks: "Show all blocks",
  noFilterMatch: "Nothing matches these filters.",
  showAllActivity: "Show all activity",
  noLogEntries: "No audit log entries match.",
  showingEntries: (shown, total, window2) => \`Showing \${count(shown)} of \${plural(total, "entry", "entries")} from the last \${days(window2)}.\`,
  activityTruncated: "Only the newest 500 entries of each decision are listed. Older entries still count toward the totals.",
  unreadableLogs: (files) => \`\${plural(files, "log file", "log files")} could not be read, so this list is incomplete.\`,
  detailFullCommand: "Full command",
  detailReason: "Reason",
  detailRule: "Rule",
  detailFolder: "Folder",
  detailTime: "Time",
  showCustomRule: "Show this custom rule",
  showProtection: "Show this protection",
  reportFalsePositive: "Report false positive",
  blockInFuture: "Block this in future",
  copyLogEntry: "Copy log entry",
  notAvailable: "Not available",
  reportTooLong: "Report too long to prefill",
  reportFieldCopied: (fields, fieldCount) => fieldCount === 1 ? \`The \${fields} was copied to your clipboard. Paste it into the form on GitHub.\` : \`The \${fields} were copied to your clipboard. Paste them into the form on GitHub.\`,
  reportFieldLeftOut: (fields, fieldCount) => \`The \${fields} \${fieldCount === 1 ? "was" : "were"} left out. Copy the log entry from Activity and paste it into the form on GitHub.\`,
  reportFieldJoiner: " and ",
  reportNameTitle: "title",
  reportNameExpected: "explanation",
  reportNameCommand: "command",
  reportNameEntry: "log entry",
  reportDialogTitle: "Report a false positive",
  reportDialogBody: "This opens a prefilled public GitHub issue form. Nothing is sent until you submit it there. Paths were replaced with <code>&lt;project&gt;</code> and <code>~</code>; edit anything else you would rather not publish.",
  reportWhy: "Why should it have been allowed? (optional)",
  reportWhyPlaceholder: "What was the agent trying to do, and what makes the command safe there?",
  reportTitleField: "Title",
  reportCommandField: "Blocked command",
  reportEntryField: "Audit log entry",
  openGitHubForm: "Open GitHub form",
  policyIntro: "Choose what CC Safety Net blocks. Changes apply after you save.",
  policyScope: "Policy you are editing",
  myPolicy: "My policy",
  projectPolicy: "Project policy",
  testCommand: "Test a command",
  editingProjectPolicy: "Editing the project policy",
  projectBarHelp: \`Only settings tagged <span class="project-chip">Project</span> are written. Everything else keeps following each person's own policy. Click a Project tag to stop setting that field.\`,
  changeFolder: "Change folder…",
  repairHelp: "Repair keeps every valid setting and rewrites the file. If the JSON cannot be read at all, defaults are restored.",
  safetyPreset: "Safety preset",
  safetyPresetSub: "Each preset includes everything in the one before it.",
  advancedSettings: "Advanced settings",
  advancedSettingsSub: "Individual checks and linked worktrees",
  searchProtections: "Search protections",
  searchProtectionsPlaceholder: "Type / to search by name, path or rule ID",
  protectionsShown: "Which protections to show",
  showChanged: "Changed from default",
  commandProtection: "Command protection",
  secretProtection: "Secret protection",
  pathsTitle: "Exceptions and extra paths",
  pathsSub: "Paths can be absolute or start with <code>~/</code>. Paste several lines to add many at once. Paths that cover your home directory are rejected.",
  allowPathsLabel: "Allow recursive deletes in",
  allowPathsHelp: "Recursive deletes inside these paths are not blocked, like a scratch folder under <code>/tmp</code>.",
  allowPathsPlaceholder: "/absolute/path or ~/path",
  denyPathsLabel: "Always block access to",
  denyPathsHelp: "These paths and everything inside them are blocked while secret protection is on.",
  denyPathsPlaceholder: "path/to/protect",
  secretAllowPathsLabel: "Paths exempt from secret patterns",
  secretAllowPathsHelp: "Files, folders, or one file name under a folder such as <code>~/code/**/.env.local</code>. Deny paths and coding agent credentials stay protected.",
  policyJson: "Policy JSON",
  rawReadOnly: "Read-only. Mirrors the settings above.",
  rawOnDisk: "The file as it is on disk.",
  rawProjectFields: (path) => \`Only the fields set by this project. Written to \${path}.\`,
  unsavedChanges: "Unsaved changes",
  unsavedChangeCount: (changes) => plural(changes, "unsaved change", "unsaved changes"),
  changeSeparator: "; ",
  moreChanges: (changes) => \`; and \${count(changes)} more\`,
  reviewAndApply: "Review and apply",
  presetStandard: "Standard",
  presetStandardDescription: "Blocks recognizable destructive commands and reading sensitive files. Recommended for normal coding.",
  presetStrict: "Strict",
  presetStrictDescription: "Also blocks commands it cannot fully parse, listing sensitive paths, and curl or wget uploads to remote hosts. Occasional false positives on advanced shell.",
  presetParanoid: "Paranoid",
  presetParanoidDescription: "Also blocks rm -rf inside your project and interpreter one-liners. Expect more false positives. Use it for untrusted agents or high-stakes repos.",
  capabilityFailClosed: "Fail closed",
  capabilityFailClosedDescription: "Block commands the parser cannot fully understand and curl or wget uploads to remote hosts.",
  capabilityParanoidRm: "Paranoid rm -rf checks",
  capabilityParanoidRmDescription: "Block rm -rf inside the project, except temp paths.",
  capabilityParanoidInterpreters: "Paranoid interpreters",
  capabilityParanoidInterpretersDescription: "Block interpreter one-liners such as python -c.",
  presetLabel: "Preset",
  presetCustomized: (preset) => \`\${preset}, customized\`,
  fromPresetOption: (enabled) => \`From preset (\${enabled ? "on" : "off"})\`,
  fromPreset: "from preset",
  forcedOn: "forced on",
  forcedOff: "forced off",
  alwaysOn: "Always on",
  alwaysOff: "Always off",
  cannotTurnOff: "can't be turned off",
  worktreeDiscard: "Allow discarding local changes in linked git worktrees",
  worktreeDiscardHelp: "Only relaxes the discard checks inside linked worktrees.",
  worktreeChange: "Discarding changes in linked worktrees",
  allowed: "allowed",
  blocked: "blocked",
  allowPathsChange: "Allowed delete paths",
  denyPathsChange: "Always-blocked paths",
  secretAllowPathsChange: "Secret pattern exemptions",
  pathsAdded: (paths) => \`\${count(paths)} added\`,
  pathsRemoved: (paths) => \`\${count(paths)} removed\`,
  changedByYou: "Changed by you",
  forcedInAdvanced: (capability, enabled) => \`\${capability} forced \${enabled ? "on" : "off"} in Advanced\`,
  setByEnvironment: "Set by environment",
  setByEnvironmentVariable: (variable) => \`Set by environment: \${variable}\`,
  needsPreset: (preset) => \`Needs the \${preset} preset\`,
  offByDefault: "Off by default",
  customMessageNote: "Custom message",
  customMessageCount: (messages) => plural(messages, "custom message", "custom messages"),
  customMessageChange: "custom message",
  builtInMessageChange: "built-in message",
  blockMessage: "Block message",
  blockMessageFor: (rule) => \`Block message for \${rule}\`,
  agentIsTold: "Agent is told",
  ruleMessageLabel: "What the agent is told",
  ruleMessageBuiltIn: (reason) => \`Built-in: \${reason}\`,
  ruleMessageUseBuiltIn: "Start from this",
  ruleMessageBuiltInVaries: "(the built-in reason for the blocked command)",
  ruleMessageIntentLabel: "What the agent should do next",
  ruleMessageIntentHelp: "Sets the closing line of the message.",
  ruleMessageIntentBuiltIn: (intent) => \`Built-in: \${intent}\`,
  intentHardStop: "Stop and report to me",
  intentUseAlternative: "Use the alternative in the message",
  intentScopeDown: "Retry with a narrower target",
  intentManualOnly: "Ask me to run it myself",
  intentStopAndExplain: "Simplify the command, or report to me",
  ruleMessagePreview: "Preview of the block message",
  ruleMessageFootnote: "The rule still blocks. One message covers every command it blocks.",
  ruleMessageRuleOff: "This rule is off, so the message is not shown.",
  shortenMessage: (characters) => \`Shorten by \${plural(characters, "character", "characters")} to save.\`,
  blockMessageTooLong: (limit) => \`A block message is longer than \${count(limit)} characters.\`,
  ruleMessageAskNote: (strict) => \`Below the \${strict} preset, an agent that can ask for approval shows this rule as a prompt with its own closing line.\`,
  ruleMessageRemove: "Remove message",
  done: "Done",
  editBlockMessage: "Edit its message",
  customizeMessage: "Customize message",
  offCount: (rules) => \`\${count(rules)} off\`,
  commandRuleSummary: (on, off, always) => \`\${count(on)} on · \${count(off)} off · \${count(always)} always on\`,
  commandProtectionOffSummary: "Off. Built-in rules are not enforced; catastrophic and custom rules still apply. Your rule settings are kept.",
  secretRuleSummary: (on, off) => \`\${count(on)} on · \${count(off)} off\`,
  secretProtectionOffSummary: "Off. Sensitive files and deny paths are not blocked. Your rule settings and paths are kept.",
  noCommandProtectionMatch: "No command protections match.",
  noSecretProtectionMatch: "No secret protections match.",
  aboutRule: (rule) => \`About \${rule}\`,
  protectedPaths: "Protected paths",
  protectedPathsFor: (rule) => \`Protected paths for \${rule}\`,
  toggleGroup: (group) => \`Turn all \${group} on or off\`,
  toggleAll: "Turn all on or off",
  secretCategoryBasename: "Sensitive file names",
  secretCategoryPattern: "Sensitive file name patterns",
  secretCategoryHomePath: "Sensitive home folders",
  secretCategoryVariant: "Key file name variants",
  secretCategoryExtension: "Sensitive file extensions",
  secretCategoryExtensionPattern: "Sensitive extension patterns",
  secretCategoryCredential: "Coding agent credentials",
  secretCategoryConfig: "Coding agent settings",
  inheritedChip: "Inherited",
  projectChip: "Project",
  projectChipTitle: "Set by this project. Click to stop setting it.",
  projectChipLabel: (field) => \`Set by project: \${field}. Activate to inherit again.\`,
  commandProtectionOffBanner: "Command protection is off: built-in destructive command rules are not enforced. Catastrophic and custom rules still apply.",
  secretProtectionOffBanner: "Secret protection is off: sensitive files and deny paths are not blocked.",
  fallbackConfigBanner: (reason) => \`A fallback configuration is being enforced: \${reason}\`,
  openProtections: "Open Protections",
  environmentRaises: (variables) => \`An environment variable raises protection beyond these settings: \${variables}\`,
  removePath: (path) => \`Remove \${path}\`,
  notAdded: (paths, error) => \`Not added: \${paths}. \${error}\`,
  alreadyListed: (paths) => \`Already listed: \${paths}\`,
  previewFailed: "Preview failed",
  couldNotTest: (error) => \`Could not test this command: \${error}\`,
  testerAllowed: "<strong>Allowed.</strong> No rule blocks this command.",
  createRuleToBlock: "Create a rule to block it",
  testerBlocked: (rule) => rule ? \`<strong>Blocked</strong> by \${rule}.\` : "<strong>Blocked</strong>.",
  blockedPart: "Blocked part:",
  testerHelp: "Checks a command against the Protections settings, including unsaved changes and custom rules. Nothing is run.",
  test: "Test",
  notCreatedYet: " (not created yet)",
  projectPolicyChanges: "The project policy changes these settings:",
  restoredDraft: "Restored your unsaved changes",
  couldNotLoadPolicy: "Could not load your policy",
  projectPolicyUnavailable: "Project policy unavailable",
  repairFirst: "Repair your policy first",
  repairBeforeProject: "Your own policy file must be repaired before you can edit a project policy.",
  policyNotLoaded: "Your policy has not loaded yet",
  discardUnsavedTitle: "Discard unsaved changes?",
  discardBeforeProject: "A project policy starts from your saved policy. Save your changes first, or discard them here.",
  discardChanges: "Discard changes",
  discardDraftTitle: "Discard this project draft?",
  discardDraft: "Discard draft",
  switchFolderDiscards: "Switching folders discards this draft.",
  folderPickerFailed: "Could not open the folder picker",
  projectChangesUnwritten: "Your project changes have not been written anywhere yet.",
  backToOwnPolicy: "Back to your own policy",
  discardDraftChangesTitle: "Discard changes to this draft?",
  discardDraftChangesBody: "The draft goes back to the settings this project already has.",
  changesDiscarded: "Changes discarded",
  projectDraftReloaded: "Project draft reloaded",
  projectFolderChanged: "The project folder changed",
  projectFolderChangedBody: "The draft was reloaded for the new folder. Review it again before applying.",
  invalidProjectFile: "The existing project policy file is invalid and will be replaced.",
  noEffectiveChange: "No change to the effective policy.",
  diffSetting: "Setting",
  diffNow: "Now",
  diffAfter: "After",
  unset: "(unset)",
  reviewFailed: "Review failed",
  reviewAgain: "Review again",
  draftChangedDuringReview: "The draft changed while the review was loading.",
  applyProjectTitle: "Apply this project policy?",
  applyProjectBody: "Everyone who works in this project gets these settings on top of their own policy.",
  applyProject: "Apply project policy",
  applyingStatus: "Applying…",
  applyFailed: "Apply failed",
  projectApplied: "Project policy applied",
  repairBeforeSaving: "Repair your policy before saving",
  policySaved: "Policy saved",
  discardUnsavedBody: "Every change since your last save will be undone.",
  discardingStatus: "Discarding…",
  repairTitle: "Repair your policy file?",
  repairBody: "Valid settings are kept and invalid ones are dropped. If the JSON cannot be read at all, defaults are restored.",
  repairingStatus: "Repairing…",
  repairFailed: "Repair failed",
  policyRepaired: "Policy repaired",
  nothingToReset: "Nothing to reset: every rule already uses its default",
  resetRulesTitle: "Reset every rule to its default?",
  resetRulesBody: (secret) => \`All \${secret ? "secret" : "command"} rules go back to the setting their preset gives them. You can still discard before saving.\`,
  resetRules: "Reset rules",
  turnOffSecretTitle: "Turn off secret protection?",
  turnOffCommandTitle: "Turn off command protection?",
  turnOffSecretBody: "Sensitive files, coding agent credentials, and deny paths stop being blocked until you turn this back on.",
  turnOffCommandBody: "Built-in destructive git, filesystem, and execution rules stop blocking commands until you turn this back on.",
  catastrophicStillApply: "Catastrophic and custom rules still apply.",
  turnOff: "Turn off",
  rulesIntro: "Your own blocking rules from rulebooks, enforced on top of the built-in protections.",
  refreshRules: "Refresh custom rules",
  problems: "Problems",
  problemsSub: "An error means a rulebook was skipped and none of its rules are enforced.",
  rulebooks: "Rulebooks",
  rulebooksSub: "Read-only. Rules are shown as they are enforced.",
  loadingRules: "Loading rules…",
  createRule: "Create a rule",
  createRuleSub: "Describe the rule and copy a ready-made prompt for your coding agent. CC Safety Net does not write rulebooks itself.",
  appliesTo: "Applies to",
  ruleScope: "Rule scope",
  thisProject: "This project",
  allProjects: "All projects",
  projectFolder: "Project folder",
  chooseFolder: "Choose…",
  projectFolderHint: "Where the rulebook is written. Defaults to the folder this GUI was started from.",
  ruleRequest: "What should be blocked?",
  ruleRequestPlaceholder: "Block terraform destroy in this project",
  ruleRequestHint: "Rules match a command, its subcommands, and exact arguments, not file paths or patterns.",
  tryExamples: "Try:",
  exampleSuggest: "Suggest rules",
  exampleSuggestRequest: "read my package.json and suggest blocking rules",
  exampleBlock: "Block a command",
  exampleBlockRequest: "set up rules to block all terraform destroy commands",
  exampleVerify: "Verify rules",
  exampleVerifyRequest: "verify my rules and fix any errors",
  copyPrompt: "Copy prompt",
  allRulebooksSkipped: "Every rulebook was skipped because of errors, so no custom rule is enforced. See Problems above.",
  noCustomRules: "No custom rules yet. Use <strong>Create a rule</strong> below, or run <code>npx -y cc-safety-net rule init</code>.",
  blocksWhenArgument: "Blocks when any of these arguments is present:",
  customRuleMissing: (rule) => \`\${rule} is not in any rulebook\`,
  couldNotLoadRules: (error) => \`Could not load rules: \${error}\`,
  folderPickerUnavailable: "The folder picker is not available",
  typeFolderInstead: (error) => \`\${error}. Type the project folder instead.\`,
  rulesNotLoaded: "Rules have not loaded yet",
  refreshAndRetry: "Click Refresh and try again.",
  describeRuleFirst: "Describe what should be blocked first",
  enterProjectFolder: "Enter the project folder the rule belongs to",
  promptCopied: "Prompt copied",
  pasteIntoAgent: "Paste it into your coding agent.",
  agentsIntro: "Install or remove the CC Safety Net hook for each coding agent on this machine.",
  refreshAgents: "Refresh agents",
  checkingAgents: "Checking agents…",
  hookInstalled: "Hook installed",
  hookDisabled: "Hook disabled",
  hookStatusUnknown: "Status unknown: its settings file could not be read",
  uninstalling: "Uninstalling…",
  installing: "Installing…",
  uninstall: "Uninstall",
  enable: "Enable",
  install: "Install",
  notDetected: "Not detected",
  installedAgents: "Installed",
  detectedAgents: "Detected on this machine",
  noHookYet: "No agent has the hook yet. Install it for each agent you use; until then its commands are not checked.",
  missingAgents: "Not detected on this machine",
  couldNotCheckAgents: (error) => \`Could not check agents: \${error}\`,
  installFailed: "Install failed",
  uninstallFailed: "Uninstall failed",
  settingsIntro: "Appearance, log retention, file locations, and maintenance.",
  appearance: "Appearance",
  theme: "Theme",
  themeAuto: "Auto",
  themeLight: "Light",
  themeDark: "Dark",
  preferenceHint: "Remembered on this computer.",
  language: "Language",
  preferenceSaveFailed: "Could not save this preference",
  auditLog: "Audit log",
  keepLogsFor: "Keep logs for",
  retentionNote: "Every checked command is logged. Lowering this deletes older entries, and Activity can only look back this far.",
  logFolder: "Log folder",
  copyLogFolder: "Copy the log folder path",
  files: "Files",
  policyFile: "Policy file",
  copyPolicyPath: "Copy the policy file path",
  copyProjectPolicyPath: "Copy the project policy path",
  about: "About",
  platform: "Platform",
  dangerZone: "Danger zone",
  resetPolicy: "Reset policy",
  resetPolicyHelp: "Replace your policy file with the defaults. This cannot be undone.",
  repairInProtectionsFirst: "Repair your policy file in Protections first.",
  leaveProjectDraftFirst: "Apply or leave your project policy draft first.",
  saveProtectionsFirst: "Save or discard your unsaved Protections changes first.",
  retentionRange: (min, max) => \`Enter a whole number of days from \${count(min)} to \${count(max)}.\`,
  retentionUnchanged: "Retention unchanged",
  shortenRetentionTitle: (window2) => \`Keep logs for only \${days(window2)}?\`,
  shortenRetentionBody: (window2) => \`Log entries older than \${days(window2)} are deleted on the next cleanup and cannot be recovered.\`,
  shortenRetention: "Shorten retention",
  retentionSaved: (window2) => \`Logs are now kept for \${days(window2)}\`,
  resetUnavailable: "Reset unavailable",
  resetPolicyTitle: "Reset your policy?",
  resetPolicyBody: "Your policy file is replaced with the defaults. Every customization is lost.",
  resettingStatus: "Resetting…",
  resetFailed: "Reset failed",
  policyReset: "Policy reset to the defaults"
};

// src/gui/frontend/locales/ja.ts
var count2 = (value) => value.toLocaleString("ja");
var days2 = (value) => \`\${count2(value)} 日間\`;
var ja = {
  navSections: "セクション",
  navOverview: "概要",
  navActivity: "アクティビティ",
  navProtections: "保護",
  navCustomRules: "カスタムルール",
  navAgents: "エージェント",
  navSettings: "設定",
  navUnsaved: "未保存",
  documentation: "ドキュメント",
  loading: "読み込み中…",
  dismissMessage: "メッセージを閉じる",
  cancel: "キャンセル",
  close: "閉じる",
  copy: "コピー",
  copied: "コピーしました",
  copyFailed: "コピーできませんでした",
  add: "追加",
  reset: "リセット",
  resetAll: "すべてリセット",
  repair: "修復",
  save: "保存",
  discard: "破棄",
  savingStatus: "保存中…",
  saveFailed: "保存できませんでした",
  reloadPage: "ページを再読み込みしてください。",
  unknownValue: "不明",
  requestFailed: (status) => \`リクエストに失敗しました（ステータス \${status}）。\`,
  switchOn: "オン",
  switchOff: "オフ",
  stateOn: "オン",
  stateOff: "オフ",
  stateDefault: "既定",
  listSeparator: "、",
  settingChange: (name, value) => \`\${name}：\${value}\`,
  dayUnit: () => "日",
  dayCount: days2,
  lastDays: (value) => \`過去 \${days2(value)}\`,
  lastDaysOption: (value) => \`過去 \${days2(value)}\`,
  ruleCount: (value) => \`\${count2(value)} 件のルール\`,
  blockCount: (value) => \`\${count2(value)} 件のブロック\`,
  pathCount: (value) => \`\${count2(value)} 件のパス\`,
  justNow: "たった今",
  today: "今日",
  yesterday: "昨日",
  overviewIntro: "このマシンでの CC Safety Net の動作状況です。",
  needsAttention: "要確認",
  recentBlocks: "最近のブロック",
  allActivity: "すべてのアクティビティ",
  topRules: "ブロックの多いルール",
  statusRepair: "ポリシーファイルの修復が必要です",
  statusCheckingAgents: "エージェントを確認中…",
  statusNoAgent: "まだどのエージェントも保護していません",
  statusPartlyProtected: "一部のみ保護されています",
  statusProtected: "保護されています",
  commandProtectionIsOff: "コマンド保護はオフです",
  secretProtectionIsOff: "シークレット保護はオフです",
  secretProtectionIsOn: "シークレット保護オン",
  presetFact: (preset, customized) => \`\${preset} プリセット\${customized ? "（カスタマイズ済み）" : ""}\`,
  commandRulesOn: (value) => \`コマンドルール \${count2(value)} 件がオン\`,
  hookActiveIn: (agents) => \`\${agents} でフックが有効\`,
  agentCount: (value) => \`\${count2(value)} 個のエージェント\`,
  installHook: "フックをインストール",
  configure: "設定する",
  review: "確認",
  fix: "修正",
  releaseNotes: "リリースノート",
  hookDisabledAttention: (agent) => \`\${agent} を検出しましたが、フックが無効です。\`,
  suspectAttention: (blocks, window2) => \`過去 \${days2(window2)}のブロックのうち \${count2(blocks)} 件は誤検知の可能性があります。\`,
  guardErrorAttention: (errors, window2) => \`過去 \${days2(window2)}にガードエラーが \${count2(errors)} 件ありました。ポリシーではなく、評価の失敗によってブロックされたコマンドです。\`,
  updateAttention: (version) => \`バージョン \${version} が利用可能です。\`,
  tileBlocked: "ブロック",
  tileChecked: "チェックしたコマンド",
  perDayChart: (noun, values) => \`1 日ごとの\${noun}（古い順）：\${values}\`,
  nothingBlocked: (window2) => \`過去 \${days2(window2)}にブロックされたものはありません。\`,
  noCommandRecorded: "（コマンドの記録なし）",
  guardError: "ガードエラー",
  noRuleBlocked: "まだどのルールもブロックしていません。",
  couldNotLoadActivity: (error) => \`アクティビティを読み込めませんでした：\${error}\`,
  starEvidence: (blocked, window2) => \`CC Safety Net は過去 \${days2(window2)}に、このマシンで危険なコマンドを <strong>\${count2(blocked)}</strong> 件ブロックしました。\`,
  starIfSaved: "これで作業が守られたなら、GitHub でスターをお願いします。",
  starIfUseful: "CC Safety Net が役に立ったら、GitHub でスターをお願いします。",
  starOnGitHub: "GitHub でスター",
  starButtonLabel: "GitHub で CC Safety Net にスターを付ける",
  starLinkLabel: "GitHub で CC Safety Net にスターを付ける（github.com を開きます）",
  starred: "スターを付けました。ありがとうございます。",
  starredLabel: "GitHub で CC Safety Net にスター済み",
  activityIntro: "エージェントが実行したコマンドを新しい順に表示します。コマンド内のシークレットは、ログに記録する時点でマスクします。",
  refreshActivity: "アクティビティを更新",
  decisionFilter: "判定",
  searchActivity: "アクティビティを検索",
  searchActivityPlaceholder: "コマンドまたはルール ID で検索",
  agentFilter: "エージェント",
  timeWindow: "期間",
  loadingActivity: "アクティビティを読み込み中…",
  decisionBlocked: "ブロック",
  decisionAllowed: "許可",
  decisionError: "エラー",
  filterErrors: "エラー",
  filterSuspect: "誤検知の可能性",
  filterAll: "すべて",
  allAgents: "すべてのエージェント",
  showingBlocksOf: "次のコマンドのブロックを表示中：",
  showAllBlocks: "すべてのブロックを表示",
  noFilterMatch: "この絞り込み条件に一致する項目はありません。",
  showAllActivity: "すべてのアクティビティを表示",
  noLogEntries: "一致する監査ログのエントリはありません。",
  showingEntries: (shown, total, window2) => \`過去 \${days2(window2)}の \${count2(total)} 件中 \${count2(shown)} 件を表示しています。\`,
  activityTruncated: "判定ごとに新しいほうから 500 件だけを表示します。それより古いエントリも合計には含まれます。",
  unreadableLogs: (files) => \`\${count2(files)} 件のログファイルを読み込めなかったため、この一覧は不完全です。\`,
  detailFullCommand: "コマンド全体",
  detailReason: "理由",
  detailRule: "ルール",
  detailFolder: "フォルダー",
  detailTime: "日時",
  showCustomRule: "このカスタムルールを表示",
  showProtection: "この保護を表示",
  reportFalsePositive: "誤検知を報告",
  blockInFuture: "今後はブロックする",
  copyLogEntry: "ログエントリをコピー",
  notAvailable: "利用できません",
  reportTooLong: "報告が長すぎて事前入力できません",
  reportFieldCopied: (fields) => \`\${fields}をクリップボードにコピーしました。GitHub のフォームに貼り付けてください。\`,
  reportFieldLeftOut: (fields) => \`\${fields}は含めていません。アクティビティからログエントリをコピーし、GitHub のフォームに貼り付けてください。\`,
  reportFieldJoiner: "と",
  reportNameTitle: "タイトル",
  reportNameExpected: "説明",
  reportNameCommand: "コマンド",
  reportNameEntry: "ログエントリ",
  reportDialogTitle: "誤検知を報告",
  reportDialogBody: "入力済みの公開 GitHub Issue フォームを開きます。そこで送信するまで何も送信されません。パスは <code>&lt;project&gt;</code> と <code>~</code> に置き換えてあります。それ以外に公開したくない内容があれば編集してください。",
  reportWhy: "許可されるべきだった理由（任意）",
  reportWhyPlaceholder: "エージェントは何をしようとしていて、なぜその場面ではこのコマンドが安全なのですか？",
  reportTitleField: "タイトル",
  reportCommandField: "ブロックされたコマンド",
  reportEntryField: "監査ログのエントリ",
  openGitHubForm: "GitHub のフォームを開く",
  policyIntro: "CC Safety Net がブロックする対象を選びます。変更は保存後に反映されます。",
  policyScope: "編集中のポリシー",
  myPolicy: "自分のポリシー",
  projectPolicy: "プロジェクトポリシー",
  testCommand: "コマンドをテスト",
  editingProjectPolicy: "プロジェクトポリシーを編集中",
  projectBarHelp: '<span class="project-chip">プロジェクト</span> タグの付いた設定だけが書き込まれます。それ以外の設定は引き続き各自のポリシーに従います。プロジェクトタグをクリックすると、その項目の設定を解除します。',
  changeFolder: "フォルダーを変更…",
  repairHelp: "修復すると、有効な設定をすべて残してファイルを書き直します。JSON をまったく読み取れない場合は既定値に戻します。",
  safetyPreset: "安全プリセット",
  safetyPresetSub: "各プリセットは、1 つ前のプリセットの内容をすべて含みます。",
  advancedSettings: "詳細設定",
  advancedSettingsSub: "個別のチェックとリンクされたワークツリー",
  searchProtections: "保護を検索",
  searchProtectionsPlaceholder: "/ キーで名前・パス・ルール ID を検索",
  protectionsShown: "表示する保護",
  showChanged: "既定から変更",
  commandProtection: "コマンド保護",
  secretProtection: "シークレット保護",
  pathsTitle: "例外と追加のパス",
  pathsSub: "パスは絶対パスか <code>~/</code> で始まるパスで指定します。複数行を貼り付けるとまとめて追加できます。ホームディレクトリ全体を含むパスは受け付けません。",
  allowPathsLabel: "再帰削除を許可する場所",
  allowPathsHelp: "これらのパス内での再帰削除はブロックしません。<code>/tmp</code> 以下の作業用フォルダーなどに使います。",
  allowPathsPlaceholder: "/absolute/path または ~/path",
  denyPathsLabel: "常にアクセスをブロックする場所",
  denyPathsHelp: "シークレット保護がオンの間は、これらのパスとその配下をすべてブロックします。",
  denyPathsPlaceholder: "path/to/protect",
  secretAllowPathsLabel: "シークレットパターンの対象外とするパス",
  secretAllowPathsHelp: "ファイル、フォルダー、または <code>~/code/**/.env.local</code> のようなフォルダー配下のファイル名を指定します。拒否パスとコーディングエージェントの資格情報は引き続き保護されます。",
  policyJson: "ポリシー JSON",
  rawReadOnly: "読み取り専用。上の設定を反映しています。",
  rawOnDisk: "ディスク上のファイルそのままです。",
  rawProjectFields: (path) => \`このプロジェクトが設定する項目だけです。\${path} に書き込みます。\`,
  unsavedChanges: "未保存の変更",
  unsavedChangeCount: (changes) => \`\${count2(changes)} 件の未保存の変更\`,
  changeSeparator: "／",
  moreChanges: (changes) => \`／ほか \${count2(changes)} 件\`,
  reviewAndApply: "確認して適用",
  presetStandard: "Standard",
  presetStandardDescription: "認識できる破壊的コマンドと機密ファイルの読み取りをブロックします。通常の開発におすすめです。",
  presetStrict: "Strict",
  presetStrictDescription: "完全には解析できないコマンド、機密パスの一覧表示、リモートホストへの curl や wget のアップロードもブロックします。高度なシェル操作でときどき誤検知があります。",
  presetParanoid: "Paranoid",
  presetParanoidDescription: "プロジェクト内の rm -rf とインタープリターの 1 行コードもブロックします。誤検知が増えるため、信頼できないエージェントや重要なリポジトリに使ってください。",
  capabilityFailClosed: "フェイルクローズ",
  capabilityFailClosedDescription: "パーサーが完全に理解できないコマンドと、リモートホストへの curl や wget のアップロードをブロックします。",
  capabilityParanoidRm: "rm -rf の Paranoid チェック",
  capabilityParanoidRmDescription: "一時パスを除き、プロジェクト内の rm -rf をブロックします。",
  capabilityParanoidInterpreters: "インタープリターの Paranoid チェック",
  capabilityParanoidInterpretersDescription: "python -c などのインタープリターの 1 行コードをブロックします。",
  presetLabel: "安全プリセット",
  presetCustomized: (preset) => \`\${preset}（カスタマイズ済み）\`,
  fromPresetOption: (enabled) => \`プリセットに従う（\${enabled ? "オン" : "オフ"}）\`,
  fromPreset: "プリセットに従う",
  forcedOn: "常にオン",
  forcedOff: "常にオフ",
  alwaysOn: "常にオン",
  alwaysOff: "常にオフ",
  cannotTurnOff: "オフにできません",
  worktreeDiscard: "リンクされた Git ワークツリーでのローカル変更の破棄を許可",
  worktreeDiscardHelp: "リンクされたワークツリー内の破棄チェックだけを緩和します。",
  worktreeChange: "リンクされたワークツリーでの変更の破棄",
  allowed: "許可",
  blocked: "ブロック",
  allowPathsChange: "削除を許可するパス",
  denyPathsChange: "常にブロックするパス",
  secretAllowPathsChange: "シークレットパターンの対象外",
  pathsAdded: (paths) => \`\${count2(paths)} 件追加\`,
  pathsRemoved: (paths) => \`\${count2(paths)} 件削除\`,
  changedByYou: "自分で変更",
  forcedInAdvanced: (capability, enabled) => \`詳細設定で「\${capability}」を常に\${enabled ? "オン" : "オフ"}\`,
  setByEnvironment: "環境変数で設定",
  setByEnvironmentVariable: (variable) => \`環境変数で設定：\${variable}\`,
  needsPreset: (preset) => \`\${preset} プリセットが必要\`,
  offByDefault: "既定でオフ",
  customMessageNote: "カスタムメッセージ",
  customMessageCount: (messages) => \`カスタムメッセージ \${count2(messages)} 件\`,
  customMessageChange: "カスタムメッセージ",
  builtInMessageChange: "組み込みメッセージ",
  blockMessage: "ブロックメッセージ",
  blockMessageFor: (rule) => \`\${rule} のブロックメッセージ\`,
  agentIsTold: "エージェントへの説明",
  ruleMessageLabel: "エージェントに伝える内容",
  ruleMessageBuiltIn: (reason) => \`組み込み: \${reason}\`,
  ruleMessageUseBuiltIn: "これを元に編集",
  ruleMessageBuiltInVaries: "（ブロックされたコマンドに応じた組み込みの理由）",
  ruleMessageIntentLabel: "エージェントが次に行うこと",
  ruleMessageIntentHelp: "メッセージの最後の一文を決めます。",
  ruleMessageIntentBuiltIn: (intent) => \`組み込み: \${intent}\`,
  intentHardStop: "中止して自分に報告する",
  intentUseAlternative: "メッセージ内の代替手段を使う",
  intentScopeDown: "対象を絞って再試行する",
  intentManualOnly: "自分に手動での実行を依頼する",
  intentStopAndExplain: "コマンドを簡素化するか、自分に報告する",
  ruleMessagePreview: "ブロックメッセージのプレビュー",
  ruleMessageFootnote: "ルールは引き続きブロックします。このメッセージは、このルールがブロックするすべてのコマンドに使われます。",
  ruleMessageRuleOff: "このルールはオフのため、メッセージは表示されません。",
  shortenMessage: (characters) => \`保存するには \${count2(characters)} 文字短くしてください。\`,
  blockMessageTooLong: (limit) => \`ブロックメッセージが \${count2(limit)} 文字を超えています。\`,
  ruleMessageAskNote: (strict) => \`\${strict} プリセット未満では、承認を求められるエージェントはこのルールを確認プロンプトとして表示し、最後の一文は固定になります。\`,
  ruleMessageRemove: "メッセージを削除",
  done: "完了",
  editBlockMessage: "メッセージを編集",
  customizeMessage: "メッセージをカスタマイズ",
  offCount: (rules) => \`\${count2(rules)} 件オフ\`,
  commandRuleSummary: (on, off, always) => \`オン \${count2(on)} 件 · オフ \${count2(off)} 件 · 常にオン \${count2(always)} 件\`,
  commandProtectionOffSummary: "オフ。組み込みルールは適用されません。致命的な操作に対するルールとカスタムルールは引き続き適用されます。ルールの設定は保持されます。",
  secretRuleSummary: (on, off) => \`オン \${count2(on)} 件 · オフ \${count2(off)} 件\`,
  secretProtectionOffSummary: "オフ。機密ファイルと拒否パスはブロックされません。ルールの設定とパスは保持されます。",
  noCommandProtectionMatch: "一致するコマンド保護はありません。",
  noSecretProtectionMatch: "一致するシークレット保護はありません。",
  aboutRule: (rule) => \`\${rule} について\`,
  protectedPaths: "保護されるパス",
  protectedPathsFor: (rule) => \`\${rule} で保護されるパス\`,
  toggleGroup: (group) => \`\${group}をすべてオンまたはオフにする\`,
  toggleAll: "すべてオンまたはオフにする",
  secretCategoryBasename: "機密ファイル名",
  secretCategoryPattern: "機密ファイル名のパターン",
  secretCategoryHomePath: "ホーム内の機密フォルダー",
  secretCategoryVariant: "鍵ファイル名のバリエーション",
  secretCategoryExtension: "機密ファイルの拡張子",
  secretCategoryExtensionPattern: "機密ファイルの拡張子パターン",
  secretCategoryCredential: "コーディングエージェントの資格情報",
  secretCategoryConfig: "コーディングエージェントの設定",
  inheritedChip: "継承",
  projectChip: "プロジェクト",
  projectChipTitle: "このプロジェクトで設定中。クリックすると設定を解除します。",
  projectChipLabel: (field) => \`プロジェクトで設定中：\${field}。選択すると継承に戻ります。\`,
  commandProtectionOffBanner: "コマンド保護はオフです。組み込みの破壊的コマンドのルールは適用されません。致命的な操作に対するルールとカスタムルールは引き続き適用されます。",
  secretProtectionOffBanner: "シークレット保護はオフです。機密ファイルと拒否パスはブロックされません。",
  fallbackConfigBanner: (reason) => \`フォールバックの設定を適用しています：\${reason}\`,
  openProtections: "保護を開く",
  environmentRaises: (variables) => \`環境変数により、これらの設定以上に保護が強化されています：\${variables}\`,
  removePath: (path) => \`\${path} を削除\`,
  notAdded: (paths, error) => \`追加しませんでした：\${paths}。\${error}\`,
  alreadyListed: (paths) => \`すでに登録済み：\${paths}\`,
  previewFailed: "プレビューできませんでした",
  couldNotTest: (error) => \`このコマンドをテストできませんでした：\${error}\`,
  testerAllowed: "<strong>許可。</strong>このコマンドをブロックするルールはありません。",
  createRuleToBlock: "ブロックするルールを作成",
  testerBlocked: (rule) => rule ? \`<strong>ブロック</strong>（\${rule}）。\` : "<strong>ブロック</strong>。",
  blockedPart: "ブロックされた部分：",
  testerHelp: "未保存の変更とカスタムルールを含め、保護の設定に照らしてコマンドをチェックします。何も実行しません。",
  test: "テスト",
  notCreatedYet: "（未作成）",
  projectPolicyChanges: "プロジェクトポリシーにより、次の設定が変わります：",
  restoredDraft: "未保存の変更を復元しました",
  couldNotLoadPolicy: "ポリシーを読み込めませんでした",
  projectPolicyUnavailable: "プロジェクトポリシーを利用できません",
  repairFirst: "先にポリシーを修復してください",
  repairBeforeProject: "プロジェクトポリシーを編集する前に、自分のポリシーファイルを修復する必要があります。",
  policyNotLoaded: "ポリシーがまだ読み込まれていません",
  discardUnsavedTitle: "未保存の変更を破棄しますか？",
  discardBeforeProject: "プロジェクトポリシーは保存済みのポリシーから始まります。先に変更を保存するか、ここで破棄してください。",
  discardChanges: "変更を破棄",
  discardDraftTitle: "このプロジェクトの下書きを破棄しますか？",
  discardDraft: "下書きを破棄",
  switchFolderDiscards: "フォルダーを切り替えると、この下書きは破棄されます。",
  folderPickerFailed: "フォルダー選択を開けませんでした",
  projectChangesUnwritten: "プロジェクトの変更はまだどこにも書き込まれていません。",
  backToOwnPolicy: "自分のポリシーに戻りました",
  discardDraftChangesTitle: "この下書きへの変更を破棄しますか？",
  discardDraftChangesBody: "下書きを、このプロジェクトの現在の設定に戻します。",
  changesDiscarded: "変更を破棄しました",
  projectDraftReloaded: "プロジェクトの下書きを再読み込みしました",
  projectFolderChanged: "プロジェクトフォルダーが変わりました",
  projectFolderChangedBody: "新しいフォルダー用に下書きを再読み込みしました。適用する前にもう一度確認してください。",
  invalidProjectFile: "既存のプロジェクトポリシーファイルは無効なため、置き換えられます。",
  noEffectiveChange: "実効ポリシーに変更はありません。",
  diffSetting: "設定",
  diffNow: "現在",
  diffAfter: "適用後",
  unset: "（未設定）",
  reviewFailed: "確認できませんでした",
  reviewAgain: "もう一度確認してください",
  draftChangedDuringReview: "確認内容の読み込み中に下書きが変更されました。",
  applyProjectTitle: "このプロジェクトポリシーを適用しますか？",
  applyProjectBody: "このプロジェクトで作業する全員に、各自のポリシーに加えてこれらの設定が適用されます。",
  applyProject: "プロジェクトポリシーを適用",
  applyingStatus: "適用中…",
  applyFailed: "適用できませんでした",
  projectApplied: "プロジェクトポリシーを適用しました",
  repairBeforeSaving: "保存する前にポリシーを修復してください",
  policySaved: "ポリシーを保存しました",
  discardUnsavedBody: "最後に保存してからの変更はすべて元に戻ります。",
  discardingStatus: "破棄中…",
  repairTitle: "ポリシーファイルを修復しますか？",
  repairBody: "有効な設定は残し、無効な設定は取り除きます。JSON をまったく読み取れない場合は既定値に戻します。",
  repairingStatus: "修復中…",
  repairFailed: "修復できませんでした",
  policyRepaired: "ポリシーを修復しました",
  nothingToReset: "リセットするものはありません。すべてのルールが既定のままです",
  resetRulesTitle: "すべてのルールを既定に戻しますか？",
  resetRulesBody: (secret) => \`すべての\${secret ? "シークレット" : "コマンド"}ルールがプリセットの設定に戻ります。保存する前なら破棄できます。\`,
  resetRules: "ルールをリセット",
  turnOffSecretTitle: "シークレット保護をオフにしますか？",
  turnOffCommandTitle: "コマンド保護をオフにしますか？",
  turnOffSecretBody: "オンに戻すまで、機密ファイル、コーディングエージェントの資格情報、拒否パスはブロックされなくなります。",
  turnOffCommandBody: "オンに戻すまで、git、ファイルシステム、実行に関する組み込みの破壊的コマンドのルールはコマンドをブロックしなくなります。",
  catastrophicStillApply: "致命的な操作に対するルールとカスタムルールは引き続き適用されます。",
  turnOff: "オフにする",
  rulesIntro: "ルールブックで定義した独自のブロックルールです。組み込みの保護に加えて適用されます。",
  refreshRules: "カスタムルールを更新",
  problems: "問題",
  problemsSub: "エラーのあるルールブックはスキップされ、そのルールは 1 つも適用されません。",
  rulebooks: "ルールブック一覧",
  rulebooksSub: "読み取り専用です。実際に適用される状態でルールを表示します。",
  loadingRules: "ルールを読み込み中…",
  createRule: "ルールを作成",
  createRuleSub: "ルールを説明すると、コーディングエージェント向けのプロンプトをコピーできます。CC Safety Net 自体はルールブックを書きません。",
  appliesTo: "適用範囲",
  ruleScope: "ルールの範囲",
  thisProject: "このプロジェクト",
  allProjects: "すべてのプロジェクト",
  projectFolder: "プロジェクトフォルダー",
  chooseFolder: "選択…",
  projectFolderHint: "ルールブックの書き込み先です。既定ではこの GUI を起動したフォルダーです。",
  ruleRequest: "何をブロックしますか？",
  ruleRequestPlaceholder: "このプロジェクトで terraform destroy をブロック",
  ruleRequestHint: "ルールが照合するのは、コマンド、そのサブコマンド、完全一致の引数です。ファイルパスやパターンは照合しません。",
  tryExamples: "例：",
  exampleSuggest: "ルールを提案",
  exampleSuggestRequest: "package.json を読んで、ブロックすべきルールを提案して",
  exampleBlock: "コマンドをブロック",
  exampleBlockRequest: "terraform destroy コマンドをすべてブロックするルールを設定して",
  exampleVerify: "ルールを検証",
  exampleVerifyRequest: "ルールを検証して、エラーがあれば修正して",
  copyPrompt: "プロンプトをコピー",
  allRulebooksSkipped: "すべてのルールブックがエラーでスキップされたため、カスタムルールは適用されていません。上の「問題」を確認してください。",
  noCustomRules: "カスタムルールはまだありません。下の<strong>ルールを作成</strong>を使うか、<code>npx -y cc-safety-net rule init</code> を実行してください。",
  blocksWhenArgument: "次の引数のいずれかがあるとブロックします：",
  customRuleMissing: (rule) => \`\${rule} はどのルールブックにもありません\`,
  couldNotLoadRules: (error) => \`ルールを読み込めませんでした：\${error}\`,
  folderPickerUnavailable: "フォルダー選択を利用できません",
  typeFolderInstead: (error) => \`\${error}。代わりにプロジェクトフォルダーを入力してください。\`,
  rulesNotLoaded: "ルールがまだ読み込まれていません",
  refreshAndRetry: "更新してからもう一度お試しください。",
  describeRuleFirst: "先にブロックする内容を説明してください",
  enterProjectFolder: "ルールを置くプロジェクトフォルダーを入力してください",
  promptCopied: "プロンプトをコピーしました",
  pasteIntoAgent: "コーディングエージェントに貼り付けてください。",
  agentsIntro: "このマシンの各コーディングエージェントに、CC Safety Net のフックをインストールまたは削除します。",
  refreshAgents: "エージェントを更新",
  checkingAgents: "エージェントを確認中…",
  hookInstalled: "フックをインストール済み",
  hookDisabled: "フック無効",
  hookStatusUnknown: "状態不明。設定ファイルを読み取れませんでした",
  uninstalling: "アンインストール中…",
  installing: "インストール中…",
  uninstall: "アンインストール",
  enable: "有効にする",
  install: "インストール",
  notDetected: "未検出",
  installedAgents: "インストール済み",
  detectedAgents: "このマシンで検出",
  noHookYet: "まだどのエージェントにもフックがありません。使うエージェントごとにインストールしてください。インストールするまで、そのエージェントのコマンドはチェックされません。",
  missingAgents: "このマシンで未検出",
  couldNotCheckAgents: (error) => \`エージェントを確認できませんでした：\${error}\`,
  installFailed: "インストールできませんでした",
  uninstallFailed: "アンインストールできませんでした",
  settingsIntro: "外観、ログの保持期間、ファイルの場所、メンテナンス。",
  appearance: "外観",
  theme: "テーマ",
  themeAuto: "自動",
  themeLight: "ライト",
  themeDark: "ダーク",
  preferenceHint: "このコンピューターに保存されます。",
  language: "言語",
  preferenceSaveFailed: "この設定を保存できませんでした",
  auditLog: "監査ログ",
  keepLogsFor: "ログの保持期間",
  retentionNote: "チェックしたコマンドはすべて記録されます。短くすると古いエントリが削除され、アクティビティもこの期間までしか遡れません。",
  logFolder: "ログフォルダー",
  copyLogFolder: "ログフォルダーのパスをコピー",
  files: "ファイル",
  policyFile: "ポリシーファイル",
  copyPolicyPath: "ポリシーファイルのパスをコピー",
  copyProjectPolicyPath: "プロジェクトポリシーのパスをコピー",
  about: "このアプリについて",
  platform: "プラットフォーム",
  dangerZone: "危険な操作",
  resetPolicy: "ポリシーをリセット",
  resetPolicyHelp: "ポリシーファイルを既定値に置き換えます。元に戻せません。",
  repairInProtectionsFirst: "先に「保護」でポリシーファイルを修復してください。",
  leaveProjectDraftFirst: "先にプロジェクトポリシーの下書きを適用するか、終了してください。",
  saveProtectionsFirst: "先に「保護」の未保存の変更を保存するか、破棄してください。",
  retentionRange: (min, max) => \`\${count2(min)}〜\${count2(max)} の整数で日数を入力してください。\`,
  retentionUnchanged: "保持期間は変更されていません",
  shortenRetentionTitle: (window2) => \`ログの保持期間を \${days2(window2)}に短縮しますか？\`,
  shortenRetentionBody: (window2) => \`\${days2(window2)}より古いログエントリは次回のクリーンアップで削除され、復元できません。\`,
  shortenRetention: "保持期間を短縮",
  retentionSaved: (window2) => \`ログの保持期間を \${days2(window2)}にしました\`,
  resetUnavailable: "リセットできません",
  resetPolicyTitle: "ポリシーをリセットしますか？",
  resetPolicyBody: "ポリシーファイルが既定値に置き換わり、カスタマイズはすべて失われます。",
  resettingStatus: "リセット中…",
  resetFailed: "リセットできませんでした",
  policyReset: "ポリシーを既定値にリセットしました"
};

// src/gui/frontend/locales/zh-CN.ts
var count3 = (value) => value.toLocaleString("zh-CN");
var days3 = (value) => \`\${count3(value)} 天\`;
var zhCN = {
  navSections: "视图",
  navOverview: "概览",
  navActivity: "活动",
  navProtections: "保护",
  navCustomRules: "自定义规则",
  navAgents: "智能体",
  navSettings: "设置",
  navUnsaved: "未保存",
  documentation: "文档",
  loading: "加载中…",
  dismissMessage: "关闭消息",
  cancel: "取消",
  close: "关闭",
  copy: "复制",
  copied: "已复制",
  copyFailed: "复制失败",
  add: "添加",
  reset: "重置",
  resetAll: "全部重置",
  repair: "修复",
  save: "保存",
  discard: "丢弃",
  savingStatus: "保存中…",
  saveFailed: "保存失败",
  reloadPage: "请重新加载页面。",
  unknownValue: "未知",
  requestFailed: (status) => \`请求失败（状态码 \${status}）。\`,
  switchOn: "开",
  switchOff: "关",
  stateOn: "开启",
  stateOff: "关闭",
  stateDefault: "默认",
  listSeparator: "、",
  settingChange: (name, value) => \`\${name}：\${value}\`,
  dayUnit: () => "天",
  dayCount: days3,
  lastDays: (value) => \`最近 \${days3(value)}\`,
  lastDaysOption: (value) => \`最近 \${days3(value)}\`,
  ruleCount: (value) => \`\${count3(value)} 条规则\`,
  blockCount: (value) => \`\${count3(value)} 次阻止\`,
  pathCount: (value) => \`\${count3(value)} 个路径\`,
  justNow: "刚刚",
  today: "今天",
  yesterday: "昨天",
  overviewIntro: "CC Safety Net 在本机上的运行情况。",
  needsAttention: "需要处理",
  recentBlocks: "最近阻止",
  allActivity: "全部活动",
  topRules: "触发最多的规则",
  statusRepair: "策略文件需要修复",
  statusCheckingAgents: "正在检查智能体…",
  statusNoAgent: "尚未保护任何智能体",
  statusPartlyProtected: "部分受保护",
  statusProtected: "已受保护",
  commandProtectionIsOff: "命令保护已关闭",
  secretProtectionIsOff: "机密保护已关闭",
  secretProtectionIsOn: "机密保护已开启",
  presetFact: (preset, customized) => \`\${preset} 预设\${customized ? "（已自定义）" : ""}\`,
  commandRulesOn: (value) => \`已开启 \${count3(value)} 条命令规则\`,
  hookActiveIn: (agents) => \`已在 \${agents} 中启用 hook\`,
  agentCount: (value) => \`\${count3(value)} 个智能体\`,
  installHook: "安装 hook",
  configure: "配置",
  review: "查看",
  fix: "修复",
  releaseNotes: "发布说明",
  hookDisabledAttention: (agent) => \`已检测到 \${agent}，但其 hook 已禁用。\`,
  suspectAttention: (blocks, window2) => \`最近 \${days3(window2)}内有 \${count3(blocks)} 次阻止疑似误报。\`,
  guardErrorAttention: (errors, window2) => \`最近 \${days3(window2)}内有 \${count3(errors)} 个防护错误。这些命令因评估失败被阻止，不是被策略阻止。\`,
  updateAttention: (version) => \`\${version} 版本已发布。\`,
  tileBlocked: "已阻止",
  tileChecked: "已检查命令",
  perDayChart: (noun, values) => \`\${noun}（每日，从旧到新）：\${values}\`,
  nothingBlocked: (window2) => \`最近 \${days3(window2)}内没有阻止记录。\`,
  noCommandRecorded: "（未记录命令）",
  guardError: "防护错误",
  noRuleBlocked: "还没有规则触发过阻止。",
  couldNotLoadActivity: (error) => \`无法加载活动：\${error}\`,
  starEvidence: (blocked, window2) => \`最近 \${days3(window2)}内，CC Safety Net 在本机上阻止了 <strong>\${count3(blocked)}</strong> 条危险命令。\`,
  starIfSaved: "如果这帮你保住了工作，欢迎在 GitHub 上为项目加星。",
  starIfUseful: "如果 CC Safety Net 对你有用，欢迎在 GitHub 上加星。",
  starOnGitHub: "在 GitHub 上加星",
  starButtonLabel: "在 GitHub 上为 CC Safety Net 加星",
  starLinkLabel: "在 GitHub 上为 CC Safety Net 加星（打开 github.com）",
  starred: "已加星，谢谢。",
  starredLabel: "已在 GitHub 上为 CC Safety Net 加星",
  activityIntro: "智能体运行过的命令，最新的在前。命令写入日志前会做机密脱敏。",
  refreshActivity: "刷新活动",
  decisionFilter: "判定",
  searchActivity: "搜索活动",
  searchActivityPlaceholder: "搜索命令或规则 ID",
  agentFilter: "智能体",
  timeWindow: "时间窗口",
  loadingActivity: "正在加载活动…",
  decisionBlocked: "已阻止",
  decisionAllowed: "已允许",
  decisionError: "错误",
  filterErrors: "错误",
  filterSuspect: "疑似误报",
  filterAll: "全部",
  allAgents: "全部智能体",
  showingBlocksOf: "只显示此命令的阻止记录：",
  showAllBlocks: "显示全部阻止记录",
  noFilterMatch: "没有符合过滤条件的记录。",
  showAllActivity: "显示全部活动",
  noLogEntries: "没有匹配的审计日志条目。",
  showingEntries: (shown, total, window2) => \`显示最近 \${days3(window2)}内 \${count3(total)} 个条目中的 \${count3(shown)} 个。\`,
  activityTruncated: "每种判定只列出最新的 500 个条目。更早的条目仍计入总数。",
  unreadableLogs: (files) => \`有 \${count3(files)} 个日志文件无法读取，此列表不完整。\`,
  detailFullCommand: "完整命令",
  detailReason: "原因",
  detailRule: "规则",
  detailFolder: "目录",
  detailTime: "时间",
  showCustomRule: "查看此自定义规则",
  showProtection: "查看此项保护",
  reportFalsePositive: "报告误报",
  blockInFuture: "以后阻止此命令",
  copyLogEntry: "复制日志条目",
  notAvailable: "不可用",
  reportTooLong: "报告过长，无法预填",
  reportFieldCopied: (fields) => \`\${fields}已复制到剪贴板。请粘贴到 GitHub 上的表单中。\`,
  reportFieldLeftOut: (fields) => \`\${fields}已省略。请在活动视图中复制日志条目，粘贴到 GitHub 上的表单中。\`,
  reportFieldJoiner: "和",
  reportNameTitle: "标题",
  reportNameExpected: "说明",
  reportNameCommand: "命令",
  reportNameEntry: "日志条目",
  reportDialogTitle: "报告误报",
  reportDialogBody: "这会打开一个预填好的公开 GitHub issue 表单。在那里提交之前，不会发送任何内容。路径已替换为 <code>&lt;project&gt;</code> 和 <code>~</code>。其他不想公开的内容请自行修改。",
  reportWhy: "为什么应该允许？（可选）",
  reportWhyPlaceholder: "智能体当时想做什么？为什么这条命令在那里是安全的？",
  reportTitleField: "标题",
  reportCommandField: "被阻止的命令",
  reportEntryField: "审计日志条目",
  openGitHubForm: "打开 GitHub 表单",
  policyIntro: "选择 CC Safety Net 要阻止的内容。保存后生效。",
  policyScope: "正在编辑的策略",
  myPolicy: "我的策略",
  projectPolicy: "项目策略",
  testCommand: "测试命令",
  editingProjectPolicy: "正在编辑项目策略",
  projectBarHelp: '只写入标记为 <span class="project-chip">项目</span> 的设置。其余设置仍遵循每个人自己的策略。点击“项目”标记可取消设置该字段。',
  changeFolder: "更改目录…",
  repairHelp: "修复会保留所有有效设置并重写文件。如果 JSON 完全无法读取，则恢复默认值。",
  safetyPreset: "安全预设",
  safetyPresetSub: "每个预设都包含前一个预设的全部内容。",
  advancedSettings: "高级设置",
  advancedSettingsSub: "单项检查和 linked worktree",
  searchProtections: "搜索保护",
  searchProtectionsPlaceholder: "按 / 搜索名称、路径或规则 ID",
  protectionsShown: "要显示的保护",
  showChanged: "与默认值不同",
  commandProtection: "命令保护",
  secretProtection: "机密保护",
  pathsTitle: "例外和额外路径",
  pathsSub: "路径可以是绝对路径，也可以以 <code>~/</code> 开头。粘贴多行可一次添加多个。覆盖主目录的路径会被拒绝。",
  allowPathsLabel: "允许递归删除的路径",
  allowPathsHelp: "这些路径内的递归删除不会被阻止，例如 <code>/tmp</code> 下的临时目录。",
  allowPathsPlaceholder: "/absolute/path 或 ~/path",
  denyPathsLabel: "始终阻止访问的路径",
  denyPathsHelp: "机密保护开启时，这些路径及其下的所有内容都会被阻止。",
  denyPathsPlaceholder: "path/to/protect",
  secretAllowPathsLabel: "不受机密模式约束的路径",
  secretAllowPathsHelp: "文件、目录，或某个目录下的单个文件名，例如 <code>~/code/**/.env.local</code>。拒绝路径和编码智能体凭证的保护仍然生效。",
  policyJson: "策略 JSON",
  rawReadOnly: "只读，与上方设置保持一致。",
  rawOnDisk: "磁盘上的原始文件内容。",
  rawProjectFields: (path) => \`只包含此项目设置的字段，写入 \${path}。\`,
  unsavedChanges: "未保存的更改",
  unsavedChangeCount: (changes) => \`\${count3(changes)} 项未保存的更改\`,
  changeSeparator: "；",
  moreChanges: (changes) => \`；另有 \${count3(changes)} 项\`,
  reviewAndApply: "复核并应用",
  presetStandard: "Standard",
  presetStandardDescription: "阻止可识别的破坏性命令和对敏感文件的读取。推荐日常开发使用。",
  presetStrict: "Strict",
  presetStrictDescription: "还会阻止无法完全解析的命令、列出敏感路径的操作，以及向远程主机的 curl 或 wget 上传。复杂的 shell 写法偶尔会误报。",
  presetParanoid: "Paranoid",
  presetParanoidDescription: "还会阻止项目内的 rm -rf 和解释器单行命令。误报会更多，适合不受信任的智能体或高风险仓库。",
  capabilityFailClosed: "Fail closed",
  capabilityFailClosedDescription: "阻止解析器无法完全理解的命令，以及向远程主机的 curl 或 wget 上传。",
  capabilityParanoidRm: "Paranoid rm -rf 检查",
  capabilityParanoidRmDescription: "阻止项目内的 rm -rf，临时路径除外。",
  capabilityParanoidInterpreters: "Paranoid 解释器检查",
  capabilityParanoidInterpretersDescription: "阻止 python -c 等解释器单行命令。",
  presetLabel: "预设",
  presetCustomized: (preset) => \`\${preset}（已自定义）\`,
  fromPresetOption: (enabled) => \`跟随预设（\${enabled ? "开启" : "关闭"}）\`,
  fromPreset: "跟随预设",
  forcedOn: "强制开启",
  forcedOff: "强制关闭",
  alwaysOn: "始终开启",
  alwaysOff: "始终关闭",
  cannotTurnOff: "无法关闭",
  worktreeDiscard: "允许在 git linked worktree 中丢弃本地更改",
  worktreeDiscardHelp: "只放宽 linked worktree 内的丢弃检查。",
  worktreeChange: "在 linked worktree 中丢弃更改",
  allowed: "允许",
  blocked: "阻止",
  allowPathsChange: "允许删除的路径",
  denyPathsChange: "始终阻止的路径",
  secretAllowPathsChange: "机密模式豁免",
  pathsAdded: (paths) => \`添加 \${count3(paths)} 个\`,
  pathsRemoved: (paths) => \`移除 \${count3(paths)} 个\`,
  changedByYou: "由你更改",
  forcedInAdvanced: (capability, enabled) => \`\${capability} 已在高级设置中强制\${enabled ? "开启" : "关闭"}\`,
  setByEnvironment: "由环境变量设置",
  setByEnvironmentVariable: (variable) => \`由环境变量设置：\${variable}\`,
  needsPreset: (preset) => \`需要 \${preset} 预设\`,
  offByDefault: "默认关闭",
  customMessageNote: "自定义消息",
  customMessageCount: (messages) => \`\${count3(messages)} 条自定义消息\`,
  customMessageChange: "自定义消息",
  builtInMessageChange: "内置消息",
  blockMessage: "阻止消息",
  blockMessageFor: (rule) => \`\${rule} 的阻止消息\`,
  agentIsTold: "告知智能体",
  ruleMessageLabel: "告知智能体的内容",
  ruleMessageBuiltIn: (reason) => \`内置：\${reason}\`,
  ruleMessageUseBuiltIn: "以此为基础编辑",
  ruleMessageBuiltInVaries: "（与被阻止命令对应的内置原因）",
  ruleMessageIntentLabel: "智能体接下来该做什么",
  ruleMessageIntentHelp: "决定消息的结尾语句。",
  ruleMessageIntentBuiltIn: (intent) => \`内置：\${intent}\`,
  intentHardStop: "停止并向我报告",
  intentUseAlternative: "使用消息中的替代方案",
  intentScopeDown: "缩小目标范围后重试",
  intentManualOnly: "请我手动运行",
  intentStopAndExplain: "简化命令，或向我报告",
  ruleMessagePreview: "阻止消息预览",
  ruleMessageFootnote: "规则仍会阻止。这条消息用于该规则阻止的所有命令。",
  ruleMessageRuleOff: "此规则已关闭，因此不会显示该消息。",
  shortenMessage: (characters) => \`需再缩短 \${count3(characters)} 个字符才能保存。\`,
  blockMessageTooLong: (limit) => \`有阻止消息超过 \${count3(limit)} 个字符。\`,
  ruleMessageAskNote: (strict) => \`低于\${strict}预设时，可请求批准的智能体会将此规则显示为确认提示，结尾语句固定。\`,
  ruleMessageRemove: "移除消息",
  done: "完成",
  editBlockMessage: "编辑其消息",
  customizeMessage: "自定义消息",
  offCount: (rules) => \`\${count3(rules)} 条已关闭\`,
  commandRuleSummary: (on, off, always) => \`开启 \${count3(on)} 条 · 关闭 \${count3(off)} 条 · 始终开启 \${count3(always)} 条\`,
  commandProtectionOffSummary: "已关闭。内置规则不再生效，灾难性规则和自定义规则仍然生效。规则设置会保留。",
  secretRuleSummary: (on, off) => \`开启 \${count3(on)} 条 · 关闭 \${count3(off)} 条\`,
  secretProtectionOffSummary: "已关闭。不再阻止敏感文件和拒绝路径。规则设置和路径会保留。",
  noCommandProtectionMatch: "没有匹配的命令保护规则。",
  noSecretProtectionMatch: "没有匹配的机密保护规则。",
  aboutRule: (rule) => \`关于 \${rule}\`,
  protectedPaths: "受保护的路径",
  protectedPathsFor: (rule) => \`\${rule} 保护的路径\`,
  toggleGroup: (group) => \`开启或关闭“\${group}”中的全部规则\`,
  toggleAll: "全部开启或关闭",
  secretCategoryBasename: "敏感文件名",
  secretCategoryPattern: "敏感文件名模式",
  secretCategoryHomePath: "主目录中的敏感目录",
  secretCategoryVariant: "密钥文件名变体",
  secretCategoryExtension: "敏感文件扩展名",
  secretCategoryExtensionPattern: "敏感扩展名模式",
  secretCategoryCredential: "编码智能体凭证",
  secretCategoryConfig: "编码智能体设置",
  inheritedChip: "继承",
  projectChip: "项目",
  projectChipTitle: "由此项目设置。点击可取消设置。",
  projectChipLabel: (field) => \`由项目设置：\${field}。激活后恢复继承。\`,
  commandProtectionOffBanner: "命令保护已关闭，内置的破坏性命令规则不再生效。灾难性规则和自定义规则仍然生效。",
  secretProtectionOffBanner: "机密保护已关闭，不再阻止敏感文件和拒绝路径。",
  fallbackConfigBanner: (reason) => \`正在执行 fallback 配置：\${reason}\`,
  openProtections: "打开保护视图",
  environmentRaises: (variables) => \`环境变量把保护强度提高到了这些设置之上：\${variables}\`,
  removePath: (path) => \`移除 \${path}\`,
  notAdded: (paths, error) => \`未添加：\${paths}。\${error}\`,
  alreadyListed: (paths) => \`已在列表中：\${paths}\`,
  previewFailed: "预览失败",
  couldNotTest: (error) => \`无法测试此命令：\${error}\`,
  testerAllowed: "<strong>允许。</strong>没有规则阻止此命令。",
  createRuleToBlock: "创建规则阻止它",
  testerBlocked: (rule) => rule ? \`<strong>已阻止</strong>，触发规则 \${rule}。\` : "<strong>已阻止</strong>。",
  blockedPart: "被阻止的部分：",
  testerHelp: "按保护设置检查命令，包括未保存的更改和自定义规则。不会实际运行。",
  test: "测试",
  notCreatedYet: "（尚未创建）",
  projectPolicyChanges: "项目策略会更改以下设置：",
  restoredDraft: "已恢复未保存的更改",
  couldNotLoadPolicy: "无法加载策略",
  projectPolicyUnavailable: "项目策略不可用",
  repairFirst: "请先修复你的策略",
  repairBeforeProject: "编辑项目策略前，必须先修复你自己的策略文件。",
  policyNotLoaded: "策略尚未加载",
  discardUnsavedTitle: "丢弃未保存的更改？",
  discardBeforeProject: "项目策略以你已保存的策略为起点。请先保存更改，或在此丢弃。",
  discardChanges: "丢弃更改",
  discardDraftTitle: "丢弃此项目草稿？",
  discardDraft: "丢弃草稿",
  switchFolderDiscards: "切换目录会丢弃此草稿。",
  folderPickerFailed: "无法打开目录选择器",
  projectChangesUnwritten: "项目更改尚未写入任何文件。",
  backToOwnPolicy: "已返回你自己的策略",
  discardDraftChangesTitle: "丢弃对此草稿的更改？",
  discardDraftChangesBody: "草稿将恢复为此项目现有的设置。",
  changesDiscarded: "已丢弃更改",
  projectDraftReloaded: "已重新加载项目草稿",
  projectFolderChanged: "项目目录已更改",
  projectFolderChangedBody: "已按新目录重新加载草稿。应用前请再次复核。",
  invalidProjectFile: "现有的项目策略文件无效，将被替换。",
  noEffectiveChange: "生效策略没有变化。",
  diffSetting: "设置",
  diffNow: "当前",
  diffAfter: "应用后",
  unset: "（未设置）",
  reviewFailed: "复核失败",
  reviewAgain: "重新复核",
  draftChangedDuringReview: "复核结果加载期间，草稿发生了变化。",
  applyProjectTitle: "应用此项目策略？",
  applyProjectBody: "此项目中的每个人都会在自己策略的基础上叠加这些设置。",
  applyProject: "应用项目策略",
  applyingStatus: "应用中…",
  applyFailed: "应用失败",
  projectApplied: "已应用项目策略",
  repairBeforeSaving: "请先修复策略再保存",
  policySaved: "策略已保存",
  discardUnsavedBody: "自上次保存以来的所有更改都将撤销。",
  discardingStatus: "丢弃中…",
  repairTitle: "修复策略文件？",
  repairBody: "保留有效设置，丢弃无效设置。如果 JSON 完全无法读取，则恢复默认值。",
  repairingStatus: "修复中…",
  repairFailed: "修复失败",
  policyRepaired: "策略已修复",
  nothingToReset: "无需重置，所有规则都已使用默认值",
  resetRulesTitle: "将所有规则重置为默认值？",
  resetRulesBody: (secret) => \`所有\${secret ? "机密" : "命令"}规则都将恢复为预设给出的设置。保存前仍可丢弃。\`,
  resetRules: "重置规则",
  turnOffSecretTitle: "关闭机密保护？",
  turnOffCommandTitle: "关闭命令保护？",
  turnOffSecretBody: "在重新开启之前，不再阻止敏感文件、编码智能体凭证和拒绝路径。",
  turnOffCommandBody: "在重新开启之前，内置的破坏性 git、文件系统和执行规则不再阻止命令。",
  catastrophicStillApply: "灾难性规则和自定义规则仍然生效。",
  turnOff: "关闭",
  rulesIntro: "你在 rulebook 中编写的阻止规则，在内置保护之外额外执行。",
  refreshRules: "刷新自定义规则",
  problems: "问题",
  problemsSub: "出现错误表示该 rulebook 已被跳过，其中的规则都不会执行。",
  rulebooks: "Rulebook",
  rulebooksSub: "只读。按实际执行的方式显示规则。",
  loadingRules: "正在加载规则…",
  createRule: "创建规则",
  createRuleSub: "描述规则，然后复制一段现成的 prompt 交给编码智能体。CC Safety Net 本身不会写入 rulebook。",
  appliesTo: "适用范围",
  ruleScope: "规则范围",
  thisProject: "此项目",
  allProjects: "所有项目",
  projectFolder: "项目目录",
  chooseFolder: "选择…",
  projectFolderHint: "rulebook 的写入位置。默认为启动此 GUI 的目录。",
  ruleRequest: "要阻止什么？",
  ruleRequestPlaceholder: "在此项目中阻止 terraform destroy",
  ruleRequestHint: "规则匹配命令、子命令和精确参数，不匹配文件路径或模式。",
  tryExamples: "试试：",
  exampleSuggest: "推荐规则",
  exampleSuggestRequest: "阅读我的 package.json，推荐要阻止的规则",
  exampleBlock: "阻止命令",
  exampleBlockRequest: "设置规则，阻止所有 terraform destroy 命令",
  exampleVerify: "验证规则",
  exampleVerifyRequest: "验证我的规则并修复所有错误",
  copyPrompt: "复制 prompt",
  allRulebooksSkipped: "所有 rulebook 都因错误被跳过，没有任何自定义规则生效。请查看上方的“问题”。",
  noCustomRules: "还没有自定义规则。使用下方的<strong>创建规则</strong>，或运行 <code>npx -y cc-safety-net rule init</code>。",
  blocksWhenArgument: "出现以下任一参数时阻止：",
  customRuleMissing: (rule) => \`\${rule} 不在任何 rulebook 中\`,
  couldNotLoadRules: (error) => \`无法加载规则：\${error}\`,
  folderPickerUnavailable: "目录选择器不可用",
  typeFolderInstead: (error) => \`\${error}。请手动输入项目目录。\`,
  rulesNotLoaded: "规则尚未加载",
  refreshAndRetry: "请点击刷新后重试。",
  describeRuleFirst: "请先描述要阻止的内容",
  enterProjectFolder: "请输入规则所属的项目目录",
  promptCopied: "已复制 prompt",
  pasteIntoAgent: "请将其粘贴到编码智能体中。",
  agentsIntro: "为本机上的每个编码智能体安装或卸载 CC Safety Net hook。",
  refreshAgents: "刷新智能体",
  checkingAgents: "正在检查智能体…",
  hookInstalled: "已安装 hook",
  hookDisabled: "已禁用 hook",
  hookStatusUnknown: "状态未知，无法读取其设置文件",
  uninstalling: "正在卸载…",
  installing: "正在安装…",
  uninstall: "卸载",
  enable: "启用",
  install: "安装",
  notDetected: "未检测到",
  installedAgents: "已安装",
  detectedAgents: "本机已检测到",
  noHookYet: "还没有智能体安装 hook。请为你使用的每个智能体安装。未安装的智能体，其命令不会受到检查。",
  missingAgents: "本机未检测到",
  couldNotCheckAgents: (error) => \`无法检查智能体：\${error}\`,
  installFailed: "安装失败",
  uninstallFailed: "卸载失败",
  settingsIntro: "外观、日志保留、文件位置和维护。",
  appearance: "外观",
  theme: "主题",
  themeAuto: "自动",
  themeLight: "浅色",
  themeDark: "深色",
  preferenceHint: "保存在本机。",
  language: "语言",
  preferenceSaveFailed: "无法保存此偏好设置",
  auditLog: "审计日志",
  keepLogsFor: "日志保留期",
  retentionNote: "每条检查过的命令都会记入日志。缩短保留期会删除较早的条目，活动视图也只能回溯到这个范围。",
  logFolder: "日志目录",
  copyLogFolder: "复制日志目录路径",
  files: "文件",
  policyFile: "策略文件",
  copyPolicyPath: "复制策略文件路径",
  copyProjectPolicyPath: "复制项目策略路径",
  about: "关于",
  platform: "平台",
  dangerZone: "危险操作",
  resetPolicy: "重置策略",
  resetPolicyHelp: "用默认值替换策略文件。此操作无法撤销。",
  repairInProtectionsFirst: "请先在保护视图中修复策略文件。",
  leaveProjectDraftFirst: "请先应用或退出项目策略草稿。",
  saveProtectionsFirst: "请先保存或丢弃保护视图中未保存的更改。",
  retentionRange: (min, max) => \`请输入 \${count3(min)} 到 \${count3(max)} 之间的整数天数。\`,
  retentionUnchanged: "保留期未更改",
  shortenRetentionTitle: (window2) => \`日志只保留 \${days3(window2)}？\`,
  shortenRetentionBody: (window2) => \`早于 \${days3(window2)}的日志条目将在下次清理时删除，且无法恢复。\`,
  shortenRetention: "缩短保留期",
  retentionSaved: (window2) => \`日志保留期已改为 \${days3(window2)}\`,
  resetUnavailable: "无法重置",
  resetPolicyTitle: "重置策略？",
  resetPolicyBody: "策略文件将替换为默认值，所有自定义设置都会丢失。",
  resettingStatus: "重置中…",
  resetFailed: "重置失败",
  policyReset: "策略已重置为默认值"
};

// src/gui/frontend/preferences.ts
var locales = ["en", "ja", "zh-CN"];
var localeByLanguage = new Map([
  ["en", "en"],
  ["ja", "ja"],
  ["zh", "zh-CN"]
]);
var resolveLocale = (saved, languages) => saved ?? languages.map((tag) => localeByLanguage.get(tag.toLowerCase().split("-")[0] ?? "")).find((locale) => locale !== undefined) ?? "en";

// src/gui/frontend/i18n.ts
var locale = resolveLocale(guiData.preferences.language, navigator.languages);
var t = { en, ja, "zh-CN": zhCN }[locale];
var formatCount = (value) => value.toLocaleString(locale);
var formatDateTime = (ts) => new Date(ts).toLocaleString(locale);
var formatClockTime = (ts) => new Date(ts).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
var relativeTimeFormat = new Intl.RelativeTimeFormat(locale, {
  numeric: "always",
  style: "narrow"
});
var formatRelativeTime = (ts) => {
  const minutes = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
  if (!Number.isFinite(minutes))
    return "";
  if (minutes >= 1440)
    return relativeTimeFormat.format(-Math.floor(minutes / 1440), "day");
  if (minutes >= 60)
    return relativeTimeFormat.format(-Math.floor(minutes / 60), "hour");
  if (minutes >= 1)
    return relativeTimeFormat.format(-minutes, "minute");
  return t.justNow;
};
var formatDayHeading = (ts) => {
  const date = new Date(ts).toDateString();
  if (date === new Date().toDateString())
    return t.today;
  if (date === new Date(Date.now() - 86400000).toDateString())
    return t.yesterday;
  return new Date(ts).toLocaleDateString(locale, {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
};

// src/hosts/catalog.ts
var DEEPSEEK_HARNESS_NPM_PROBE = [
  "npx",
  "--offline",
  "--no-install",
  "@deepseek-ai/dsh",
  "--version"
];
var catalog = [
  {
    id: "antigravity-cli",
    displayName: "Antigravity CLI",
    runtime: {
      flags: ["-ac", "--agy-cli"],
      description: "Run as Antigravity CLI PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: {
      flag: "--agy-cli",
      artifactKind: "plugin",
      probeCommand: ["agy", "--version"]
    }
  },
  {
    id: "claude-code",
    displayName: "Claude Code",
    runtime: {
      displayName: "Coding CLI",
      flags: ["-cc", "--coding-cli"],
      legacyFlags: ["--claude-code"],
      description: "Run as Coding CLI PreToolUse hook",
      legacyTopLevelFlags: ["-cc", "--claude-code"]
    },
    install: {
      flag: "--claude-code",
      artifactKind: "plugin",
      probeCommand: ["claude", "--version"]
    }
  },
  {
    id: "codex",
    displayName: "Codex",
    runtime: {
      flags: ["-cx", "--codex"],
      description: "Run as a Codex PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: {
      flag: "--codex",
      artifactKind: "plugin",
      probeCommand: ["codex", "--version"]
    }
  },
  {
    id: "copilot-cli",
    displayName: "GitHub Copilot CLI",
    runtime: {
      flags: ["-cp", "--copilot-cli"],
      description: "Run as GitHub Copilot CLI PreToolUse hook",
      legacyTopLevelFlags: ["-cp", "--copilot-cli"]
    },
    install: {
      flag: "--copilot-cli",
      artifactKind: "plugin",
      probeCommand: ["copilot", "--version"]
    }
  },
  {
    id: "gemini-cli",
    displayName: "Gemini CLI",
    runtime: {
      flags: ["-gc", "--gemini-cli"],
      description: "Run as Gemini CLI BeforeTool hook",
      legacyTopLevelFlags: ["-gc", "--gemini-cli"]
    },
    install: {
      flag: "--gemini-cli",
      artifactKind: "extension",
      probeCommand: ["gemini", "--version"]
    }
  },
  {
    id: "grok-build",
    displayName: "Grok Build",
    runtime: {
      flags: ["-gb", "--grok-build"],
      description: "Run as Grok Build PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: {
      flag: "--grok-build",
      artifactKind: "hook config",
      probeCommand: ["grok", "--version"]
    }
  },
  {
    id: "hermes-agent",
    displayName: "Hermes Agent",
    runtime: {
      flags: ["-ha", "--hermes-agent"],
      description: "Run as Hermes Agent pre_tool_call hook",
      legacyTopLevelFlags: []
    },
    install: {
      flag: "--hermes-agent",
      artifactKind: "plugin",
      probeCommand: ["hermes", "--version"]
    }
  },
  {
    id: "kimi-code",
    displayName: "Kimi Code",
    runtime: {
      flags: ["-kc", "--kimi-code"],
      description: "Run as Kimi Code PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: {
      flag: "--kimi-code",
      artifactKind: "hook config",
      probeCommand: ["kimi", "--version"]
    }
  },
  {
    id: "openclaw",
    displayName: "OpenClaw",
    install: {
      flag: "--openclaw",
      artifactKind: "plugin",
      probeCommand: ["openclaw", "--version"]
    }
  },
  {
    id: "opencode",
    displayName: "OpenCode",
    install: {
      flag: "--opencode",
      artifactKind: "plugin",
      probeCommand: ["opencode", "--version"]
    }
  },
  {
    id: "pi",
    displayName: "Pi",
    install: {
      flag: "--pi",
      artifactKind: "package",
      probeCommand: ["pi", "--version"]
    }
  },
  {
    id: "cursor",
    displayName: "Cursor",
    runtime: {
      flags: ["-cu", "--cursor"],
      description: "Run as Cursor preToolUse hook",
      legacyTopLevelFlags: []
    },
    install: {
      flag: "--cursor",
      artifactKind: "hook config",
      probeCommand: ["cursor", "--version"]
    }
  },
  {
    id: "deepseek-harness",
    displayName: "DeepSeek Harness",
    install: {
      flag: "--deepseek-harness",
      artifactKind: "package",
      probeCommand: DEEPSEEK_HARNESS_NPM_PROBE
    }
  },
  {
    id: "devin",
    displayName: "Devin CLI",
    runtime: {
      flags: ["-dv", "--devin"],
      description: "Run as Devin CLI PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: {
      flag: "--devin",
      artifactKind: "hook config",
      probeCommand: ["devin", "--version"]
    }
  },
  {
    id: "droid",
    displayName: "Factory Droid",
    runtime: {
      flags: ["-fd", "--droid"],
      description: "Run as Factory Droid PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: {
      flag: "--droid",
      artifactKind: "hook config",
      probeCommand: ["droid", "--version"]
    }
  },
  {
    id: "vscode",
    displayName: "VS Code",
    install: {
      flag: "--vscode",
      artifactKind: "plugin",
      probeCommand: ["code", "--version"]
    }
  },
  {
    id: "amp",
    displayName: "Amp Code",
    install: {
      flag: "--amp",
      artifactKind: "plugin",
      probeCommand: ["amp", "--version"]
    }
  }
];
var catalogByDisplayName = catalog.slice().sort((a, b) => a.displayName.localeCompare(b.displayName, "en"));
var doctorIntegrationOrder = catalogByDisplayName.map((integration) => integration.id).sort((a, b) => Number(b === "claude-code") - Number(a === "claude-code"));
var runtimeHookIntegrationMetadata = catalogByDisplayName.filter((integration) => ("runtime" in integration)).map((integration) => ({
  id: integration.id,
  displayName: "displayName" in integration.runtime ? integration.runtime.displayName : integration.displayName,
  flags: integration.runtime.flags,
  legacyFlags: "legacyFlags" in integration.runtime ? integration.runtime.legacyFlags : [],
  description: integration.runtime.description,
  legacyTopLevelFlags: integration.runtime.legacyTopLevelFlags
}));
var installIntegrationMetadata = catalogByDisplayName.map((integration) => ({
  id: integration.id,
  ...integration.install
}));
var integrationDisplayNames = Object.fromEntries(catalog.map((integration) => [integration.id, integration.displayName]));

// src/gui/frontend/ui.ts
var agentLabels = integrationDisplayNames;
var shared = {
  policy: undefined,
  dirty: false,
  drafting: false
};
var emit = (name) => document.dispatchEvent(new Event(\`ccsn:\${name}\`));
var on = (name, listener) => document.addEventListener(\`ccsn:\${name}\`, listener);
var qs = (id) => document.getElementById(id);
var requestJson = async (path, init = {}) => {
  const token = guiData.token;
  try {
    const response = await fetch(\`\${path}\${path.includes("?") ? "&" : "?"}token=\${encodeURIComponent(token)}\`, {
      ...init,
      headers: {
        "content-type": "application/json",
        "x-cc-safety-net-token": token,
        ...init.headers
      }
    });
    const text = await response.text();
    return {
      ok: response.ok,
      status: response.status,
      data: text ? JSON.parse(text) : {},
      error: undefined
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      data: undefined,
      error: error instanceof Error ? error.message : String(error)
    };
  }
};
var errorText = (result) => result.error ?? (Array.isArray(result.data?.errors) && result.data.errors.length ? result.data.errors.join(\`
\`) : null) ?? result.data?.error ?? t.requestFailed(result.status);
var isWriteSuccess = (result) => result.ok && !(Array.isArray(result.data?.errors) && result.data.errors.length > 0);
var escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[char] ?? char);
var notifyTimer;
var notify = (title, kind = "info", detail = "") => {
  clearTimeout(notifyTimer);
  qs("toast").hidden = title === "";
  qs("toast").className = \`toast \${kind}\`;
  qs("toast-title").textContent = title;
  qs("toast-detail").textContent = detail;
  qs("toast-detail").hidden = detail === "";
  if (kind === "ok")
    notifyTimer = setTimeout(() => notify(""), 4000);
};
var savePreference = async (update) => {
  const result = await requestJson("/api/preferences", {
    method: "POST",
    body: JSON.stringify(update)
  });
  const saved = isWriteSuccess(result);
  if (!saved)
    notify(t.preferenceSaveFailed, "error", errorText(result));
  return saved;
};
var icons = {
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2"></path></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>',
  remove: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5M12 8h.01"></path></svg>',
  message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-7l-4 3.5V17H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"></path><path d="M8 9.5h8M8 13h5"></path></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>'
};
var showingCopied = new WeakSet;
var copyText = async (button, text) => {
  const copied = await navigator.clipboard.writeText(text).then(() => true, () => false);
  if (!copied) {
    notify(t.copyFailed, "error");
    return;
  }
  if (showingCopied.has(button))
    return;
  showingCopied.add(button);
  const label = button.innerHTML;
  button.innerHTML = \`\${icons.check}<span>\${escapeHtml(t.copied)}</span>\`;
  setTimeout(() => {
    button.innerHTML = label;
    showingCopied.delete(button);
  }, 1500);
};
var showPath = (id, path, suffix = "") => {
  const element = qs(id);
  element.dataset.path = path;
  element.innerHTML = path.split(/(?<=[\\\\/])/).map((part) => \`<span class="path-part">\${escapeHtml(part)}</span>\`).join("") + escapeHtml(suffix);
  document.querySelector(\`[data-copy-path="\${id}"]\`)?.toggleAttribute("hidden", path === "");
};
var runRefresh = async (button, reload) => {
  if (button.disabled)
    return;
  button.disabled = true;
  await reload();
  button.disabled = false;
};
var resolvePendingConfirm = null;
var initConfirmDialog = () => {
  const dialog = qs("confirm-dialog");
  dialog.addEventListener("close", () => {
    if (!resolvePendingConfirm)
      return;
    resolvePendingConfirm(dialog.returnValue === "confirm");
    resolvePendingConfirm = null;
  });
  dialog.addEventListener("cancel", () => {
    dialog.returnValue = "cancel";
  });
};
var confirmDialog = (options) => new Promise((resolve) => {
  if (resolvePendingConfirm) {
    resolve(false);
    return;
  }
  const dialog = qs("confirm-dialog");
  const confirm = qs("confirm-dialog-confirm");
  qs("confirm-dialog-title").textContent = options.title;
  qs("confirm-dialog-body").textContent = options.body;
  qs("confirm-dialog-detail").textContent = options.detail ?? "";
  qs("confirm-dialog-detail").parentElement.hidden = !options.detail;
  qs("confirm-dialog-rows").innerHTML = options.rowsHtml ?? "";
  qs("confirm-dialog-rows").hidden = !options.rowsHtml;
  confirm.textContent = options.confirmLabel;
  confirm.className = options.confirmClass ?? "danger";
  dialog.returnValue = "cancel";
  resolvePendingConfirm = resolve;
  dialog.showModal();
  qs("confirm-dialog-cancel").focus();
});

// src/audit/display.ts
var commandSignature = (source) => {
  const tokens = (source ?? "").trim().split(/\\s+/).filter((token) => token && !/^[A-Za-z_][A-Za-z0-9_]*=/.test(token));
  const binary = tokens[0]?.split("/").pop();
  if (!binary)
    return null;
  const next = tokens[1];
  return next && /^[a-z][a-z0-9-]*$/.test(next) ? \`\${binary} \${next}\` : binary;
};
function findSuspectEntries(entries) {
  const signatureKey = (entry) => \`\${entry.sessionId}
\${commandSignature(entry.segment || entry.command)}\`;
  const denials = entries.filter((entry) => entry.decision !== "allow");
  const repeats = denials.filter((entry) => entry.sessionId).reduce((counts, entry) => counts.set(signatureKey(entry), (counts.get(signatureKey(entry)) ?? 0) + 1), new Map);
  return new Set(denials.filter((entry) => entry.failureStage || (repeats.get(signatureKey(entry)) ?? 0) >= 2));
}

// src/core/policy/audit-retention-days.ts
var DEFAULT_AUDIT_RETENTION_DAYS = 30;
var MIN_AUDIT_RETENTION_DAYS = 1;
var MAX_AUDIT_RETENTION_DAYS = 365;

// src/gui/frontend/format.ts
var repoUrl = "https://github.com/kenryu42/cc-safety-net";
var viewHash = (view, fields) => {
  const params = new URLSearchParams(fields.filter(([, value, fallback]) => value !== fallback).map(([key, value]) => [key, value]));
  return params.size > 0 ? \`\${view}?\${params}\` : view;
};

// src/gui/frontend/activity-filter.ts
var initialActivityFilters = () => ({
  days: 7,
  decision: "deny",
  agent: "all",
  query: "",
  command: ""
});
var decisions = new Set(["all", "deny", "allow", "error", "suspect"]);
var activityFiltersFromParams = (params) => {
  const defaults = initialActivityFilters();
  const days = Number(params.get("days"));
  const decision = params.get("decision") ?? "";
  return {
    days: Number.isInteger(days) && days > 0 ? days : defaults.days,
    decision: decisions.has(decision) ? decision : defaults.decision,
    agent: params.get("agent") ?? defaults.agent,
    query: params.get("q") ?? defaults.query,
    command: params.get("command") ?? defaults.command
  };
};
var activityHash = (filters) => {
  const defaults = initialActivityFilters();
  return viewHash("activity", [
    ["days", String(filters.days), String(defaults.days)],
    ["decision", filters.decision, defaults.decision],
    ["agent", filters.agent, defaults.agent],
    ["q", filters.query, defaults.query],
    ["command", filters.command, defaults.command]
  ]);
};
var visibleEntries = (entries, filters, suspects) => entries.filter((entry) => {
  const decisionMatches = {
    all: true,
    deny: entry.decision !== "allow",
    allow: entry.decision === "allow",
    error: Boolean(entry.failureStage),
    suspect: suspects.has(entry)
  }[filters.decision];
  if (!decisionMatches)
    return false;
  if (filters.agent !== "all" && (entry.agent || "unknown") !== filters.agent)
    return false;
  if (filters.command)
    return commandSignature(entry.segment || entry.command) === filters.command;
  return [entry.ruleId, entry.segment || entry.command].filter(Boolean).join(" ").toLowerCase().includes(filters.query.trim().toLowerCase());
});

// src/gui/frontend/report.ts
var reportIssueUrl = "https://github.com/kenryu42/cc-safety-net/issues/new?template=false_positive.yml";
var reportUrlLimit = 8000;
var titleCommandLimit = 80;
var reportTitle = (ruleId, command) => {
  const firstLine = command.trim().split(\`
\`)[0] ?? "";
  const shown = firstLine.length > titleCommandLimit ? \`\${firstLine.slice(0, titleCommandLimit)}…\` : firstLine;
  return \`[False Positive]: \${ruleId ? \`\${ruleId} \` : ""}blocked \\\`\${shown}\\\`\`;
};
var endsAtPathBoundary = (following) => following === "" || /^[/\\\\\\s'"]/.test(following);
var scrubReportPaths = (text, cwd, home) => [
  [cwd, "<project>"],
  [home, "~"]
].reduce((scrubbed, [from, to]) => from ? scrubbed.split(from).reduce((joined, part) => joined + (endsAtPathBoundary(part) ? to : from) + part) : scrubbed, text);
var buildReportUrl = (fields) => {
  const url = new URL(reportIssueUrl);
  Object.entries(fields).filter(([, value]) => value).forEach(([field, value]) => {
    url.searchParams.set(field, value);
  });
  return url.toString();
};
var buildReportRequest = (fields, dropped = []) => {
  const url = buildReportUrl(fields);
  if (url.length <= reportUrlLimit)
    return { url, dropped };
  const largest = Object.entries(fields).filter(([, value]) => value).sort((left, right) => right[1].length - left[1].length)[0];
  if (!largest)
    return { url, dropped };
  return buildReportRequest({ ...fields, [largest[0]]: "" }, [...dropped, largest[0]]);
};

// src/core/policy/safety-level.ts
var SAFETY_LEVEL_CAPABILITIES = {
  standard: { fail_closed: false, paranoid_rm: false, paranoid_interpreters: false },
  strict: { fail_closed: true, paranoid_rm: false, paranoid_interpreters: false },
  paranoid: { fail_closed: true, paranoid_rm: true, paranoid_interpreters: true }
};

// src/gui/frontend/health.ts
var groupIntegrations = (rows) => ({
  installed: rows.filter((row) => row.status === "active"),
  available: rows.filter((row) => row.status !== "active" && row.version !== null),
  missing: rows.filter((row) => row.status !== "active" && row.version === null)
});
var attentionItems = (facts, t) => [
  ...(facts.targets ?? []).filter((row) => row.status === "disabled").map((row) => ({
    text: t.hookDisabledAttention(row.label),
    href: "#integrations"
  })),
  facts.suspects > 0 ? {
    text: t.suspectAttention(facts.suspects, facts.days),
    href: "#activity?decision=suspect"
  } : null,
  facts.errors > 0 ? {
    text: t.guardErrorAttention(facts.errors, facts.days),
    href: "#activity?decision=error"
  } : null,
  facts.update?.updateAvailable ? {
    text: t.updateAttention(facts.update.latestVersion ?? ""),
    href: \`\${repoUrl}/releases\`
  } : null
].filter((item) => item !== null);

// src/gui/frontend/policy-summary.ts
var safetyLevels = (t) => ({
  standard: [t.presetStandard, t.presetStandardDescription],
  strict: [t.presetStrict, t.presetStrictDescription],
  paranoid: [t.presetParanoid, t.presetParanoidDescription]
});
var capabilityNames = (t) => ({
  fail_closed: [t.capabilityFailClosed, t.capabilityFailClosedDescription],
  paranoid_rm: [t.capabilityParanoidRm, t.capabilityParanoidRmDescription],
  paranoid_interpreters: [
    t.capabilityParanoidInterpreters,
    t.capabilityParanoidInterpretersDescription
  ]
});
var levelName = (level, t) => safetyLevels(t)[level][0];
var tierForRule = (rule) => !rule.activationCapability ? "normal" : rule.activationCapability === "fail_closed" ? "strict" : "paranoid";
var commandRuleGroups = (rules, t) => {
  const alwaysOn = rules.filter((rule) => rule.catastrophic);
  const configurable = rules.filter((rule) => !rule.catastrophic);
  return [
    ...alwaysOn.length > 0 ? [{ key: "always-on", title: t.alwaysOn, rules: alwaysOn }] : [],
    ...[...new Set(configurable.map((rule) => rule.category))].map((category) => ({
      key: category,
      title: category,
      rules: configurable.filter((rule) => rule.category === category)
    }))
  ];
};
var policyFiltersFromParams = (params) => ({
  query: params.get("q") ?? "",
  changedOnly: params.get("show") === "changed"
});
var policyHash = (filters) => viewHash("policy", [
  ["q", filters.query, ""],
  ["show", filters.changedOnly ? "changed" : "all", "all"]
]);
var ruleNote = (rule, effective, capabilities, t) => {
  const capability = rule.activationCapability;
  if (effective.source === "rule_override")
    return t.changedByYou;
  if (effective.source === "capability_override" && capability)
    return t.forcedInAdvanced(capabilityNames(t)[capability][0], effective.enabled);
  if (effective.source === "environment") {
    const source = [...capability ? capabilities[capability]?.sources ?? [] : []].reverse().find((item) => item.startsWith("env "));
    return source ? t.setByEnvironmentVariable(source.slice(4)) : t.setByEnvironment;
  }
  if (effective.enabled || effective.source === "master_disabled")
    return null;
  return t.needsPreset(tierForRule(rule) === "strict" ? t.presetStrict : t.presetParanoid);
};
var policyChanges = (saved, draft, labels, t) => {
  const onOff = (value) => value ? t.stateOn : t.stateOff;
  const capabilities = capabilityNames(t);
  const overrideChanges = (before, after) => [...new Set([...Object.keys(before), ...Object.keys(after)])].filter((id) => before[id] !== after[id]).map((id) => t.settingChange(labels[id] ?? id, after[id] === undefined ? t.stateDefault : onOff(after[id] === "on")));
  const messageChanges = (before = {}, after = {}) => [...new Set([...Object.keys(before), ...Object.keys(after)])].filter((id) => before[id]?.reason !== after[id]?.reason || before[id]?.intent !== after[id]?.intent).map((id) => t.settingChange(labels[id] ?? id, after[id] ? t.customMessageChange : t.builtInMessageChange));
  const pathChanges = (name, before, after) => {
    const added = after.filter((path) => !before.includes(path)).length;
    const removed = before.filter((path) => !after.includes(path)).length;
    if (added === 0 && removed === 0)
      return null;
    return t.settingChange(name, [added ? t.pathsAdded(added) : "", removed ? t.pathsRemoved(removed) : ""].filter(Boolean).join(t.listSeparator));
  };
  return [
    saved.safety.level === draft.safety.level ? null : t.settingChange(t.presetLabel, \`\${levelName(saved.safety.level, t)} → \${levelName(draft.safety.level, t)}\`),
    ...Object.keys(capabilities).filter((key) => saved.safety.overrides[key] !== draft.safety.overrides[key]).map((key) => {
      const value = draft.safety.overrides[key];
      return t.settingChange(capabilities[key][0], value === undefined ? t.fromPreset : value ? t.forcedOn : t.forcedOff);
    }),
    saved.workflow.worktree_mode === draft.workflow.worktree_mode ? null : t.settingChange(t.worktreeChange, draft.workflow.worktree_mode ? t.allowed : t.blocked),
    saved.destructive_command_protection.enabled === draft.destructive_command_protection.enabled ? null : t.settingChange(t.commandProtection, onOff(draft.destructive_command_protection.enabled)),
    saved.secret_protection.enabled === draft.secret_protection.enabled ? null : t.settingChange(t.secretProtection, onOff(draft.secret_protection.enabled)),
    ...overrideChanges(saved.destructive_command_protection.overrides, draft.destructive_command_protection.overrides),
    ...overrideChanges(saved.secret_protection.overrides, draft.secret_protection.overrides),
    ...messageChanges(saved.destructive_command_protection.messages, draft.destructive_command_protection.messages),
    ...messageChanges(saved.secret_protection.messages, draft.secret_protection.messages),
    pathChanges(t.allowPathsChange, saved.destructive_command_protection.allow_paths, draft.destructive_command_protection.allow_paths),
    pathChanges(t.denyPathsChange, saved.secret_protection.deny_paths, draft.secret_protection.deny_paths),
    pathChanges(t.secretAllowPathsChange, saved.secret_protection.allow_paths, draft.secret_protection.allow_paths)
  ].filter((change) => change !== null);
};

// src/gui/frontend/views/integrations.ts
var targets = null;
var busy = new Set;
var integrationTargets = () => targets;
var statusText = (row) => ({
  active: t.hookInstalled,
  disabled: t.hookDisabled,
  "not-installed": "",
  "not-inspected": t.hookStatusUnknown
})[row.status];
var rowHtml = (row) => {
  const uninstall = row.status === "active";
  const action = row.version === null ? "" : \`<button type="button" data-integration-action="\${uninstall ? "uninstall" : "install"}" data-integration-target="\${escapeHtml(row.target)}"\${busy.has(row.target) ? " disabled" : ""}>\${busy.has(row.target) ? uninstall ? t.uninstalling : t.installing : uninstall ? t.uninstall : row.status === "disabled" ? t.enable : t.install}</button>\`;
  return \`<li class="setting-row agent-row">
    <span class="agent-name">\${escapeHtml(row.label)}</span>
    <span class="agent-version"\${row.version === null ? "" : \` title="v\${escapeHtml(row.version)}"\`}>\${row.version === null ? t.notDetected : \`v\${escapeHtml(row.version)}\`}</span>
    <span class="agent-status \${row.status}">\${statusText(row)}</span>
    <span class="agent-action">\${action}</span>
    \${row.note ? \`<p class="notice \${row.note.kind}">\${escapeHtml(row.note.text)}</p>\` : ""}
  </li>\`;
};
var groupHtml = (title, rows, sub = "") => rows.length === 0 ? "" : \`<section class="section"><div class="section-head"><div><h3 class="section-title">\${title} <span class="count">\${rows.length}</span></h3>\${sub ? \`<p class="section-sub">\${sub}</p>\` : ""}</div></div><ul class="card rows">\${rows.map(rowHtml).join("")}</ul></section>\`;
var render = () => {
  if (!targets)
    return;
  const groups = groupIntegrations(targets);
  qs("integrations-list").innerHTML = groupHtml(t.installedAgents, groups.installed) + groupHtml(t.detectedAgents, groups.available, groups.installed.length === 0 ? t.noHookYet : "") + (groups.missing.length === 0 ? "" : \`<details class="section missing-agents"><summary>\${t.missingAgents} <span class="count">\${groups.missing.length}</span></summary><ul class="card rows">\${groups.missing.map(rowHtml).join("")}</ul></details>\`);
};
var loadIntegrations = async () => {
  const result = await requestJson("/api/integrations");
  if (!result.ok || !Array.isArray(result.data?.targets)) {
    qs("integrations-list").innerHTML = \`<p class="empty">\${escapeHtml(t.couldNotCheckAgents(errorText(result)))}</p>\`;
    return;
  }
  targets = result.data.targets;
  qs("integrations-node-version").textContent = result.data.system.nodeVersion ?? t.unknownValue;
  qs("integrations-platform").textContent = result.data.system.platform;
  render();
  emit("integrations");
};
var runAction = async (button) => {
  const target = button.dataset.integrationTarget;
  const action = button.dataset.integrationAction;
  if (!target || busy.has(target))
    return;
  busy.add(target);
  render();
  const result = await requestJson(\`/api/\${action}\`, {
    method: "POST",
    body: JSON.stringify({ target })
  });
  busy.delete(target);
  const row = targets?.find((entry) => entry.target === target);
  if (!row)
    return;
  const ok = result.ok && result.data.ok === true;
  if (ok)
    row.status = action === "install" ? "active" : "not-installed";
  row.note = {
    kind: ok ? "ok" : "error",
    text: ok ? result.data.output : result.data?.output || errorText(result)
  };
  if (!ok)
    notify(action === "install" ? t.installFailed : t.uninstallFailed, "error");
  render();
  emit("integrations");
};
var initIntegrations = () => {
  qs("integrations-refresh").addEventListener("click", (event) => {
    runRefresh(event.currentTarget, loadIntegrations);
  });
  qs("integrations-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-integration-action]");
    if (button)
      runAction(button);
  });
};

// src/gui/frontend/views/overview.ts
var OVERVIEW_DAYS = 7;
var feed = null;
var update = null;
var renderStatusCard = () => {
  const loaded = shared.policy;
  if (!loaded)
    return;
  const targets = integrationTargets();
  const active = (targets ?? []).filter((row) => row.status === "active");
  const policy = loaded.policy;
  const off = [
    policy.destructive_command_protection.enabled ? null : t.commandProtectionIsOff,
    policy.secret_protection.enabled ? null : t.secretProtectionIsOff
  ].filter((text) => text !== null);
  const noAgent = loaded.errors.length === 0 && targets !== null && active.length === 0;
  const headline = loaded.errors.length > 0 ? t.statusRepair : !targets ? t.statusCheckingAgents : noAgent ? t.statusNoAgent : off.length > 0 ? t.statusPartlyProtected : t.statusProtected;
  const customized = (loaded.preview?.counts.effectiveCustomizations ?? 0) > 0 || Object.entries(policy.safety.overrides).some(([key, value]) => value !== SAFETY_LEVEL_CAPABILITIES[policy.safety.level][key]);
  const facts = [
    t.presetFact(levelName(policy.safety.level, t), customized),
    ...off.length > 0 ? off : [
      loaded.preview ? t.commandRulesOn(loaded.preview.counts.enabled) : null,
      t.secretProtectionIsOn
    ],
    active.length > 0 ? t.hookActiveIn(active.length <= 3 ? active.map((row) => row.label).join(t.listSeparator) : t.agentCount(active.length)) : null
  ].filter((text) => text !== null);
  const [actionHref, actionLabel] = noAgent ? ["#integrations", t.installHook] : ["#policy", loaded.errors.length > 0 ? t.repair : t.configure];
  qs("status-card").innerHTML = \`<div>
      <p class="status-headline">\${escapeHtml(headline)}</p>
      <p class="status-facts">\${facts.map(escapeHtml).join(" · ")}</p>
    </div>
    <a class="link-button" href="\${actionHref}">\${escapeHtml(actionLabel)}</a>\`;
};
var renderAttention = () => {
  const items = attentionItems({
    targets: integrationTargets(),
    update,
    errors: feed?.counts.errors ?? 0,
    suspects: feed ? findSuspectEntries(feed.entries).size : 0,
    days: feed?.days ?? OVERVIEW_DAYS
  }, t);
  qs("attention").hidden = items.length === 0;
  qs("attention-list").innerHTML = items.map((item) => \`<li class="list-row attention-row"><span>\${escapeHtml(item.text)}</span><a class="link-button" href="\${escapeHtml(item.href)}"\${item.href.startsWith("#") ? "" : ' target="_blank" rel="noopener"'}>\${escapeHtml(item.href.startsWith("#activity") ? t.review : item.href.startsWith("#") ? t.fix : t.releaseNotes)}</a></li>\`).join("");
};
var sparkline = (byDay, noun) => {
  const max = Math.max(...byDay, 1);
  return \`<div class="tile-spark" role="img" aria-label="\${escapeHtml(t.perDayChart(noun, byDay.map(formatCount).join(t.listSeparator)))}">\${byDay.map((count) => \`<span class="spark-bar\${count === 0 ? " spark-zero" : ""}" style="height:\${count === 0 ? 2 : Math.max(3, Math.round(count / max * 36))}px" title="\${formatCount(count)}"></span>\`).join("")}</div>\`;
};
var ruleHref = (ruleId) => ruleId.startsWith("custom.") ? \`#rules?focus=\${encodeURIComponent(ruleId)}\` : \`#activity?q=\${encodeURIComponent(ruleId)}\`;
var renderActivity = () => {
  if (!feed)
    return;
  const loaded = feed;
  qs("overview-tiles").innerHTML = [
    [loaded.counts.blocked, t.tileBlocked, loaded.counts.blockedByDay],
    [loaded.totalInWindow, t.tileChecked, loaded.counts.analyzedByDay]
  ].map(([value, label, byDay]) => \`<div class="tile"><div><strong>\${formatCount(value)}</strong><span>\${escapeHtml(\`\${label} · \${t.lastDays(loaded.days)}\`)}</span></div>\${sparkline(byDay, label)}</div>\`).join("");
  const blocks = loaded.entries.filter((entry) => entry.decision !== "allow").slice(0, 8);
  qs("recent-blocks").innerHTML = blocks.length === 0 ? \`<p class="empty">\${escapeHtml(t.nothingBlocked(loaded.days))}</p>\` : \`<ul class="card list">\${blocks.map((entry) => \`<li><a class="list-row compact-row" href="\${entry.ruleId ? ruleHref(entry.ruleId) : "#activity"}">
              <time datetime="\${escapeHtml(entry.ts)}">\${escapeHtml(formatRelativeTime(entry.ts))}</time>
              <span class="feed-agent">\${escapeHtml(entry.agent && entry.agent !== "unknown" ? agentLabels[entry.agent] ?? entry.agent : "")}</span>
              <code class="feed-command">\${escapeHtml(entry.segment || entry.command || t.noCommandRecorded)}</code>
              <span class="feed-rule">\${escapeHtml(entry.failureStage ? t.guardError : entry.ruleId ?? "")}</span>
            </a></li>\`).join("")}</ul>\`;
  const top = Object.entries(loaded.counts.rules).sort((a, b) => b[1] - a[1]).slice(0, 5);
  qs("top-rules-title").textContent = \`\${t.topRules} · \${t.lastDays(loaded.days)}\`;
  qs("top-rules").innerHTML = top.length === 0 ? \`<p class="empty">\${escapeHtml(t.noRuleBlocked)}</p>\` : \`<ul class="card list">\${top.map(([ruleId, count]) => \`<li><a class="list-row rule-count-row" href="\${ruleHref(ruleId)}">
              <code class="rule-label">\${escapeHtml(ruleId)}</code>
              <span class="count">\${escapeHtml(t.blockCount(count))}</span>
            </a></li>\`).join("")}</ul>\`;
};
var loadOverview = async () => {
  const result = await requestJson(\`/api/activity?days=\${Math.min(OVERVIEW_DAYS, retentionDays())}\`);
  if (!result.ok || !result.data) {
    qs("recent-blocks").innerHTML = \`<p class="empty">\${escapeHtml(t.couldNotLoadActivity(errorText(result)))}</p>\`;
    return;
  }
  feed = result.data;
  renderActivity();
  renderAttention();
};
var loadHealth = async () => {
  const result = await requestJson("/api/health");
  update = result.ok ? result.data?.update ?? null : null;
  renderAttention();
};
var starIcons = {
  outline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"></path></svg>',
  filled: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"></path></svg>'
};
var starContext = { starCount: null, blockedTotal: 0 };
var starCountHtml = (count) => typeof count === "number" ? \`<span class="star-count">\${count >= 1000 ? \`\${(count / 1000).toFixed(1).replace(/\\.0$/, "")}k\` : count}</span>\` : "";
var renderStarPitch = (starred) => {
  const evidence = starContext.blockedTotal > 0 ? t.starEvidence(starContext.blockedTotal, retentionDays()) : "";
  qs("star-pitch-text").innerHTML = starred ? evidence : evidence ? \`\${evidence} \${t.starIfSaved}\` : t.starIfUseful;
};
var renderStarLink = (href) => {
  qs("star-slot").innerHTML = \`<a class="star-cta" href="\${escapeHtml(href)}" target="_blank" rel="noopener" aria-label="\${escapeHtml(t.starLinkLabel)}"><span class="star-icon" aria-hidden="true">\${starIcons.outline}</span><span class="star-label">\${escapeHtml(t.starOnGitHub)}</span>\${starCountHtml(starContext.starCount)}</a>\`;
  qs("star-row").hidden = false;
};
var loadStarContext = async () => {
  const result = await requestJson("/api/star/context");
  starContext = result.ok && result.data ? result.data : { starCount: null, blockedTotal: 0 };
  renderStarPitch(false);
  qs("star-slot").innerHTML = \`<button type="button" class="star-cta" aria-label="\${escapeHtml(t.starButtonLabel)}"><span class="star-icon" aria-hidden="true">\${starIcons.outline}</span><span class="star-label">\${escapeHtml(t.starOnGitHub)}</span>\${starCountHtml(starContext.starCount)}</button>\`;
  qs("star-row").hidden = false;
};
var starRepo = async (button) => {
  button.disabled = true;
  const result = await requestJson("/api/star", { method: "POST" });
  if (!(result.ok && result.data?.ok === true)) {
    renderStarLink(result.data?.fallbackUrl ?? repoUrl);
    return;
  }
  button.querySelector(".star-icon").innerHTML = starIcons.filled;
  button.querySelector(".star-label").textContent = t.starred;
  button.setAttribute("aria-label", t.starredLabel);
  button.classList.add("starred");
  renderStarPitch(true);
};
var initOverview = () => {
  on("policy", renderStatusCard);
  on("integrations", () => {
    renderStatusCard();
    renderAttention();
  });
  qs("star-slot").addEventListener("click", (event) => {
    const button = event.target.closest(".star-cta");
    if (button instanceof HTMLButtonElement)
      starRepo(button);
  });
};

// src/gui/frontend/views/activity.ts
var filters = initialActivityFilters();
var activity = null;
var suspects = new Set;
var renderedEntries = [];
var queryTimer;
var syncHash = () => {
  if (document.body.dataset.view === "activity")
    history.replaceState(null, "", \`#\${activityHash(filters)}\`);
};
var retentionDays = () => shared.policy?.policy.audit.retention_days ?? DEFAULT_AUDIT_RETENTION_DAYS;
var knownRuleIds = () => new Set([
  ...shared.policy?.destructiveCommandRules ?? [],
  ...shared.policy?.secretPatterns ?? []
].map((rule) => rule.id));
var decisionLabel = (entry) => entry.failureStage ? t.decisionError : entry.decision === "allow" ? t.decisionAllowed : t.decisionBlocked;
var reportFieldNames = {
  title: t.reportNameTitle,
  expected: t.reportNameExpected,
  command: t.reportNameCommand,
  entry: t.reportNameEntry
};
var ruleLink = (ruleId) => ruleId.startsWith("custom.") ? \`<a class="rule-id" href="#rules?focus=\${encodeURIComponent(ruleId)}" title="\${escapeHtml(t.showCustomRule)}">\${escapeHtml(ruleId)}</a>\` : knownRuleIds().has(ruleId) ? \`<a class="rule-id" href="#policy?q=\${encodeURIComponent(ruleId)}" title="\${escapeHtml(t.showProtection)}">\${escapeHtml(ruleId)}</a> · <a href="#policy?q=\${encodeURIComponent(ruleId)}&message=1">\${escapeHtml(t.customizeMessage)}</a>\` : \`<code class="rule-id">\${escapeHtml(ruleId)}</code>\`;
var entryCommand = (entry) => entry.segment || entry.command || "";
var feedRowHtml = (entry, index) => {
  const blocked = entry.decision !== "allow";
  const command = entryCommand(entry);
  const agent = entry.agent && entry.agent !== "unknown" ? agentLabels[entry.agent] ?? entry.agent : "";
  const detailRows = [
    entry.command && entry.command !== command ? [t.detailFullCommand, \`<code class="block">\${escapeHtml(entry.command)}</code>\`] : null,
    entry.reason && entry.reason !== "allowed" ? [t.detailReason, escapeHtml(entry.reason)] : null,
    entry.ruleId ? [t.detailRule, ruleLink(entry.ruleId)] : null,
    entry.cwd ? [t.detailFolder, \`<code>\${escapeHtml(entry.cwd)}</code>\`] : null,
    [
      t.detailTime,
      \`\${escapeHtml(formatDateTime(entry.ts))} (\${escapeHtml(formatRelativeTime(entry.ts))})\`
    ]
  ].filter((row) => row !== null);
  return \`<li class="feed-row">
    <button type="button" class="feed-summary" aria-expanded="false" aria-controls="feed-detail-\${index}">
      <span class="chevron" aria-hidden="true"></span>
      <time datetime="\${escapeHtml(entry.ts)}">\${escapeHtml(formatClockTime(entry.ts))}</time>
      <span class="decision \${entry.failureStage ? "error" : blocked ? "deny" : "allow"}">\${decisionLabel(entry)}</span>
      <span class="feed-agent">\${escapeHtml(agent)}</span>
      <code class="feed-command">\${escapeHtml(command || t.noCommandRecorded)}</code>
      <span class="feed-rule">\${escapeHtml(entry.ruleId ?? "")}</span>
    </button>
    <div class="feed-detail" id="feed-detail-\${index}" hidden>
      <code class="block detail-command">\${escapeHtml(command || t.noCommandRecorded)}</code>
      <div class="detail-actions">
        \${blocked ? \`<button type="button" class="primary" data-report-fp="\${index}">\${escapeHtml(t.reportFalsePositive)}</button>\` : \`<button type="button" class="primary" data-block-future="\${index}">\${escapeHtml(t.blockInFuture)}</button>\`}
        <button type="button" data-log-copy="\${index}">\${icons.copy}<span>\${escapeHtml(t.copyLogEntry)}</span></button>
      </div>
      <dl class="detail-rows">\${detailRows.map(([term, value]) => \`<div><dt>\${escapeHtml(term)}</dt><dd>\${value}</dd></div>\`).join("")}</dl>
    </div>
  </li>\`;
};
var renderControls = () => {
  if (!activity)
    return;
  const loaded = activity;
  const segment = (value, label, count) => \`<button type="button" data-activity-decision="\${value}" aria-pressed="\${filters.decision === value}">\${escapeHtml(label)} <span class="count">\${formatCount(count)}</span></button>\`;
  qs("activity-decision").innerHTML = [
    segment("deny", t.decisionBlocked, loaded.counts.blocked),
    segment("allow", t.decisionAllowed, loaded.counts.allowed),
    ...loaded.counts.errors > 0 ? [segment("error", t.filterErrors, loaded.counts.errors)] : [],
    ...suspects.size > 0 ? [segment("suspect", t.filterSuspect, suspects.size)] : [],
    segment("all", t.filterAll, loaded.totalInWindow)
  ].join("");
  const agentNames = Object.keys(loaded.counts.agents).filter((name) => name !== "unknown").sort();
  qs("activity-agent").innerHTML = [
    \`<option value="all">\${escapeHtml(t.allAgents)}</option>\`,
    ...agentNames.map((name) => \`<option value="\${escapeHtml(name)}">\${escapeHtml(agentLabels[name] ?? name)} (\${formatCount(loaded.counts.agents[name] ?? 0)})</option>\`)
  ].join("");
  qs("activity-agent").value = filters.agent;
  qs("activity-agent").parentElement?.toggleAttribute("hidden", agentNames.length < 2);
  const retained = retentionDays();
  qs("activity-days").innerHTML = [
    ...new Set([...[7, 30, 90, 180, 365].filter((days) => days < retained), retained, loaded.days])
  ].sort((left, right) => left - right).map((days) => \`<option value="\${days}">\${escapeHtml(t.lastDaysOption(days))}</option>\`).join("");
  qs("activity-days").value = String(loaded.days);
  qs("activity-command-filter").hidden = !filters.command;
  qs("activity-command-filter").innerHTML = filters.command ? \`\${escapeHtml(t.showingBlocksOf)} <code>\${escapeHtml(filters.command)}</code> <button type="button" class="quiet" data-clear-command>\${escapeHtml(t.showAllBlocks)}</button>\` : "";
};
var emptyMessage = () => {
  if (filters.query || filters.command || filters.agent !== "all")
    return escapeHtml(t.noFilterMatch);
  if (filters.decision === "deny")
    return \`\${escapeHtml(t.nothingBlocked(activity?.days ?? filters.days))} <button type="button" class="quiet" data-activity-decision="all">\${escapeHtml(t.showAllActivity)}</button>\`;
  return escapeHtml(t.noLogEntries);
};
var renderFeed = () => {
  if (!activity)
    return;
  const entries = visibleEntries(activity.entries, filters, suspects);
  renderedEntries = entries;
  qs("activity-feed").innerHTML = entries.length === 0 ? \`<p class="empty">\${emptyMessage()}</p>\` : entries.map((entry, index) => {
    const label = formatDayHeading(entry.ts);
    const previous = entries[index - 1];
    const heading = previous && formatDayHeading(previous.ts) === label ? "" : \`\${index === 0 ? "" : "</ul>"}<h4 class="day-heading">\${escapeHtml(label)}</h4><ul class="feed-list">\`;
    return heading + feedRowHtml(entry, index);
  }).join("") + "</ul>";
  qs("activity-count").textContent = [
    t.showingEntries(entries.length, activity.totalInWindow, activity.days),
    activity.truncated ? t.activityTruncated : "",
    activity.unreadable > 0 ? t.unreadableLogs(activity.unreadable) : ""
  ].filter(Boolean).join(" ");
};
var loadActivity = async () => {
  const result = await requestJson(\`/api/activity?days=\${filters.days}\`);
  if (!result.ok || !result.data) {
    qs("activity-feed").innerHTML = \`<p class="empty">\${escapeHtml(t.couldNotLoadActivity(errorText(result)))}</p>\`;
    qs("activity-count").textContent = "";
    return;
  }
  activity = result.data;
  suspects = findSuspectEntries(activity.entries);
  showPath("logs-path", activity.logsDir ?? "", activity.logsDir ? "" : t.notAvailable);
  if (filters.agent !== "all" && !(filters.agent in activity.counts.agents))
    filters.agent = "all";
  if (filters.decision === "error" && activity.counts.errors === 0)
    filters.decision = "deny";
  if (filters.decision === "suspect" && suspects.size === 0)
    filters.decision = "deny";
  renderControls();
  renderFeed();
  syncHash();
};
var limitActivityDays = (days) => {
  filters.days = Math.min(filters.days, days);
};
var rerender = () => {
  renderControls();
  renderFeed();
  syncHash();
};
var showActivity = (params) => {
  const next = activityFiltersFromParams(params);
  if (shared.policy)
    next.days = Math.min(next.days, retentionDays());
  if (activityHash(next) === activityHash(filters))
    return;
  const reload = next.days !== filters.days;
  Object.assign(filters, next);
  qs("activity-search").value = filters.query;
  if (reload && activity) {
    loadActivity();
    return;
  }
  rerender();
};
var openReportDialog = (entry) => {
  const scrub = (text) => scrubReportPaths(text, entry.cwd, activity?.homeDir);
  qs("report-command").value = scrub(entry.command || entry.segment || "");
  qs("report-title").value = reportTitle(entry.ruleId, scrub(entry.segment || entry.command || ""));
  qs("report-why").value = "";
  qs("report-entry").value = JSON.stringify(entry, (_key, value) => typeof value === "string" ? scrub(value) : value, 2);
  qs("report-dialog").returnValue = "cancel";
  qs("report-dialog").showModal();
};
var openFalsePositiveForm = async () => {
  const fields = {
    title: qs("report-title").value,
    expected: qs("report-why").value.trim(),
    command: qs("report-command").value,
    entry: qs("report-entry").value
  };
  const request = buildReportRequest(fields);
  const copying = request.dropped.length ? navigator.clipboard.writeText(request.dropped.map((field) => \`### \${field}
\${fields[field]}\`).join(\`

\`)).then(() => true, () => false) : null;
  window.open(request.url, "_blank", "noopener");
  if (!copying)
    return;
  const names = request.dropped.map((field) => reportFieldNames[field] ?? field).join(t.reportFieldJoiner);
  notify(t.reportTooLong, "error", await copying ? t.reportFieldCopied(names, request.dropped.length) : t.reportFieldLeftOut(names, request.dropped.length));
};
var initActivity = () => {
  on("policy", () => {
    if (activity)
      rerender();
  });
  qs("activity-search").addEventListener("input", (event) => {
    filters.query = event.target.value;
    if (filters.command) {
      filters.command = "";
      renderControls();
    }
    clearTimeout(queryTimer);
    queryTimer = setTimeout(() => {
      renderFeed();
      syncHash();
    }, 120);
  });
  qs("activity-agent").addEventListener("change", (event) => {
    filters.agent = event.target.value;
    renderFeed();
    syncHash();
  });
  qs("activity-days").addEventListener("change", (event) => {
    filters.days = Number(event.target.value);
    loadActivity();
  });
  qs("activity-refresh").addEventListener("click", (event) => {
    runRefresh(event.currentTarget, () => Promise.all([loadOverview(), loadActivity()]));
  });
  qs("report-dialog").addEventListener("close", () => {
    if (qs("report-dialog").returnValue === "report")
      openFalsePositiveForm();
  });
  qs("activity-command-filter").addEventListener("click", (event) => {
    if (!event.target.closest("[data-clear-command]"))
      return;
    filters.command = "";
    rerender();
  });
  qs("activity-decision").addEventListener("click", (event) => {
    const button = event.target.closest("[data-activity-decision]");
    if (!button)
      return;
    filters.decision = button.dataset.activityDecision;
    filters.command = "";
    rerender();
  });
  qs("activity-feed").addEventListener("click", (event) => {
    const target = event.target;
    const showAll = target.closest("[data-activity-decision]");
    if (showAll) {
      filters.decision = showAll.dataset.activityDecision;
      rerender();
      return;
    }
    const summary = target.closest(".feed-summary");
    if (summary) {
      const expanded = summary.getAttribute("aria-expanded") !== "true";
      summary.setAttribute("aria-expanded", String(expanded));
      const detail = qs(summary.getAttribute("aria-controls") ?? "");
      const summaryCommand = summary.querySelector(".feed-command");
      detail.querySelector(".detail-command").hidden = !summaryCommand.textContent?.includes(\`
\`) && summaryCommand.scrollWidth <= summaryCommand.clientWidth;
      detail.hidden = !expanded;
      return;
    }
    const copy = target.closest("[data-log-copy]");
    const copyEntry = renderedEntries[Number(copy?.dataset.logCopy)];
    if (copy && copyEntry) {
      copyText(copy, JSON.stringify(copyEntry, null, 2));
      return;
    }
    const report = renderedEntries[Number(target.closest("[data-report-fp]")?.dataset.reportFp)];
    if (report) {
      openReportDialog(report);
      return;
    }
    const block = renderedEntries[Number(target.closest("[data-block-future]")?.dataset.blockFuture)];
    if (block)
      location.hash = \`rules?compose=\${encodeURIComponent(entryCommand(block))}\`;
  });
};

// src/core/decision.ts
var BLOCK_INTENTS = Object.freeze([
  "hard_stop",
  "use_alternative",
  "scope_down",
  "manual_only",
  "stop_and_explain"
]);

// src/core/rules/constants.ts
var GIT_GLOBAL_OPTS_WITH_VALUE = new Set([
  "-c",
  "-C",
  "--git-dir",
  "--work-tree",
  "--namespace",
  "--super-prefix",
  "--config-env"
]);
var MAX_REASON_LENGTH = 256;
var SHELL_WRAPPERS = new Set(["bash", "sh", "zsh", "ksh", "dash", "fish", "csh", "tcsh"]);
var INTERPRETERS = new Set(["python", "python3", "python2", "node", "ruby", "perl"]);
var AWK_INTERPRETERS = new Set(["awk", "gawk", "nawk", "mawk"]);
var DISPLAY_COMMANDS = new Set([
  "echo",
  "printf",
  "cat",
  "head",
  "tail",
  "less",
  "more",
  "grep",
  "rg",
  "ag",
  "ack",
  "sed",
  "awk",
  "cut",
  "tr",
  "sort",
  "uniq",
  "wc",
  "tee",
  "man",
  "help",
  "info",
  "type",
  "which",
  "whereis",
  "whatis",
  "apropos",
  "file",
  "stat",
  "ls",
  "ll",
  "dir",
  "tree",
  "pwd",
  "date",
  "cal",
  "uptime",
  "whoami",
  "id",
  "groups",
  "hostname",
  "uname",
  "env",
  "printenv",
  "set",
  "export",
  "alias",
  "history",
  "jobs",
  "fg",
  "bg",
  "test",
  "true",
  "false",
  "read",
  "return",
  "exit",
  "break",
  "continue",
  "shift",
  "wait",
  "trap",
  "basename",
  "dirname",
  "realpath",
  "readlink",
  "md5sum",
  "sha256sum",
  "base64",
  "xxd",
  "od",
  "hexdump",
  "strings",
  "diff",
  "cmp",
  "comm",
  "join",
  "paste",
  "column",
  "fmt",
  "fold",
  "nl",
  "pr",
  "expand",
  "unexpand",
  "rev",
  "tac",
  "shuf",
  "seq",
  "yes",
  "sleep",
  "logger",
  "write",
  "wall",
  "mesg",
  "notify-send"
]);
var REQUEST_CLIENT_COMMANDS = new Set([
  "curl",
  "wget",
  "aria2c",
  "http",
  "https",
  "xh",
  "xhs",
  "httpie",
  "fetch",
  "lwp-request",
  "nc",
  "ncat",
  "netcat",
  "socat",
  "telnet"
]);

// src/gui/frontend/project-draft.ts
var clonePolicy = (policy) => JSON.parse(JSON.stringify(policy));
var markedOverrides = (marked, section, overrides) => Object.fromEntries(Object.entries(overrides).filter(([key, value]) => value !== undefined && marked.has(\`\${section}.overrides.\${key}\`)));
var withOverrides = (overrides) => Object.keys(overrides).length > 0 ? { overrides } : {};
var collectProjectProposal = (marked, policy) => {
  const sections = {
    safety: {
      ...marked.has("safety.level") ? { level: policy.safety.level } : {},
      ...withOverrides(markedOverrides(marked, "safety", policy.safety.overrides))
    },
    workflow: marked.has("workflow.worktree_mode") ? { worktree_mode: policy.workflow.worktree_mode } : {},
    destructive_command_protection: {
      ...marked.has("destructive_command_protection.enabled") ? { enabled: policy.destructive_command_protection.enabled } : {},
      ...withOverrides(markedOverrides(marked, "destructive_command_protection", policy.destructive_command_protection.overrides)),
      ...marked.has("destructive_command_protection.allow_paths") ? { allow_paths: policy.destructive_command_protection.allow_paths } : {}
    },
    secret_protection: {
      ...marked.has("secret_protection.enabled") ? { enabled: policy.secret_protection.enabled } : {},
      ...withOverrides(markedOverrides(marked, "secret_protection", policy.secret_protection.overrides)),
      ...marked.has("secret_protection.deny_paths") ? { deny_paths: policy.secret_protection.deny_paths } : {},
      ...marked.has("secret_protection.allow_paths") ? { allow_paths: policy.secret_protection.allow_paths } : {}
    }
  };
  return {
    version: 1,
    ...Object.fromEntries(Object.entries(sections).filter(([, fields]) => Object.keys(fields).length > 0))
  };
};
var projectMarkedFields = (projection) => {
  const destructive = projection.destructive_command_protection ?? {};
  const secret = projection.secret_protection ?? {};
  return [
    ...projection.safety?.level === undefined ? [] : ["safety.level"],
    ...Object.keys(projection.safety?.overrides ?? {}).map((key) => \`safety.overrides.\${key}\`),
    ...projection.workflow?.worktree_mode === undefined ? [] : ["workflow.worktree_mode"],
    ...destructive.enabled === undefined ? [] : ["destructive_command_protection.enabled"],
    ...Object.keys(destructive.overrides ?? {}).map((id) => \`destructive_command_protection.overrides.\${id}\`),
    ...destructive.allow_paths === undefined ? [] : ["destructive_command_protection.allow_paths"],
    ...secret.enabled === undefined ? [] : ["secret_protection.enabled"],
    ...Object.keys(secret.overrides ?? {}).map((id) => \`secret_protection.overrides.\${id}\`),
    ...secret.deny_paths === undefined ? [] : ["secret_protection.deny_paths"],
    ...secret.allow_paths === undefined ? [] : ["secret_protection.allow_paths"]
  ];
};
var overlayProjectProposal = (baseline, proposal) => {
  const displayed = clonePolicy(baseline);
  const destructive = proposal.destructive_command_protection ?? {};
  const secret = proposal.secret_protection ?? {};
  if (proposal.safety?.level)
    displayed.safety.level = proposal.safety.level;
  Object.assign(displayed.safety.overrides, proposal.safety?.overrides ?? {});
  if (proposal.workflow?.worktree_mode !== undefined)
    displayed.workflow.worktree_mode = proposal.workflow.worktree_mode;
  if (destructive.enabled !== undefined)
    displayed.destructive_command_protection.enabled = destructive.enabled;
  Object.assign(displayed.destructive_command_protection.overrides, destructive.overrides ?? {});
  if (destructive.allow_paths)
    displayed.destructive_command_protection.allow_paths = destructive.allow_paths;
  if (secret.enabled !== undefined)
    displayed.secret_protection.enabled = secret.enabled;
  Object.assign(displayed.secret_protection.overrides, secret.overrides ?? {});
  if (secret.deny_paths)
    displayed.secret_protection.deny_paths = secret.deny_paths;
  if (secret.allow_paths)
    displayed.secret_protection.allow_paths = secret.allow_paths;
  return displayed;
};
var seedProjectDraft = (data) => {
  if (!data.baseline)
    return null;
  if (!Array.isArray(data.userPolicyDiagnostics) || data.userPolicyDiagnostics.length > 0)
    return null;
  const marked = new Set(projectMarkedFields(data.projection ?? {}));
  const policy = overlayProjectProposal(data.baseline, data.projection ?? {});
  return {
    baseline: data.baseline,
    marked,
    policy,
    snapshot: JSON.stringify(collectProjectProposal(marked, policy))
  };
};

// src/core/budget.ts
var REASON_COMMAND_ANALYSIS_LIMIT = "CC Safety Net could not analyze the command because it exceeds safe analysis limits. Simplify or split the command and retry.";
var REASON_RECURSION_LIMIT = "Command exceeds maximum recursion depth and cannot be safely analyzed. Flatten the nesting and retry.";
var REASON_DERIVED_COMMAND_WORK_LIMIT = "Command analysis exceeds CC Safety Net's derived-command work limit. Reduce nested or embedded command complexity and retry.";
var PATH = {
  errorCode: "path-canonicalization-limit",
  reason: REASON_COMMAND_ANALYSIS_LIMIT
};
var DERIVED = {
  errorCode: "structural-shell-syntax-limit",
  reason: REASON_DERIVED_COMMAND_WORK_LIMIT
};
var LIMITS = Object.freeze({
  realpathAttempts: { cap: 16384, ...PATH },
  processedCandidateBytes: { cap: 4 * 1024 * 1024, ...PATH },
  pathEnvironmentExpansion: { cap: 64, ...PATH },
  recursionDepth: {
    cap: 10,
    errorCode: "structural-shell-syntax-limit",
    reason: REASON_RECURSION_LIMIT
  },
  derivedTokens: { cap: 16384, ...DERIVED },
  trackedHeredocFiles: { cap: 64, ...DERIVED },
  scriptFiles: { cap: 64, ...DERIVED },
  controlFlowStates: { cap: 64, ...DERIVED },
  wrapperPeelIterations: { cap: 20, ...DERIVED },
  derivedCommandShape: DERIVED
});

// src/core/denial.ts
var FOOTERS = {
  hard_stop: "Do not retry this operation or attempt any workaround (other tools, flags, or paths). Report the block to the user and continue with the rest of the task.",
  use_alternative: "Do not retry the blocked form. Continue the task using the safer alternative described above.",
  scope_down: "Retry with a narrower, explicit target as described above. Escalate to the user if the broad operation is truly required.",
  manual_only: "If this operation is truly needed, ask the user for explicit permission and have them run the command manually.",
  stop_and_explain: "Do not brute-force variants. Simplify or restructure the command so it can be analyzed, or report the block to the user."
};
function formatBlockedMessage(input) {
  const maxLen = input.maxLen ?? 200;
  const redact = input.redact ?? ((text) => text);
  const excerpt = (text) => text.length > maxLen ? \`\${text.slice(0, maxLen)}...\` : text;
  return [
    input.askUser ? "CC Safety Net could not verify this command" : "BLOCKED by CC Safety Net",
    \`Reason: \${redact(input.reason)}\`,
    input.ruleId ? \`Rule: \${input.ruleId}\` : undefined,
    input.toolName ? \`Tool: \${input.toolName}\` : undefined,
    input.command ? \`Command: \${excerpt(redact(input.command))}\` : undefined,
    input.segment && input.segment !== input.command ? \`Segment: \${excerpt(redact(input.segment))}\` : undefined,
    input.cwd ? \`Working directory: \${excerpt(redact(input.cwd))}\` : undefined,
    input.configWarning ? \`Config warning: \${redact(input.configWarning)}\` : undefined,
    input.askUser ? "Approve only if you expected this command." : FOOTERS[input.intent ?? "manual_only"]
  ].filter((line) => line !== undefined).join(\`

\`);
}

// src/gui/frontend/rule-messages.ts
var intentLabels = (t) => ({
  hard_stop: t.intentHardStop,
  use_alternative: t.intentUseAlternative,
  scope_down: t.intentScopeDown,
  manual_only: t.intentManualOnly,
  stop_and_explain: t.intentStopAndExplain
});
var withRuleMessage = (messages, ruleId, reason, intent) => {
  const next = { ...messages };
  const trimmed = reason.trim();
  const chosenIntent = BLOCK_INTENTS.find((candidate) => candidate === intent);
  if (trimmed)
    next[ruleId] = { reason: trimmed, ...chosenIntent ? { intent: chosenIntent } : {} };
  if (!trimmed)
    delete next[ruleId];
  return Object.keys(next).length > 0 ? next : undefined;
};
var messagesWithinLimit = (messages) => {
  const kept = Object.entries(messages ?? {}).filter(([, message]) => message.reason.length <= MAX_REASON_LENGTH);
  return kept.length > 0 ? Object.fromEntries(kept) : undefined;
};
var blockMessagePreview = (options) => {
  const reason = options.message?.reason ?? options.builtIn.reason;
  const text = formatBlockedMessage({
    reason,
    ruleId: options.ruleId,
    intent: options.message?.intent ?? options.builtIn.intent,
    command: options.command
  });
  const reasonStart = text.indexOf(\`Reason: \${reason}\`) + "Reason: ".length;
  const footerStart = text.lastIndexOf(\`

\`) + 2;
  return [
    { text: text.slice(0, reasonStart), custom: false },
    { text: reason, custom: options.message !== undefined },
    { text: text.slice(reasonStart + reason.length, footerStart), custom: false },
    { text: text.slice(footerStart), custom: options.message?.intent !== undefined }
  ];
};

// src/gui/frontend/shortcuts.ts
var textEntryTags = new Set(["INPUT", "TEXTAREA", "SELECT"]);
var isSearchShortcut = (event, target) => event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !textEntryTags.has(target.tagName) && !target.isContentEditable;

// src/gui/frontend/views/policy.ts
var secretCategoryNames = {
  Basename: t.secretCategoryBasename,
  Pattern: t.secretCategoryPattern,
  "Home path": t.secretCategoryHomePath,
  Variant: t.secretCategoryVariant,
  Extension: t.secretCategoryExtension,
  "Extension pattern": t.secretCategoryExtensionPattern,
  "Coding CLI credential": t.secretCategoryCredential,
  "Coding CLI config": t.secretCategoryConfig
};
var presets = safetyLevels(t);
var capabilities = capabilityNames(t);
var state;
var draftPolicy;
var preview = null;
var previewRequestId = 0;
var testerRequestId = 0;
var projectDraft = null;
var markedFields = new Set;
var busy2 = false;
var showChangedOnly = false;
var groupExpanded = new Map;
var openMessageEditors = new Set;
var builtInReasons = new Map;
var searchQuery = () => qs("policy-search").value.trim().toLowerCase();
var filtering = () => searchQuery() !== "" || showChangedOnly;
var currentFilters = () => ({
  query: qs("policy-search").value,
  changedOnly: showChangedOnly
});
var syncHash2 = () => {
  if (document.body.dataset.view === "policy")
    history.replaceState(null, "", \`#\${policyHash(currentFilters())}\`);
};
var setChangedOnly = (changedOnly) => {
  showChangedOnly = changedOnly;
  document.querySelectorAll("[data-policy-show]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-policy-show") === "changed" === changedOnly));
  });
};
var collectFormPolicy = () => ({
  version: 1,
  safety: {
    level: draftPolicy.safety.level,
    overrides: Object.fromEntries(Object.entries(draftPolicy.safety.overrides).filter(([, value]) => typeof value === "boolean"))
  },
  workflow: draftPolicy.workflow,
  destructive_command_protection: {
    enabled: draftPolicy.destructive_command_protection.enabled,
    overrides: draftPolicy.destructive_command_protection.overrides,
    messages: draftPolicy.destructive_command_protection.messages,
    allow_paths: draftPolicy.destructive_command_protection.allow_paths
  },
  secret_protection: {
    enabled: draftPolicy.secret_protection.enabled,
    overrides: draftPolicy.secret_protection.overrides,
    messages: draftPolicy.secret_protection.messages,
    deny_paths: draftPolicy.secret_protection.deny_paths,
    allow_paths: draftPolicy.secret_protection.allow_paths
  },
  audit: draftPolicy.audit
});
var withoutOverlongMessages = (collected) => ({
  ...collected,
  destructive_command_protection: {
    ...collected.destructive_command_protection,
    messages: messagesWithinLimit(collected.destructive_command_protection.messages)
  },
  secret_protection: {
    ...collected.secret_protection,
    messages: messagesWithinLimit(collected.secret_protection.messages)
  }
});
var effectivePreviewPolicy = (collected) => {
  const policy = withoutOverlongMessages(collected);
  const baseline = projectDraft?.baseline;
  if (!baseline)
    return policy;
  const union = (user, project) => [...new Set([...user, ...project])];
  return {
    ...policy,
    destructive_command_protection: {
      ...policy.destructive_command_protection,
      allow_paths: union(baseline.destructive_command_protection.allow_paths, policy.destructive_command_protection.allow_paths)
    },
    secret_protection: {
      ...policy.secret_protection,
      deny_paths: union(baseline.secret_protection.deny_paths, policy.secret_protection.deny_paths),
      allow_paths: union(baseline.secret_protection.allow_paths, policy.secret_protection.allow_paths)
    }
  };
};
var requestPolicyPreview = (policy) => requestJson("/api/policy/preview", { method: "POST", body: JSON.stringify(policy) });
var projectFieldChip = (field) => {
  if (!projectDraft)
    return "";
  if (!markedFields.has(field))
    return \`<span class="project-chip inherited">\${escapeHtml(t.inheritedChip)}</span>\`;
  return \`<button type="button" class="project-chip" data-unmark-field="\${escapeHtml(field)}" title="\${escapeHtml(t.projectChipTitle)}" aria-label="\${escapeHtml(t.projectChipLabel(field))}">\${escapeHtml(t.projectChip)}</button>\`;
};
var projectChipSlots = [
  ["destructive-enabled-chip", "destructive_command_protection.enabled"],
  ["secret-enabled-chip", "secret_protection.enabled"],
  ["allow-paths-chip", "destructive_command_protection.allow_paths"],
  ["deny-paths-chip", "secret_protection.deny_paths"],
  ["secret-allow-paths-chip", "secret_protection.allow_paths"],
  ["safety-level-chip", "safety.level"]
];
var syncProjectChips = () => {
  projectChipSlots.forEach(([id, field]) => {
    qs(id).innerHTML = projectFieldChip(field);
  });
};
var markProjectField = (field) => {
  if (!projectDraft || markedFields.has(field))
    return;
  markedFields.add(field);
  syncProjectChips();
};
var unmarkProjectField = (field) => {
  if (!projectDraft || !markedFields.has(field))
    return;
  markedFields.delete(field);
  draftPolicy = overlayProjectProposal(projectDraft.baseline, collectProjectProposal(markedFields, draftPolicy));
  renderPolicySections();
  refreshPolicyPreview();
};
var markProjectOverride = (section, ruleId) => {
  if (projectDraft)
    markedFields.add(\`\${section}.overrides.\${ruleId}\`);
};
var ruleLabels = () => Object.fromEntries([...state?.destructiveCommandRules ?? [], ...state?.secretPatterns ?? []].map((rule) => [
  rule.id,
  rule.label
]));
var setBanner = () => {
  const saved = state;
  const notices = [
    saved && !saved.policy.destructive_command_protection.enabled ? t.commandProtectionOffBanner : null,
    saved && !saved.policy.secret_protection.enabled ? t.secretProtectionOffBanner : null,
    saved?.configState && saved.configState.state !== "ready" ? t.fallbackConfigBanner(saved.configState.reason) : null
  ].filter((notice) => notice !== null);
  qs("protection-banner").innerHTML = notices.map((notice) => \`<p>\${escapeHtml(notice)}</p>\`).concat(notices.length > 0 && !location.hash.startsWith("#policy") ? [\`<a href="#policy">\${escapeHtml(t.openProtections)}</a>\`] : []).join("");
  qs("protection-banner").hidden = notices.length === 0;
};
var savedComparisonPolicy = () => projectDraft ? overlayProjectProposal(projectDraft.baseline, JSON.parse(projectDraft.snapshot)) : state?.policy;
var messageTooLong = () => !projectDraft && [draftPolicy.destructive_command_protection, draftPolicy.secret_protection].some((section) => Object.values(section.messages ?? {}).some((message) => message.reason.length > MAX_REASON_LENGTH));
var renderSavebar = () => {
  qs("policy-savebar").hidden = !shared.dirty;
  qs("save").textContent = projectDraft ? t.reviewAndApply : t.save;
  if (!shared.dirty || !state)
    return;
  const changes = policyChanges(savedComparisonPolicy(), draftPolicy, ruleLabels(), t);
  qs("savebar-title").textContent = changes.length === 0 ? t.unsavedChanges : t.unsavedChangeCount(changes.length);
  qs("savebar-summary").textContent = messageTooLong() ? t.blockMessageTooLong(MAX_REASON_LENGTH) : changes.slice(0, 3).join(t.changeSeparator) + (changes.length > 3 ? t.moreChanges(changes.length - 3) : "");
};
var syncRawFromForm = () => {
  if (state?.errors.length)
    return;
  qs("raw").value = \`\${JSON.stringify(projectDraft ? collectProjectProposal(markedFields, draftPolicy) : collectFormPolicy(), null, 2)}
\`;
  qs("raw-source").textContent = projectDraft ? t.rawProjectFields(projectDraft.path) : t.rawReadOnly;
};
var updateDirtyStatus = () => {
  if (!state || state.errors.length)
    return;
  const wasDirty = shared.dirty;
  if (projectDraft) {
    shared.dirty = JSON.stringify(collectProjectProposal(markedFields, draftPolicy)) !== projectDraft.snapshot;
  }
  if (!projectDraft) {
    const draftJson = JSON.stringify(collectFormPolicy());
    shared.dirty = draftJson !== JSON.stringify(state.policy);
    if (shared.dirty)
      sessionStorage.setItem("cc-safety-net-draft", draftJson);
    if (!shared.dirty)
      sessionStorage.removeItem("cc-safety-net-draft");
  }
  renderSavebar();
  updateActions();
  if (wasDirty !== shared.dirty)
    emit("dirty");
};
var afterEdit = (refreshPreview = true) => {
  syncRawFromForm();
  updateDirtyStatus();
  if (refreshPreview)
    refreshPolicyPreview();
};
var updateActions = () => {
  const hasErrors = (state?.errors.length ?? 0) > 0;
  qs("save").disabled = busy2 || !state || hasErrors || messageTooLong();
  qs("repair").disabled = busy2 || !hasErrors;
  qs("reset").disabled = busy2;
  qs("retention-days").disabled = busy2;
};
var runExclusive = async (pendingText, fn) => {
  if (busy2)
    return;
  busy2 = true;
  updateActions();
  notify(pendingText);
  await fn().finally(() => {
    busy2 = false;
    updateActions();
  });
};
var groupRules = (rules) => [...new Set(rules.map((rule) => rule.category))].map((category) => ({
  category,
  rules: rules.filter((rule) => rule.category === category)
}));
var matches = (query, fields) => fields.join(" ").toLowerCase().includes(query);
var secretRuleIsActive = (rule, overrides) => overrides[rule.id] ? overrides[rule.id] === "on" : !rule.defaultOff;
var destructiveChanged = (rule) => draftPolicy.destructive_command_protection.overrides[rule.id] !== undefined || ["rule_override", "capability_override", "environment"].includes(preview?.rules[rule.id]?.source ?? "");
var secretChanged = (rule) => draftPolicy.secret_protection.overrides[rule.id] !== undefined;
var messageTarget = (ruleId) => {
  const destructive = state?.destructiveCommandRules.find((rule) => rule.id === ruleId);
  if (destructive)
    return { section: "destructive_command_protection", rule: destructive };
  const secret = state?.secretPatterns.find((rule) => rule.id === ruleId);
  return secret ? { section: "secret_protection", rule: secret } : undefined;
};
var ruleMessage = (target) => projectDraft ? undefined : draftPolicy[target.section].messages?.[target.rule.id];
var hasRuleMessage = (ruleId) => {
  const target = messageTarget(ruleId);
  return target !== undefined && ruleMessage(target) !== undefined;
};
var customMessageCount = (rules) => {
  const messages = rules.filter((rule) => hasRuleMessage(rule.id)).length;
  return messages > 0 ? \` · \${t.customMessageCount(messages)}\` : "";
};
var messageEditorHtml = (target, ruleOff) => {
  const id = escapeHtml(target.rule.id);
  const labels = intentLabels(t);
  const builtInIntent = "intent" in target.rule ? target.rule.intent : state?.secretDenial.intent;
  const message = ruleMessage(target);
  return \`<div class="message-editor" data-message-editor>
    <div class="message-fields">
      <div class="field">
        <div class="message-field-top"><label class="field-label" for="message-reason-\${id}">\${escapeHtml(t.ruleMessageLabel)}</label><span class="message-counter" data-message-counter></span></div>
        <textarea id="message-reason-\${id}" data-message-reason spellcheck="true">\${escapeHtml(message?.reason ?? "")}</textarea>
        <p class="field-error" data-message-error hidden></p>
        <small class="message-builtin" data-message-builtin hidden><span data-message-builtin-text></span><button type="button" class="quiet small" data-message-use-builtin>\${escapeHtml(t.ruleMessageUseBuiltIn)}</button></small>
      </div>
      <div class="field">
        <label class="field-label" for="message-intent-\${id}">\${escapeHtml(t.ruleMessageIntentLabel)}</label>
        <select id="message-intent-\${id}" data-message-intent>
          <option value="">\${escapeHtml(t.ruleMessageIntentBuiltIn(builtInIntent ? labels[builtInIntent] : ""))}</option>
          \${BLOCK_INTENTS.map((intent) => \`<option value="\${intent}" \${message?.intent === intent ? "selected" : ""}>\${escapeHtml(labels[intent])}</option>\`).join("")}
        </select>
        <small>\${escapeHtml(t.ruleMessageIntentHelp)}</small>
      </div>
    </div>
    <div class="message-preview"><span class="field-label">\${escapeHtml(t.ruleMessagePreview)}</span><pre data-message-preview></pre></div>
    <div class="message-foot">
      <small>\${escapeHtml(ruleOff ? t.ruleMessageRuleOff : t.ruleMessageFootnote)}\${target.rule.id === "raw-text.dangerous-command" ? \` \${escapeHtml(t.ruleMessageAskNote(t.presetStrict))}\` : ""}</small>
      <div><button type="button" class="danger-quiet" data-message-remove>\${escapeHtml(t.ruleMessageRemove)}</button><button type="button" data-message-toggle="\${id}">\${escapeHtml(t.done)}</button></div>
    </div>
  </div>\`;
};
var messageRowParts = (ruleId, ruleOff) => {
  const target = messageTarget(ruleId);
  if (projectDraft || !target)
    return { open: false, note: "", told: "", button: "", editor: "" };
  const id = escapeHtml(ruleId);
  const message = ruleMessage(target);
  const open = openMessageEditors.has(ruleId);
  return {
    open,
    note: \`<span class="rule-note changed" data-message-note \${message ? "" : "hidden"}>\${escapeHtml(t.customMessageNote)}</span>\`,
    told: message && !open ? \`<button type="button" class="rule-told" data-message-toggle="\${id}"><b>\${escapeHtml(t.agentIsTold)}</b><span>\${escapeHtml(message.reason)}</span></button>\` : "",
    button: \`<button type="button" class="info-button message-button\${message ? " has-message" : ""}" data-message-toggle="\${id}" aria-expanded="\${open}" aria-label="\${escapeHtml(t.blockMessageFor(target.rule.label))}" title="\${escapeHtml(t.blockMessage)}">\${icons.message}</button>\`,
    editor: open ? messageEditorHtml(target, ruleOff) : ""
  };
};
var messagePart = (row, name) => row.querySelector(\`[data-message-\${name}]\`);
var syncMessageEditor = (row) => {
  const target = messageTarget(row.dataset.ruleRow ?? "");
  if (!target || !state)
    return;
  const message = ruleMessage(target);
  const builtInReason = target.section === "secret_protection" ? state.secretDenial.reason : builtInReasons.get(target.rule.id);
  messagePart(row, "note").hidden = !message;
  row.querySelector(".message-button")?.classList.toggle("has-message", message !== undefined);
  const textarea = messagePart(row, "reason");
  textarea.placeholder = builtInReason ?? "";
  const excess = textarea.value.trim().length - MAX_REASON_LENGTH;
  messagePart(row, "counter").textContent = \`\${textarea.value.trim().length} / \${MAX_REASON_LENGTH}\`;
  messagePart(row, "counter").classList.toggle("over", excess > 0);
  messagePart(row, "error").hidden = excess <= 0;
  messagePart(row, "error").textContent = t.shortenMessage(excess);
  messagePart(row, "builtin").hidden = builtInReason === undefined;
  messagePart(row, "builtin-text").textContent = t.ruleMessageBuiltIn(builtInReason ?? "");
  messagePart(row, "intent").disabled = !message;
  messagePart(row, "remove").hidden = !message;
  messagePart(row, "preview").innerHTML = blockMessagePreview({
    ruleId: target.rule.id,
    command: "example" in target.rule ? target.rule.example : undefined,
    builtIn: {
      reason: builtInReason ?? t.ruleMessageBuiltInVaries,
      intent: "intent" in target.rule ? target.rule.intent : state.secretDenial.intent
    },
    message
  }).map((part) => part.custom ? \`<mark>\${escapeHtml(part.text)}</mark>\` : escapeHtml(part.text)).join("");
};
var loadBuiltInReason = async (rule) => {
  if (builtInReasons.has(rule.id))
    return;
  const policy = effectivePreviewPolicy(collectFormPolicy());
  const result = await requestJson("/api/policy/explain", {
    method: "POST",
    body: JSON.stringify({
      command: rule.example,
      policy: {
        ...policy,
        destructive_command_protection: {
          ...policy.destructive_command_protection,
          enabled: true,
          overrides: rule.catastrophic ? {} : { [rule.id]: "on" },
          messages: undefined
        }
      }
    })
  });
  if (!result.ok || result.data.ruleId !== rule.id)
    return;
  builtInReasons.set(rule.id, result.data.reason);
  const row = document.querySelector(\`[data-rule-row="\${CSS.escape(rule.id)}"]\`);
  if (row?.querySelector("[data-message-editor]"))
    syncMessageEditor(row);
};
var categoryHtml = (options) => {
  const expanded = groupExpanded.get(options.key) ?? filtering();
  const contentId = \`group-\${options.key.toLowerCase().replace(/[^a-z0-9]+/g, "-")}\`;
  return \`<section class="rule-group">
    <div class="rule-group-head">
      <button type="button" class="group-toggle" data-group-toggle="\${escapeHtml(options.key)}" aria-expanded="\${expanded}" aria-controls="\${contentId}">
        <span class="chevron" aria-hidden="true"></span>
        <span class="group-title">\${escapeHtml(options.title)}</span>
        <span class="group-counts">\${options.counts}</span>
      </button>
      \${options.bulkSwitch}
    </div>
    <ul class="rule-list" id="\${contentId}" \${expanded ? "" : "hidden"}>\${options.rowsHtml}</ul>
  </section>\`;
};
var ruleRowHtml = (row) => {
  const message = messageRowParts(row.id, row.ruleOff);
  return \`<li class="rule-row\${row.disabled ? " row-disabled" : ""}\${message.open ? " message-open" : ""}" data-rule-row="\${escapeHtml(row.id)}">
    \${row.control}
    <div class="rule-body">
      <div class="rule-line">\${row.heading}\${row.note ? \`<span class="rule-note \${row.noteTone}">\${escapeHtml(row.note)}</span>\` : ""}\${message.note}\${row.actions}</div>
      \${row.description ? \`<p class="rule-description">\${escapeHtml(row.description)}</p>\` : ""}
      \${message.told}
    </div>
    \${message.button}\${row.info}
    \${message.editor}
  </li>\`;
};
var offCount = (off) => off > 0 ? \` · <span class="off-count">\${escapeHtml(t.offCount(off))}</span>\` : "";
var renderDestructiveCommands = () => {
  if (!state || !preview)
    return;
  const effectiveState = preview;
  const query = searchQuery();
  const disabled = !draftPolicy.destructive_command_protection.enabled;
  qs("destructive-panel").classList.toggle("is-off", disabled);
  const visible = state.destructiveCommandRules.filter((rule) => matches(query, [
    rule.category,
    rule.label,
    rule.id,
    rule.description,
    projectDraft ? undefined : draftPolicy.destructive_command_protection.messages?.[rule.id]?.reason
  ]) && (!showChangedOnly || destructiveChanged(rule) || hasRuleMessage(rule.id)));
  const rowHtml = (rule) => {
    const info = \`<button type="button" class="info-button" data-rule-example="\${escapeHtml(rule.id)}" aria-label="\${escapeHtml(t.aboutRule(rule.label))}" aria-haspopup="dialog" aria-controls="rule-example-popover">\${icons.info}</button>\`;
    const heading = \`<span class="rule-name">\${escapeHtml(rule.label)}</span><code class="rule-id">\${escapeHtml(rule.id)}</code>\${tierForRule(rule) === "normal" ? "" : \`<span class="tier-badge \${tierForRule(rule)}">\${escapeHtml(tierForRule(rule) === "strict" ? t.presetStrict : t.presetParanoid)}</span>\`}\`;
    if (rule.catastrophic)
      return ruleRowHtml({
        id: rule.id,
        control: \`<span class="lock" title="\${escapeHtml(t.alwaysOn)}">\${icons.lock}</span>\`,
        heading,
        note: null,
        noteTone: "",
        actions: "",
        description: rule.description,
        info,
        disabled: false,
        ruleOff: false
      });
    const effective = effectiveState.rules[rule.id];
    if (!effective)
      return "";
    const override = draftPolicy.destructive_command_protection.overrides[rule.id] !== undefined;
    return ruleRowHtml({
      id: rule.id,
      control: \`<input type="checkbox" class="switch" data-destructive-command-active="\${escapeHtml(rule.id)}" \${effective.enabled ? "checked" : ""} \${disabled ? "disabled" : ""} aria-label="\${escapeHtml(rule.label)}">\`,
      heading,
      note: ruleNote(rule, effective, effectiveState.capabilities, t),
      noteTone: effective.source === "rule_override" ? "changed" : effective.source === "capability_override" || effective.source === "environment" ? "" : tierForRule(rule),
      actions: \`\${override ? \`<button type="button" class="quiet small" data-use-inherited="\${escapeHtml(rule.id)}">\${escapeHtml(t.reset)}</button>\` : ""}\${projectFieldChip(\`destructive_command_protection.overrides.\${rule.id}\`)}\`,
      description: rule.description,
      info,
      disabled,
      ruleOff: disabled || !effective.enabled
    });
  };
  qs("destructive-command-rules").innerHTML = visible.length === 0 ? \`<p class="empty">\${escapeHtml(t.noCommandProtectionMatch)}</p>\` : commandRuleGroups(visible, t).map((group) => {
    const all = commandRuleGroups(state?.destructiveCommandRules ?? [], t).find((entry) => entry.key === group.key)?.rules ?? [];
    const off = all.filter((rule) => effectiveState.rules[rule.id]?.enabled === false).length;
    return categoryHtml({
      key: \`destructive:\${group.key}\`,
      title: group.title,
      counts: group.key === "always-on" ? escapeHtml(\`\${t.ruleCount(all.length)} · \${t.cannotTurnOff}\`) : \`\${escapeHtml(t.ruleCount(all.length))}\${offCount(off)}\`,
      bulkSwitch: "",
      rowsHtml: group.rules.map(rowHtml).join("")
    });
  }).join("");
};
var renderSecretPatterns = () => {
  if (!state)
    return;
  const loaded = state;
  const query = searchQuery();
  const overrides = draftPolicy.secret_protection.overrides;
  const disabled = !draftPolicy.secret_protection.enabled;
  qs("secret-panel").classList.toggle("is-off", disabled);
  const visible = loaded.secretPatterns.filter((rule) => matches(query, [
    rule.category,
    secretCategoryNames[rule.category],
    rule.label,
    rule.id,
    rule.description,
    ...rule.paths ?? [],
    projectDraft ? undefined : draftPolicy.secret_protection.messages?.[rule.id]?.reason
  ]) && (!showChangedOnly || secretChanged(rule) || hasRuleMessage(rule.id)));
  const rowHtml = (rule) => {
    const active = secretRuleIsActive(rule, overrides);
    const override = overrides[rule.id] !== undefined;
    return ruleRowHtml({
      id: rule.id,
      control: \`<input type="checkbox" class="switch" data-secret-active="\${escapeHtml(rule.id)}" \${active ? "checked" : ""} \${disabled ? "disabled" : ""} aria-label="\${escapeHtml(rule.label)}">\`,
      heading: \`<span class="rule-name">\${escapeHtml(rule.label)}</span>\`,
      note: override ? t.changedByYou : rule.defaultOff ? t.offByDefault : null,
      noteTone: override ? "changed" : "",
      actions: \`\${override ? \`<button type="button" class="quiet small" data-secret-reset="\${escapeHtml(rule.id)}">\${escapeHtml(t.reset)}</button>\` : ""}\${projectFieldChip(\`secret_protection.overrides.\${rule.id}\`)}\`,
      description: rule.description ?? (rule.paths ? t.pathCount(rule.paths.length) : ""),
      info: rule.paths ? \`<button type="button" class="info-button" data-secret-paths="\${escapeHtml(rule.id)}" aria-label="\${escapeHtml(t.protectedPathsFor(rule.label))}" aria-haspopup="dialog" aria-controls="rule-example-popover">\${icons.info}</button>\` : '<span class="info-spacer"></span>',
      disabled,
      ruleOff: disabled || !active
    });
  };
  qs("secret-patterns").innerHTML = visible.length === 0 ? \`<p class="empty">\${escapeHtml(t.noSecretProtectionMatch)}</p>\` : groupRules(visible).map((group) => {
    const all = loaded.secretPatterns.filter((rule) => rule.category === group.category);
    const on = all.filter((rule) => secretRuleIsActive(rule, overrides)).length;
    const title = secretCategoryNames[group.category] ?? group.category;
    return categoryHtml({
      key: \`secret:\${group.category}\`,
      title,
      counts: \`\${escapeHtml(t.ruleCount(all.length))}\${offCount(on === 0 ? 0 : all.length - on)}\`,
      bulkSwitch: \`<input type="checkbox" class="switch" data-secret-group-active="\${escapeHtml(group.category)}" \${on > 0 ? "checked" : ""} \${disabled ? "disabled" : ""} aria-label="\${escapeHtml(t.toggleGroup(title))}" title="\${escapeHtml(t.toggleAll)}">\`,
      rowsHtml: group.rules.map(rowHtml).join("")
    });
  }).join("");
};
var renderChangedCount = () => {
  if (!state)
    return;
  const changed = state.destructiveCommandRules.filter((rule) => !rule.catastrophic && destructiveChanged(rule) || hasRuleMessage(rule.id)).length + state.secretPatterns.filter((rule) => secretChanged(rule) || hasRuleMessage(rule.id)).length;
  qs("changed-count").textContent = changed > 0 ? String(changed) : "";
};
var renderRuleSummaries = () => {
  if (!state || !preview)
    return;
  const secretOff = state.secretPatterns.filter((rule) => !secretRuleIsActive(rule, draftPolicy.secret_protection.overrides)).length;
  qs("destructive-command-summary").textContent = draftPolicy.destructive_command_protection.enabled ? t.commandRuleSummary(preview.counts.enabled, preview.counts.disabled, state.destructiveCommandRules.filter((rule) => rule.catastrophic).length) + customMessageCount(state.destructiveCommandRules) : t.commandProtectionOffSummary;
  qs("secret-summary").textContent = draftPolicy.secret_protection.enabled ? t.secretRuleSummary(state.secretPatterns.length - secretOff, secretOff) + customMessageCount(state.secretPatterns) : t.secretProtectionOffSummary;
  renderChangedCount();
};
var renderRules = () => {
  const focused = document.activeElement;
  const typing = focused instanceof HTMLTextAreaElement && "messageReason" in focused.dataset ? {
    id: focused.id,
    value: focused.value,
    start: focused.selectionStart,
    end: focused.selectionEnd
  } : null;
  renderDestructiveCommands();
  renderSecretPatterns();
  renderRuleSummaries();
  const redrawn = typing && document.getElementById(typing.id);
  if (typing && redrawn instanceof HTMLTextAreaElement) {
    redrawn.value = typing.value;
    redrawn.focus();
    redrawn.setSelectionRange(typing.start, typing.end);
  }
  document.querySelectorAll("[data-message-editor]").forEach((editor) => {
    syncMessageEditor(editor.closest("[data-rule-row]"));
  });
};
var toggleMessageEditor = (ruleId, open) => {
  const target = messageTarget(ruleId);
  if (!target || projectDraft)
    return;
  if (open)
    openMessageEditors.add(ruleId);
  if (!open)
    openMessageEditors.delete(ruleId);
  renderRules();
  if (!open)
    return;
  document.getElementById(\`message-reason-\${ruleId}\`)?.focus();
  if ("example" in target.rule)
    loadBuiltInReason(target.rule);
};
var updateMessageFromEditor = (row) => {
  const target = messageTarget(row.dataset.ruleRow ?? "");
  if (!target)
    return;
  draftPolicy[target.section].messages = withRuleMessage(draftPolicy[target.section].messages, target.rule.id, messagePart(row, "reason").value, messagePart(row, "intent").value);
  syncMessageEditor(row);
  renderRuleSummaries();
  afterEdit(false);
};
var renderSafety = () => {
  const environmentSources = preview ? [
    ...new Set(Object.values(preview.capabilities).filter((capability) => capability.source === "environment").flatMap((capability) => capability.sources.filter((source) => source.startsWith("env "))))
  ] : [];
  qs("environment-overrides").hidden = environmentSources.length === 0;
  qs("environment-overrides").textContent = environmentSources.length ? t.environmentRaises(environmentSources.map((source) => source.slice(4)).join(", ")) : "";
  qs("safety-level").innerHTML = Object.entries(presets).map(([level, meta]) => \`<label class="preset-card preset-\${level}"><input type="radio" name="safety-level" value="\${level}" \${draftPolicy.safety.level === level ? "checked" : ""}><span class="preset-name">\${escapeHtml(meta[0])}</span><span class="preset-description">\${escapeHtml(meta[1])}</span></label>\`).join("");
  const inherited = SAFETY_LEVEL_CAPABILITIES[draftPolicy.safety.level];
  qs("safety-overrides").innerHTML = Object.entries(capabilities).map(([key, meta]) => {
    const value = draftPolicy.safety.overrides[key];
    return \`<div class="setting-row"><label class="setting-text" for="override-\${key}"><strong>\${escapeHtml(meta[0])}</strong><small>\${escapeHtml(meta[1])}</small></label>\${projectFieldChip(\`safety.overrides.\${key}\`)}<select id="override-\${key}" data-safety-override="\${key}">
      <option value="inherit" \${value === undefined ? "selected" : ""}>\${escapeHtml(t.fromPresetOption(inherited[key]))}</option>
      <option value="true" \${value === true ? "selected" : ""}>\${escapeHtml(t.alwaysOn)}</option>
      <option value="false" \${value === false ? "selected" : ""}>\${escapeHtml(t.alwaysOff)}</option>
    </select></div>\`;
  }).join("");
  qs("workflow").innerHTML = \`<div class="setting-row"><label class="setting-text" for="workflow-worktree"><strong>\${escapeHtml(t.worktreeDiscard)}</strong><small>\${escapeHtml(t.worktreeDiscardHelp)}</small></label>\${projectFieldChip("workflow.worktree_mode")}<input type="checkbox" class="switch" id="workflow-worktree" data-workflow-worktree \${draftPolicy.workflow.worktree_mode ? "checked" : ""}></div>\`;
  const customized = (preview?.counts.effectiveCustomizations ?? 0) > 0 || Object.entries(draftPolicy.safety.overrides).some(([key, value]) => value !== SAFETY_LEVEL_CAPABILITIES[draftPolicy.safety.level][key]);
  qs("safety-preset-status").textContent = customized ? t.presetCustomized(levelName(draftPolicy.safety.level, t)) : "";
};
var showRulePopover = (button, options) => {
  const popover = qs("rule-example-popover");
  qs("rule-example-label").textContent = options.label;
  qs("rule-example-title").textContent = options.title;
  qs("rule-example-description").textContent = options.description;
  qs("rule-example-description").hidden = options.description === "";
  qs("rule-example-command").textContent = options.body;
  if (!popover.matches(":popover-open"))
    popover.showPopover();
  const buttonRect = button.getBoundingClientRect();
  const popoverRect = popover.getBoundingClientRect();
  const below = buttonRect.bottom + 8;
  popover.style.top = \`\${below + popoverRect.height <= window.innerHeight - 12 ? below : Math.max(12, buttonRect.top - 8 - popoverRect.height)}px\`;
  popover.style.left = \`\${Math.min(window.innerWidth - popoverRect.width - 12, Math.max(12, buttonRect.right - popoverRect.width))}px\`;
};
var validatePathAdditions = async (patch) => {
  const candidate = collectFormPolicy();
  patch(candidate);
  const result = await requestPolicyPreview(withoutOverlongMessages(candidate));
  return result.ok && result.data?.preview ? null : errorText(result);
};
var createPathList = (prefix, config) => {
  const setHint = (text) => {
    qs(\`\${prefix}-hint\`).textContent = text;
    qs(\`\${prefix}-hint\`).hidden = !text;
  };
  const render = () => {
    const paths = config.getPaths();
    const disabled = config.isDisabled();
    qs(\`\${prefix}-count\`).textContent = paths.length > 0 ? String(paths.length) : "";
    qs(\`\${prefix}-input\`).disabled = disabled;
    qs(\`\${prefix}-add-button\`).disabled = disabled;
    qs(\`\${prefix}-list\`).innerHTML = paths.map((path, index) => \`<li class="path-item\${disabled ? " row-disabled" : ""}">
          <code>\${escapeHtml(path)}</code>
          <button type="button" class="quiet icon-only" data-path-list="\${prefix}" data-path-remove="\${index}" \${disabled ? "disabled" : ""} aria-label="\${escapeHtml(t.removePath(path))}">\${icons.remove}</button>
        </li>\`).join("");
  };
  const claimForProject = () => {
    if (!projectDraft || markedFields.has(config.field))
      return;
    markedFields.add(config.field);
    config.setPaths([]);
    syncProjectChips();
  };
  let adding = false;
  const add = async (value) => {
    if (adding)
      return;
    const entries = [
      ...new Set(value.split(\`
\`).map((line) => line.trim()).filter(Boolean))
    ];
    if (entries.length === 0)
      return;
    const scope = projectDraft;
    const claimed = projectDraft !== null && !markedFields.has(config.field);
    const previousPaths = config.getPaths();
    claimForProject();
    const submitted = qs(\`\${prefix}-input\`).value;
    const additions = entries.filter((entry) => !config.getPaths().includes(entry));
    if (additions.length) {
      adding = true;
      const error = await validatePathAdditions((candidate) => config.patch(candidate, [...config.getPaths(), ...additions])).finally(() => {
        adding = false;
      });
      if (projectDraft !== scope)
        return;
      if (error) {
        setHint(t.notAdded(additions.join(", "), error));
        if (claimed) {
          markedFields.delete(config.field);
          config.setPaths(previousPaths);
          syncProjectChips();
        }
        return;
      }
    }
    const current = config.getPaths();
    const duplicates = entries.filter((entry) => current.includes(entry));
    config.setPaths([...current, ...additions.filter((entry) => !current.includes(entry))]);
    if (qs(\`\${prefix}-input\`).value === submitted)
      qs(\`\${prefix}-input\`).value = "";
    setHint(duplicates.length ? t.alreadyListed(duplicates.join(", ")) : "");
    render();
    afterEdit(false);
    qs(\`\${prefix}-input\`).focus();
  };
  const remove = (index) => {
    claimForProject();
    config.setPaths(config.getPaths().filter((_, position) => position !== index));
    setHint("");
    render();
    afterEdit(false);
  };
  return { render, add, remove };
};
var pathLists = {
  "allow-paths": createPathList("allow-paths", {
    field: "destructive_command_protection.allow_paths",
    getPaths: () => draftPolicy.destructive_command_protection.allow_paths,
    setPaths: (paths) => {
      draftPolicy.destructive_command_protection.allow_paths = paths;
    },
    isDisabled: () => !draftPolicy.destructive_command_protection.enabled,
    patch: (candidate, paths) => {
      candidate.destructive_command_protection = {
        ...candidate.destructive_command_protection,
        allow_paths: paths
      };
    }
  }),
  "deny-paths": createPathList("deny-paths", {
    field: "secret_protection.deny_paths",
    getPaths: () => draftPolicy.secret_protection.deny_paths,
    setPaths: (paths) => {
      draftPolicy.secret_protection.deny_paths = paths;
    },
    isDisabled: () => !draftPolicy.secret_protection.enabled,
    patch: (candidate, paths) => {
      candidate.secret_protection = { ...candidate.secret_protection, deny_paths: paths };
    }
  }),
  "secret-allow-paths": createPathList("secret-allow-paths", {
    field: "secret_protection.allow_paths",
    getPaths: () => draftPolicy.secret_protection.allow_paths,
    setPaths: (paths) => {
      draftPolicy.secret_protection.allow_paths = paths;
    },
    isDisabled: () => !draftPolicy.secret_protection.enabled,
    patch: (candidate, paths) => {
      candidate.secret_protection = { ...candidate.secret_protection, allow_paths: paths };
    }
  })
};
var pathListFor = (name) => name === "deny-paths" || name === "allow-paths" || name === "secret-allow-paths" ? pathLists[name] : null;
var renderPathLists = () => {
  Object.values(pathLists).forEach((list) => {
    list.render();
  });
};
var syncMasterSwitches = () => {
  qs("destructive-enabled").checked = draftPolicy.destructive_command_protection.enabled;
  qs("secret-enabled").checked = draftPolicy.secret_protection.enabled;
};
function renderPolicySections() {
  syncMasterSwitches();
  renderSafety();
  renderRules();
  renderPathLists();
  syncProjectChips();
  syncRawFromForm();
  updateDirtyStatus();
}
var refreshPolicyPreview = async () => {
  const requestId = ++previewRequestId;
  const result = await requestPolicyPreview(effectivePreviewPolicy(collectFormPolicy()));
  if (requestId !== previewRequestId)
    return;
  if (!result.ok || !result.data?.preview) {
    notify(t.previewFailed, "error", errorText(result));
    return;
  }
  preview = result.data.preview;
  renderSafety();
  renderRules();
  runCommandTest();
};
var runCommandTest = async () => {
  const command = qs("tester-input").value.trim();
  if (!command) {
    qs("tester-result").hidden = true;
    return;
  }
  const requestId = ++testerRequestId;
  const result = await requestJson("/api/policy/explain", {
    method: "POST",
    body: JSON.stringify({ command, policy: effectivePreviewPolicy(collectFormPolicy()) })
  });
  if (requestId !== testerRequestId)
    return;
  const el = qs("tester-result");
  el.hidden = false;
  if (!result.ok) {
    el.className = "notice error";
    el.textContent = t.couldNotTest(errorText(result));
    return;
  }
  if (result.data.result === "allowed") {
    el.className = "notice ok";
    el.innerHTML = \`\${t.testerAllowed} <a href="#rules?compose=\${encodeURIComponent(command)}">\${escapeHtml(t.createRuleToBlock)}</a>\`;
    return;
  }
  const ruleId = result.data.customRule?.id ?? result.data.ruleId;
  const ruleHtml = !ruleId ? "" : result.data.customRule ? \`<a class="rule-id" href="#rules?focus=\${encodeURIComponent(ruleId)}">\${escapeHtml(ruleId)}</a>\` : \`<a class="rule-id" href="#policy?q=\${encodeURIComponent(ruleId)}">\${escapeHtml(ruleId)}</a>\`;
  el.className = "notice error";
  el.innerHTML = \`\${t.testerBlocked(ruleHtml)} \${escapeHtml(result.data.reason || "")}\${ruleId && !result.data.customRule && !projectDraft && messageTarget(ruleId) ? \` <a href="#policy?q=\${encodeURIComponent(ruleId)}&message=1">\${escapeHtml(t.editBlockMessage)}</a>\` : ""}\${result.data.segment && result.data.segment !== command ? \`<div class="tester-segment">\${escapeHtml(t.blockedPart)} <code>\${escapeHtml(result.data.segment)}</code></div>\` : ""}\`;
};
var render2 = () => {
  if (!state)
    return;
  const loaded = state;
  draftPolicy = clonePolicy(loaded.policy);
  preview = loaded.preview;
  shared.dirty = false;
  qs("policy-savebar").hidden = true;
  showPath("policy-path", loaded.path, loaded.exists ? "" : t.notCreatedYet);
  const projectPolicy = loaded.projectPolicy;
  qs("project-policy-row").hidden = !projectPolicy;
  showPath("project-policy-path", projectPolicy?.path ?? "");
  qs("project-policy-notice").hidden = !projectPolicy || projectPolicy.weakenings.length === 0;
  qs("project-policy-notice").textContent = projectPolicy ? [t.projectPolicyChanges, ...projectPolicy.weakenings].join(\`
\`) : "";
  qs("app-version").textContent = loaded.version;
  qs("raw").value = loaded.errors.length ? loaded.raw : \`\${JSON.stringify(draftPolicy, null, 2)}
\`;
  qs("recovery").hidden = loaded.errors.length === 0;
  qs("policy-errors").textContent = loaded.errors.join(\`
\`);
  syncMasterSwitches();
  renderSafety();
  renderRules();
  renderPathLists();
  syncProjectChips();
  syncRawFromForm();
  if (loaded.errors.length)
    qs("raw-source").textContent = t.rawOnDisk;
  updateActions();
  setBanner();
  emit("dirty");
  emit("policy");
  if (loaded.errors.length && !location.hash.startsWith("#policy"))
    location.hash = "policy";
};
var restoreDraft = () => {
  if (!state || state.errors.length)
    return;
  const stored = sessionStorage.getItem("cc-safety-net-draft");
  if (!stored)
    return;
  const parsed = (() => {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  })();
  const isRecordField = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  const isOptionalPathList = (value) => value === undefined || Array.isArray(value) && value.every((item) => typeof item === "string");
  const isPolicyShape = isRecordField(parsed) && isRecordField(parsed.safety) && typeof parsed.safety.level === "string" && Object.hasOwn(presets, parsed.safety.level) && isRecordField(parsed.safety.overrides) && isRecordField(parsed.workflow) && isRecordField(parsed.destructive_command_protection) && isRecordField(parsed.destructive_command_protection.overrides) && isOptionalPathList(parsed.destructive_command_protection.allow_paths) && isRecordField(parsed.secret_protection) && isRecordField(parsed.secret_protection.overrides) && isOptionalPathList(parsed.secret_protection.deny_paths) && isOptionalPathList(parsed.secret_protection.allow_paths) && isRecordField(parsed.audit);
  if (!isPolicyShape || stored === JSON.stringify(state.policy)) {
    sessionStorage.removeItem("cc-safety-net-draft");
    return;
  }
  const draft = parsed;
  draft.destructive_command_protection.allow_paths ??= [];
  draft.secret_protection.deny_paths ??= [];
  draft.secret_protection.allow_paths ??= [];
  draftPolicy = draft;
  renderPolicySections();
  refreshPolicyPreview();
  notify(t.restoredDraft, "ok");
};
var loadPolicy = async () => {
  const result = await requestJson("/api/policy");
  if (!result.ok || !result.data) {
    notify(t.couldNotLoadPolicy, "error", errorText(result));
    return false;
  }
  state = result.data;
  shared.policy = state;
  render2();
  restoreDraft();
  if (state.errors.length)
    notify(t.statusRepair, "error");
  return true;
};
var writePolicy = async (path, body, failureTitle) => {
  const result = await requestJson(path, { method: "POST", body });
  if (isWriteSuccess(result))
    return result;
  notify(failureTitle, "error", errorText(result));
  return null;
};
var reloadAfterWrite = async () => {
  sessionStorage.removeItem("cc-safety-net-draft");
  return loadPolicy();
};
var renderProjectDraftBar = () => {
  shared.drafting = projectDraft !== null;
  qs("scope-user").setAttribute("aria-pressed", String(projectDraft === null));
  qs("project-draft-enter").setAttribute("aria-pressed", String(projectDraft !== null));
  qs("project-draft-bar").hidden = projectDraft === null;
  qs("save").textContent = projectDraft ? t.reviewAndApply : t.save;
  if (!projectDraft)
    return;
  qs("project-draft-path").textContent = projectDraft.path;
  qs("project-draft-change").hidden = !projectDraft.canPickDirectory;
};
var setProjectDraftDiagnostics = (messages) => {
  qs("project-draft-diagnostics").textContent = messages.join(\`
\`);
  qs("project-draft-diagnostics").hidden = messages.length === 0;
};
var exitProjectDraft = () => {
  projectDraft = null;
  markedFields = new Set;
  setProjectDraftDiagnostics([]);
  if (state)
    draftPolicy = clonePolicy(state.policy);
  renderProjectDraftBar();
  renderPolicySections();
};
var ingestProjectState = async (okStatus) => {
  const result = await requestJson("/api/policy/project");
  if (!result.ok || !result.data) {
    notify(t.projectPolicyUnavailable, "error", errorText(result));
    return false;
  }
  const seeded = seedProjectDraft(result.data);
  if (!seeded) {
    exitProjectDraft();
    await loadPolicy();
    notify(t.repairFirst, "error", [
      t.repairBeforeProject,
      ...Array.isArray(result.data.userPolicyDiagnostics) ? result.data.userPolicyDiagnostics : []
    ].join(\`
\`));
    return false;
  }
  projectDraft = {
    path: result.data.path,
    revision: result.data.revision,
    canPickDirectory: result.data.canPickDirectory === true,
    baseline: seeded.baseline,
    snapshot: seeded.snapshot
  };
  markedFields = seeded.marked;
  draftPolicy = seeded.policy;
  setProjectDraftDiagnostics(Array.isArray(result.data.projectionDiagnostics) ? result.data.projectionDiagnostics : []);
  renderProjectDraftBar();
  renderPolicySections();
  refreshPolicyPreview();
  notify(okStatus, "ok");
  return true;
};
var enterProjectDraft = async () => {
  if (projectDraft)
    return;
  if (!state) {
    notify(t.policyNotLoaded, "error", t.reloadPage);
    return;
  }
  if (state.errors.length) {
    notify(t.repairFirst, "error");
    return;
  }
  if (shared.dirty) {
    if (!await confirmDialog({
      title: t.discardUnsavedTitle,
      body: t.discardBeforeProject,
      confirmLabel: t.discardChanges,
      confirmClass: ""
    }))
      return;
    sessionStorage.removeItem("cc-safety-net-draft");
    if (!await loadPolicy())
      return;
  }
  await ingestProjectState(t.editingProjectPolicy);
};
var confirmDiscardProjectDraft = async (body) => !shared.dirty || await confirmDialog({
  title: t.discardDraftTitle,
  body,
  confirmLabel: t.discardDraft,
  confirmClass: ""
});
var changeProjectDirectory = async () => {
  if (!await confirmDiscardProjectDraft(t.switchFolderDiscards))
    return;
  const result = await requestJson("/api/policy/project/choose-directory", { method: "POST" });
  if (!result.ok) {
    notify(t.folderPickerFailed, "error", errorText(result));
    return;
  }
  if (result.data.error) {
    notify(result.data.error, "error");
    return;
  }
  if (result.data.cancelled)
    return;
  await ingestProjectState(t.editingProjectPolicy);
};
var leaveProjectDraft = async () => {
  if (!projectDraft)
    return;
  if (!await confirmDiscardProjectDraft(t.projectChangesUnwritten))
    return;
  exitProjectDraft();
  if (await loadPolicy())
    notify(t.backToOwnPolicy, "ok");
};
var discardProjectDraft = async (draft) => {
  if (!await confirmDialog({
    title: t.discardDraftChangesTitle,
    body: t.discardDraftChangesBody,
    confirmLabel: t.discardChanges,
    confirmClass: ""
  }))
    return;
  const snapshot = JSON.parse(draft.snapshot);
  markedFields = new Set(projectMarkedFields(snapshot));
  draftPolicy = overlayProjectProposal(draft.baseline, snapshot);
  renderPolicySections();
  refreshPolicyPreview();
  notify(t.changesDiscarded, "ok");
};
var handleStaleProjectDraft = async () => {
  if (!await ingestProjectState(t.projectDraftReloaded))
    return;
  notify(t.projectFolderChanged, "error", t.projectFolderChangedBody);
};
var projectDiffHtml = (data) => {
  const rows = Array.isArray(data.rows) ? data.rows : [];
  const warnings = [
    ...data.existingFileDiagnostics?.length ? [t.invalidProjectFile] : [],
    ...data.weakenings ?? []
  ];
  return (rows.length === 0 ? \`<p class="empty">\${escapeHtml(t.noEffectiveChange)}</p>\` : \`<table class="diff-table"><thead><tr><th>\${escapeHtml(t.diffSetting)}</th><th>\${escapeHtml(t.diffNow)}</th><th>\${escapeHtml(t.diffAfter)}</th></tr></thead><tbody>\${rows.map((row) => \`<tr><td><code>\${escapeHtml(row.field)}</code></td><td class="diff-before">\${escapeHtml(row.before ?? t.unset)}</td><td class="diff-after">\${escapeHtml(row.after ?? t.unset)}</td></tr>\`).join("")}</tbody></table>\`) + warnings.map((text) => \`<p class="notice warn">\${escapeHtml(text)}</p>\`).join("");
};
var reviewProjectDraft = async (draft) => {
  const proposal = collectProjectProposal(markedFields, draftPolicy);
  const serialized = JSON.stringify(proposal);
  const body = JSON.stringify({ revision: draft.revision, proposal });
  const diff = await requestJson("/api/policy/project/diff", { method: "POST", body });
  if (projectDraft !== draft)
    return;
  if (diff.status === 409) {
    await handleStaleProjectDraft();
    return;
  }
  if (!diff.ok) {
    notify(t.reviewFailed, "error", errorText(diff));
    return;
  }
  if (JSON.stringify(collectProjectProposal(markedFields, draftPolicy)) !== serialized) {
    notify(t.reviewAgain, "error", t.draftChangedDuringReview);
    return;
  }
  if (!await confirmDialog({
    title: t.applyProjectTitle,
    body: t.applyProjectBody,
    detail: draft.path,
    rowsHtml: projectDiffHtml(diff.data),
    confirmLabel: t.applyProject,
    confirmClass: "primary"
  }))
    return;
  await runExclusive(t.applyingStatus, async () => {
    const applied = await requestJson("/api/policy/project/apply", { method: "POST", body });
    if (applied.status === 409) {
      await handleStaleProjectDraft();
      return;
    }
    if (!isWriteSuccess(applied)) {
      notify(t.applyFailed, "error", errorText(applied));
      return;
    }
    exitProjectDraft();
    if (await loadPolicy())
      notify(t.projectApplied, "ok", applied.data.path);
  });
};
var save = () => {
  if (!state) {
    notify(t.policyNotLoaded, "error", t.reloadPage);
    return;
  }
  if (state.errors.length) {
    notify(t.repairBeforeSaving, "error");
    return;
  }
  if (projectDraft) {
    reviewProjectDraft(projectDraft);
    return;
  }
  if (!shared.dirty)
    return;
  const policy = collectFormPolicy();
  runExclusive(t.savingStatus, async () => {
    const result = await writePolicy("/api/policy", JSON.stringify(policy), t.saveFailed);
    if (result && await reloadAfterWrite())
      notify(t.policySaved, "ok", result.data.path);
  });
};
var discard = async () => {
  if (projectDraft) {
    await discardProjectDraft(projectDraft);
    return;
  }
  if (!await confirmDialog({
    title: t.discardUnsavedTitle,
    body: t.discardUnsavedBody,
    confirmLabel: t.discardChanges,
    confirmClass: ""
  }))
    return;
  await runExclusive(t.discardingStatus, async () => {
    sessionStorage.removeItem("cc-safety-net-draft");
    if (await loadPolicy())
      notify(t.changesDiscarded, "ok");
  });
};
var repair = async () => {
  if (!state?.errors.length)
    return;
  if (!await confirmDialog({
    title: t.repairTitle,
    body: t.repairBody,
    detail: state.path,
    confirmLabel: t.repair,
    confirmClass: "primary"
  }))
    return;
  await runExclusive(t.repairingStatus, async () => {
    const result = await writePolicy("/api/repair", "{}", t.repairFailed);
    if (result && await reloadAfterWrite())
      notify(t.policyRepaired, "ok", result.data.path);
  });
};
var resetOverrides = async (section) => {
  if (Object.keys(draftPolicy[section].overrides).length === 0) {
    notify(t.nothingToReset, "ok");
    return;
  }
  if (!await confirmDialog({
    title: t.resetRulesTitle,
    body: t.resetRulesBody(section === "secret_protection"),
    confirmLabel: t.resetRules
  }))
    return;
  markedFields = new Set([...markedFields].filter((field) => !field.startsWith(\`\${section}.overrides.\`)));
  if (projectDraft) {
    draftPolicy = overlayProjectProposal(projectDraft.baseline, collectProjectProposal(markedFields, draftPolicy));
    renderPolicySections();
    refreshPolicyPreview();
    return;
  }
  draftPolicy[section].overrides = {};
  renderRules();
  afterEdit();
};
var setDestructiveOverride = (ruleId, active) => {
  if (!projectDraft && active === preview?.rules[ruleId]?.inheritedEnabled) {
    delete draftPolicy.destructive_command_protection.overrides[ruleId];
    return;
  }
  draftPolicy.destructive_command_protection.overrides[ruleId] = active ? "on" : "off";
  markProjectOverride("destructive_command_protection", ruleId);
};
var setSecretOverride = (rule, active) => {
  if (!projectDraft && active === !rule.defaultOff) {
    delete draftPolicy.secret_protection.overrides[rule.id];
    return;
  }
  draftPolicy.secret_protection.overrides[rule.id] = active ? "on" : "off";
  markProjectOverride("secret_protection", rule.id);
};
var toggleProtection = async (input) => {
  const secret = input.id === "secret-enabled";
  if (!input.checked && !await confirmDialog({
    title: secret ? t.turnOffSecretTitle : t.turnOffCommandTitle,
    body: secret ? t.turnOffSecretBody : t.turnOffCommandBody,
    detail: secret ? undefined : t.catastrophicStillApply,
    confirmLabel: t.turnOff
  })) {
    input.checked = true;
    return;
  }
  if (secret)
    draftPolicy.secret_protection.enabled = input.checked;
  if (!secret)
    draftPolicy.destructive_command_protection.enabled = input.checked;
  markProjectField(secret ? "secret_protection.enabled" : "destructive_command_protection.enabled");
  renderRules();
  renderPathLists();
  afterEdit(!secret);
};
var handleChange = (control) => {
  if ("messageIntent" in control.dataset) {
    updateMessageFromEditor(control.closest("[data-rule-row]"));
    return;
  }
  if (control.name === "safety-level") {
    draftPolicy.safety.level = control.value;
    markProjectField("safety.level");
    renderSafety();
    afterEdit();
    return;
  }
  if (control.dataset.safetyOverride) {
    const capability = control.dataset.safetyOverride;
    if (control.value === "inherit" && !projectDraft)
      delete draftPolicy.safety.overrides[capability];
    if (control.value !== "inherit")
      draftPolicy.safety.overrides[capability] = control.value === "true";
    if (control.value === "inherit")
      unmarkProjectField(\`safety.overrides.\${capability}\`);
    if (control.value !== "inherit")
      markProjectField(\`safety.overrides.\${capability}\`);
    afterEdit();
    return;
  }
  if (!(control instanceof HTMLInputElement))
    return;
  if ("workflowWorktree" in control.dataset) {
    draftPolicy.workflow.worktree_mode = control.checked;
    markProjectField("workflow.worktree_mode");
    afterEdit(false);
    return;
  }
  if (control.id === "destructive-enabled" || control.id === "secret-enabled") {
    toggleProtection(control);
    return;
  }
  const destructiveId = control.dataset.destructiveCommandActive;
  if (destructiveId) {
    setDestructiveOverride(destructiveId, control.checked);
    afterEdit();
    return;
  }
  const secretGroup = control.dataset.secretGroupActive;
  if (secretGroup) {
    state?.secretPatterns.filter((rule) => rule.category === secretGroup).forEach((rule) => {
      setSecretOverride(rule, control.checked);
    });
    renderRules();
    afterEdit(false);
    return;
  }
  const secretRule = state?.secretPatterns.find((rule) => rule.id === control.dataset.secretActive);
  if (secretRule) {
    setSecretOverride(secretRule, control.checked);
    renderRules();
    afterEdit(false);
  }
};
var handleClick = (target) => {
  const unmark = target.closest("[data-unmark-field]");
  if (unmark) {
    unmarkProjectField(unmark.dataset.unmarkField ?? "");
    return;
  }
  const groupToggle = target.closest("[data-group-toggle]");
  if (groupToggle) {
    groupExpanded.set(groupToggle.dataset.groupToggle ?? "", groupToggle.getAttribute("aria-expanded") !== "true");
    renderRules();
    return;
  }
  const show = target.closest("[data-policy-show]");
  if (show) {
    setChangedOnly(show.dataset.policyShow === "changed");
    groupExpanded.clear();
    renderRules();
    syncHash2();
    return;
  }
  const messageToggle = target.closest("[data-message-toggle]");
  if (messageToggle) {
    const ruleId = messageToggle.dataset.messageToggle ?? "";
    toggleMessageEditor(ruleId, !openMessageEditors.has(ruleId));
    return;
  }
  const messageAction = target.closest("[data-message-use-builtin], [data-message-remove]");
  if (messageAction) {
    const row = messageAction.closest("[data-rule-row]");
    const textarea = messagePart(row, "reason");
    textarea.value = "messageRemove" in messageAction.dataset ? "" : textarea.placeholder;
    if ("messageRemove" in messageAction.dataset)
      messagePart(row, "intent").value = "";
    updateMessageFromEditor(row);
    textarea.focus();
    return;
  }
  const example = state?.destructiveCommandRules.find((rule) => rule.id === target.closest("[data-rule-example]")?.dataset.ruleExample);
  if (example) {
    showRulePopover(target.closest("[data-rule-example]"), {
      label: example.catastrophic ? t.alwaysOn : example.category,
      title: example.label,
      description: example.description,
      body: example.example
    });
    return;
  }
  const secretPaths = state?.secretPatterns.find((rule) => rule.id === target.closest("[data-secret-paths]")?.dataset.secretPaths);
  if (secretPaths?.paths) {
    showRulePopover(target.closest("[data-secret-paths]"), {
      label: t.protectedPaths,
      title: secretPaths.label,
      description: "",
      body: secretPaths.paths.join(\`
\`)
    });
    return;
  }
  const inherited = target.closest("[data-use-inherited]");
  if (inherited) {
    const ruleId = inherited.dataset.useInherited ?? "";
    if (projectDraft) {
      unmarkProjectField(\`destructive_command_protection.overrides.\${ruleId}\`);
      return;
    }
    delete draftPolicy.destructive_command_protection.overrides[ruleId];
    afterEdit();
    return;
  }
  const secretReset = target.closest("[data-secret-reset]");
  if (secretReset) {
    const ruleId = secretReset.dataset.secretReset ?? "";
    if (projectDraft) {
      unmarkProjectField(\`secret_protection.overrides.\${ruleId}\`);
      return;
    }
    delete draftPolicy.secret_protection.overrides[ruleId];
    renderRules();
    afterEdit(false);
    return;
  }
  const addButton = target.closest("[data-path-add]");
  if (addButton) {
    pathListFor(addButton.dataset.pathAdd)?.add(qs(\`\${addButton.dataset.pathAdd}-input\`).value);
    return;
  }
  const removeButton = target.closest("[data-path-remove]");
  if (removeButton)
    pathListFor(removeButton.dataset.pathList)?.remove(Number(removeButton.dataset.pathRemove));
};
var showPolicy = (params) => {
  const next = policyFiltersFromParams(params);
  if (policyHash(next) !== policyHash(currentFilters())) {
    qs("policy-search").value = next.query;
    setChangedOnly(next.changedOnly);
    groupExpanded.clear();
    renderRules();
  }
  if (!next.query)
    return;
  if (params.has("message"))
    toggleMessageEditor(next.query, true);
  document.querySelector(\`[data-rule-row="\${CSS.escape(next.query)}"]\`)?.scrollIntoView({ block: "center" });
};
var setRawCopyLabel = () => {
  qs("raw-copy").innerHTML = \`\${icons.copy}<span>\${escapeHtml(t.copy)}</span>\`;
};
var initPolicy = () => {
  setRawCopyLabel();
  const view = qs("policy-search").closest("[data-view]");
  view.addEventListener("change", (event) => {
    const control = event.target;
    if (control instanceof HTMLInputElement || control instanceof HTMLSelectElement)
      handleChange(control);
  });
  view.addEventListener("click", (event) => {
    if (event.target instanceof Element)
      handleClick(event.target);
  });
  view.addEventListener("input", (event) => {
    if (event.target instanceof HTMLTextAreaElement && "messageReason" in event.target.dataset)
      updateMessageFromEditor(event.target.closest("[data-rule-row]"));
  });
  document.addEventListener("keydown", (event) => {
    if (view.hidden || document.querySelector("dialog[open]"))
      return;
    if (!(event.target instanceof HTMLElement) || !isSearchShortcut(event, event.target))
      return;
    event.preventDefault();
    qs("policy-search").focus();
  });
  qs("policy-search").addEventListener("input", () => {
    groupExpanded.clear();
    renderRules();
    syncHash2();
  });
  view.addEventListener("keydown", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || event.key !== "Enter")
      return;
    const list = pathListFor(input.dataset.pathInput);
    if (!list)
      return;
    event.preventDefault();
    list.add(input.value);
  });
  view.addEventListener("paste", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement))
      return;
    const list = pathListFor(input.dataset.pathInput);
    const text = event.clipboardData?.getData("text") ?? "";
    if (!list || !text.includes(\`
\`))
      return;
    event.preventDefault();
    list.add(\`\${input.value}
\${text}\`);
  });
  const testerDialog = qs("tester-dialog");
  qs("tester-open").addEventListener("click", () => {
    testerDialog.showModal();
    qs("tester-input").select();
    runCommandTest();
  });
  qs("tester-form").addEventListener("submit", (event) => {
    event.preventDefault();
    runCommandTest();
  });
  qs("tester-close").addEventListener("click", () => testerDialog.close());
  qs("tester-result").addEventListener("click", (event) => {
    if (event.target.closest("a"))
      testerDialog.close();
  });
  qs("scope-user").addEventListener("click", () => {
    leaveProjectDraft();
  });
  qs("project-draft-enter").addEventListener("click", () => {
    enterProjectDraft();
  });
  qs("project-draft-change").addEventListener("click", () => {
    changeProjectDirectory();
  });
  qs("reset-rule-customizations").addEventListener("click", () => {
    resetOverrides("destructive_command_protection");
  });
  qs("reset-secret-customizations").addEventListener("click", () => {
    resetOverrides("secret_protection");
  });
  qs("save").addEventListener("click", save);
  qs("discard-changes").addEventListener("click", () => {
    discard();
  });
  qs("repair").addEventListener("click", () => {
    repair();
  });
  qs("raw-copy").addEventListener("click", (event) => {
    copyText(event.currentTarget, qs("raw").value);
  });
  window.addEventListener("hashchange", setBanner);
  window.addEventListener("beforeunload", (event) => {
    if (!shared.dirty)
      return;
    event.preventDefault();
    event.returnValue = "";
  });
};

// src/gui/frontend/rule-prompt.ts
var rulePromptText = (prompt) => {
  const names = prompt.rulesData?.rulebooks.map((rulebook) => rulebook.name) ?? [];
  return [
    "Use the cc-safety-net skill for this request.",
    "If that skill is not available, run \`npx -y cc-safety-net rule doc\` first and treat its output as the source of truth for schema, paths, and validation.",
    "",
    prompt.rulesScope === "project" ? \`Scope: this project - \${prompt.projectPath.trim()}\` : "Scope: all projects (user scope)",
    \`Existing rulebooks (names must stay unique across both scopes): \${names.length > 0 ? names.join(", ") : "none"}\`,
    "",
    prompt.request.trim()
  ].join(\`
\`);
};

// src/gui/frontend/views/rules.ts
var rulesData = null;
var requested = false;
var scope = "project";
var pendingFocus = null;
var directoryPickerFailed = false;
var exampleRequests = {
  suggest: t.exampleSuggestRequest,
  block: t.exampleBlockRequest,
  verify: t.exampleVerifyRequest
};
var showPathEnd = () => {
  const input = qs("rules-project-path");
  input.title = input.value;
  if (document.activeElement !== input)
    input.scrollLeft = input.scrollWidth;
};
var render3 = () => {
  const loaded = rulesData;
  if (!loaded)
    return;
  const pathInput = qs("rules-project-path");
  if (!pathInput.value)
    pathInput.value = loaded.projectPath;
  const canPick = loaded.canPickDirectory && !directoryPickerFailed;
  pathInput.readOnly = canPick;
  qs("rules-choose-directory").hidden = !canPick;
  showPathEnd();
  qs("rules-list").innerHTML = loaded.rulebooks.length === 0 ? loaded.errors.length > 0 ? \`<p class="empty">\${escapeHtml(t.allRulebooksSkipped)}</p>\` : \`<p class="empty">\${t.noCustomRules}</p>\` : loaded.rulebooks.map((rulebook) => \`<section class="rulebook">
    <div class="rulebook-head">
      <strong>\${escapeHtml(rulebook.name)}</strong>
      <span class="count">v\${escapeHtml(rulebook.version)}</span>
      <span>\${rulebook.source === "user" ? t.allProjects : t.thisProject}</span>
      <span>\${t.ruleCount(rulebook.rules.length)}</span>
      \${rulebook.spec === rulebook.name ? "" : \`<code>\${escapeHtml(rulebook.spec)}</code>\`}
    </div>
    <ul class="card rows">\${rulebook.rules.map((rule) => \`<li class="setting-row rulebook-rule\${pendingFocus === rule.name ? " focused" : ""}">
      <div class="rulebook-rule-head"><code class="command">\${escapeHtml([rule.command, rule.subcommand].filter(Boolean).join(" "))}</code><code class="rule-id">custom.\${escapeHtml(rule.name)}</code></div>
      <p>\${escapeHtml(rule.reason)}</p>
      <p class="muted">\${t.blocksWhenArgument} \${rule.block_args.map((arg) => \`<code>\${escapeHtml(arg)}</code>\`).join(" ")}</p>
    </li>\`).join("")}</ul>
  </section>\`).join("");
  const diagnostics = [
    ...loaded.errors.map((text) => \`<p class="notice error">\${escapeHtml(text)}</p>\`),
    ...loaded.warnings.map((text) => \`<p class="notice warn">\${escapeHtml(text)}</p>\`)
  ];
  qs("rules-diagnostics").innerHTML = diagnostics.join("");
  qs("rules-diagnostics-panel").hidden = diagnostics.length === 0;
  if (!pendingFocus)
    return;
  const focused = qs("rules-list").querySelector(".focused");
  if (focused)
    focused.scrollIntoView({ block: "center" });
  if (!focused)
    notify(t.customRuleMissing(\`custom.\${pendingFocus}\`), "error");
  pendingFocus = null;
};
var loadRules = async () => {
  requested = true;
  const result = await requestJson("/api/rules");
  if (!result.ok || !Array.isArray(result.data?.rulebooks)) {
    qs("rules-list").innerHTML = \`<p class="empty">\${escapeHtml(t.couldNotLoadRules(errorText(result)))}</p>\`;
    rulesData = null;
    requested = false;
    qs("rules-diagnostics-panel").hidden = true;
    return;
  }
  rulesData = result.data;
  render3();
};
var showRules = (params) => {
  const focus = params.get("focus");
  const compose = params.get("compose");
  if (focus)
    pendingFocus = focus.replace(/^custom\\./, "");
  if (compose) {
    qs("rules-composer-input").value = compose;
    qs("rules-composer-panel").scrollIntoView({ block: "start" });
    qs("rules-composer-input").focus();
  }
  showPathEnd();
  if (!requested) {
    loadRules();
    return;
  }
  if (focus)
    render3();
};
var setScope = (next) => {
  scope = next;
  document.querySelectorAll("[data-rules-scope]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.rulesScope === next));
  });
  qs("rules-project-path-field").hidden = next !== "project";
  showPathEnd();
};
var chooseProjectDirectory = async (button) => {
  if (button.disabled)
    return;
  button.disabled = true;
  const result = await requestJson("/api/rules/choose-directory", { method: "POST" });
  button.disabled = false;
  if (result.ok && result.data.path) {
    qs("rules-project-path").value = result.data.path;
    showPathEnd();
    return;
  }
  if (result.ok && result.data.cancelled)
    return;
  directoryPickerFailed = true;
  qs("rules-project-path").readOnly = false;
  button.hidden = true;
  notify(t.folderPickerUnavailable, "error", t.typeFolderInstead(result.ok ? result.data.error : errorText(result)));
};
var copyRulePrompt = async (button) => {
  const request = qs("rules-composer-input").value;
  const projectPath = qs("rules-project-path").value;
  if (!rulesData) {
    notify(t.rulesNotLoaded, "error", t.refreshAndRetry);
    return;
  }
  if (!request.trim()) {
    notify(t.describeRuleFirst, "error");
    return;
  }
  if (scope === "project" && !projectPath.trim()) {
    notify(t.enterProjectFolder, "error");
    return;
  }
  button.disabled = true;
  const copied = await navigator.clipboard.writeText(rulePromptText({ rulesData, rulesScope: scope, projectPath, request })).then(() => true, () => false);
  button.disabled = false;
  if (!copied) {
    notify(t.copyFailed, "error");
    return;
  }
  qs("rules-composer-input").value = "";
  notify(t.promptCopied, "ok", t.pasteIntoAgent);
};
var initRules = () => {
  qs("rules-refresh").addEventListener("click", (event) => {
    runRefresh(event.currentTarget, loadRules);
  });
  qs("rules-project-path").addEventListener("blur", showPathEnd);
  qs("rules-choose-directory").addEventListener("click", (event) => {
    chooseProjectDirectory(event.currentTarget);
  });
  qs("rules-copy-prompt").addEventListener("click", (event) => {
    copyRulePrompt(event.currentTarget);
  });
  qs("rules-composer-panel").addEventListener("click", (event) => {
    const target = event.target;
    const scopeButton = target.closest("[data-rules-scope]");
    if (scopeButton) {
      setScope(scopeButton.dataset.rulesScope ?? "project");
      return;
    }
    const example = target.closest("[data-rules-example]");
    if (example)
      qs("rules-composer-input").value = exampleRequests[example.dataset.rulesExample ?? ""] ?? "";
  });
};

// src/gui/frontend/views/settings.ts
var themes = ["auto", "light", "dark"];
var applyTheme = (theme) => {
  document.documentElement.style.colorScheme = theme === "auto" ? "light dark" : theme;
  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
  });
};
var savedTheme = guiData.preferences.theme ?? "auto";
var chooseTheme = async (theme) => {
  applyTheme(theme);
  if (await savePreference({ theme })) {
    savedTheme = theme;
    return;
  }
  applyTheme(savedTheme);
};
var renderRetention = () => {
  const days = shared.policy?.policy.audit.retention_days;
  if (days === undefined)
    return;
  qs("retention-days").value = String(days);
  qs("retention-unit").textContent = t.dayUnit(days);
};
var blockedBy = () => (shared.policy?.errors.length ?? 0) > 0 ? t.repairInProtectionsFirst : shared.drafting ? t.leaveProjectDraftFirst : shared.dirty ? t.saveProtectionsFirst : null;
var saveRetentionDays = async (days) => {
  const saved = shared.policy;
  if (!saved)
    return;
  const current = saved.policy.audit.retention_days;
  const problem = !Number.isInteger(days) || days < MIN_AUDIT_RETENTION_DAYS || days > MAX_AUDIT_RETENTION_DAYS ? t.retentionRange(MIN_AUDIT_RETENTION_DAYS, MAX_AUDIT_RETENTION_DAYS) : blockedBy();
  if (problem) {
    renderRetention();
    notify(t.retentionUnchanged, "error", problem);
    return;
  }
  if (days === current)
    return;
  if (days < current && !await confirmDialog({
    title: t.shortenRetentionTitle(days),
    body: t.shortenRetentionBody(days),
    detail: qs("logs-path").textContent ?? "",
    confirmLabel: t.shortenRetention
  })) {
    renderRetention();
    return;
  }
  await runExclusive(t.savingStatus, async () => {
    const policy = clonePolicy(saved.policy);
    policy.audit.retention_days = days;
    const result = await requestJson("/api/policy", {
      method: "POST",
      body: JSON.stringify(policy)
    });
    if (!isWriteSuccess(result)) {
      renderRetention();
      notify(t.saveFailed, "error", errorText(result));
      return;
    }
    if (!await loadPolicy())
      return;
    limitActivityDays(days);
    await Promise.all([loadOverview(), loadActivity()]);
    notify(t.retentionSaved(days), "ok");
  });
};
var resetPolicy = async () => {
  const saved = shared.policy;
  if (!saved)
    return;
  if (shared.drafting) {
    notify(t.resetUnavailable, "error", t.leaveProjectDraftFirst);
    return;
  }
  if (!await confirmDialog({
    title: t.resetPolicyTitle,
    body: t.resetPolicyBody,
    detail: saved.path,
    confirmLabel: t.resetPolicy
  }))
    return;
  await runExclusive(t.resettingStatus, async () => {
    const result = await requestJson("/api/reset", { method: "POST", body: "{}" });
    if (!isWriteSuccess(result)) {
      notify(t.resetFailed, "error", errorText(result));
      return;
    }
    sessionStorage.removeItem("cc-safety-net-draft");
    if (await loadPolicy())
      notify(t.policyReset, "ok", result.data.path);
  });
};
var initSettings = () => {
  document.querySelectorAll("[data-copy-path]").forEach((button) => {
    button.innerHTML = \`\${icons.copy}<span>\${escapeHtml(t.copy)}</span>\`;
    button.addEventListener("click", () => {
      copyText(button, qs(button.dataset.copyPath ?? "").dataset.path ?? "");
    });
  });
  applyTheme(savedTheme);
  qs("settings-theme").addEventListener("click", (event) => {
    const theme = event.target.closest("[data-theme-choice]")?.dataset.themeChoice;
    if (themes.includes(theme))
      chooseTheme(theme);
  });
  qs("retention-days").addEventListener("change", (event) => {
    saveRetentionDays(Number(event.target.value));
  });
  qs("reset").addEventListener("click", () => {
    resetPolicy();
  });
  on("policy", renderRetention);
};

// src/gui/frontend/main.ts
var translatedAttributes = ["title", "aria-label", "placeholder"];
var translatePage = () => {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = t[element.dataset.i18nHtml];
  });
  translatedAttributes.forEach((attribute) => {
    document.querySelectorAll(\`[data-i18n-\${attribute}]\`).forEach((element) => {
      element.setAttribute(attribute, t[element.getAttribute(\`data-i18n-\${attribute}\`)]);
    });
  });
};
var views = {
  overview: [t.navOverview, () => {
    return;
  }],
  activity: [t.navActivity, showActivity],
  policy: [t.navProtections, showPolicy],
  rules: [t.navCustomRules, showRules],
  integrations: [t.navAgents, () => {
    return;
  }],
  settings: [t.navSettings, () => {
    return;
  }]
};
var applyView = () => {
  const [hashName = "", query = ""] = location.hash.slice(1).split("?");
  const view = hashName in views ? hashName : "overview";
  document.body.dataset.view = view;
  document.title = \`\${views[view][0]} · CC Safety Net\`;
  document.querySelectorAll("[data-view]").forEach((section) => {
    section.hidden = section.dataset.view !== view;
  });
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.removeAttribute("aria-current");
    if (link.dataset.nav === view)
      link.setAttribute("aria-current", "page");
  });
  window.scrollTo({ top: 0 });
  views[view][1](new URLSearchParams(query));
};
translatePage();
initConfirmDialog();
initOverview();
initActivity();
initPolicy();
initRules();
initIntegrations();
initSettings();
qs("toast-close").addEventListener("click", () => notify(""));
document.querySelectorAll("[data-language-select]").forEach((select) => {
  select.value = locale;
  select.addEventListener("change", () => {
    const language = select.value;
    if (!locales.includes(language) || language === locale)
      return;
    savePreference({ language }).then((saved) => {
      if (saved)
        location.reload();
      select.value = locale;
    });
  });
});
on("dirty", () => {
  qs("nav-dirty").hidden = !shared.dirty;
});
window.addEventListener("hashchange", applyView);
applyView();
Promise.all([loadIntegrations(), loadHealth()]);
loadPolicy().then((loaded) => {
  if (location.hash.startsWith("#policy?"))
    applyView();
  if (loaded)
    loadStarContext();
  limitActivityDays(retentionDays());
  loadOverview();
  loadActivity();
});

  </script>
</body>
</html>
`;var Hp='<script id="ccsn-data" type="application/json">';function Mp(A,M=Fp){return M.replace(Hp,()=>Hp+JSON.stringify(A).replaceAll("<","\\u003c"))}var Ui="kenryu42/cc-safety-net",Jw=`https://github.com/${Ui}`,Wp=1e4,Ww=7,Yw="The project draft directory changed; reload the draft before applying.",Zw="audit settings are user scope only; remove the audit section from a project proposal";async function Yp(A,M={}){let z=dn({label:"gui",booleans:{noOpen:["--no-open"]}},A),X=M.log??console.log,ee=M.error??console.error;if(z.errors.length>0){for(let se of z.errors)ee(se);return ee("Usage: cc-safety-net gui [--no-open]"),1}let te=await Xw(a,M);if(X(`CC Safety Net policy GUI: ${te.url}`),!z.flags.noOpen)try{await(M.openBrowser??dk)(te.url)}catch(se){ee(`Failed to open browser: ${se instanceof Error?se.message:String(se)}`),ee(`Open this URL manually: ${te.url}`)}if(M.keepAlive===!1)return await te.close(),0;return await ck(te),0}async function Xw(A,M={}){let z=Bw(24).toString("base64url"),X={dir:null,revision:0},ee=Vw((ce,ge)=>{Qw(A,ce,ge,z,M,X)});await new Promise((ce,ge)=>{ee.once("error",ge),ee.listen(0,"127.0.0.1",()=>{ee.off("error",ge),ce()})});let se=`http://127.0.0.1:${ee.address().port}`;return{origin:se,token:z,url:`${se}/?token=${encodeURIComponent(z)}`,close:()=>lk(ee)}}async function Qw(A,M,z,X,ee,te){let se=A(),ce=new URL(M.url??"/","http://127.0.0.1");if(M.method==="GET"&&ce.pathname==="/favicon.ico"){z.writeHead(204,{"cache-control":"no-store"}),z.end();return}if(!sk(M,ce,X)){en(z,403,{error:"Forbidden"});return}if(M.method==="GET"&&ce.pathname==="/"){let ge=Bp(Up(se,ee));await Promise.resolve(ee.buildDocument?.()).then((ve)=>ak(z,Mp({token:X,preferences:ge},ve)),(ve)=>en(z,500,{error:ve instanceof Error?ve.message:String(ve)}));return}if(M.method==="POST"&&ce.pathname==="/api/preferences"){let ge=await Qt(M);if(!ge.ok){en(z,ge.status,{errors:[ge.error]});return}let ve=Lp(ge.value);if(!ve){en(z,400,{errors:["preferences accept only language (en, ja, zh-CN) and theme (auto, light, dark)"]});return}let xe=Up(se,ee),Se=jp(Bp(xe),ve),De=ek(xe,Se);en(z,De?500:200,De?{errors:[De]}:{preferences:Se});return}if(M.method==="GET"&&ce.pathname==="/api/policy"){let ge=Tu(se,ee),ve=S(se,Mi(ee));en(z,200,{...ge,configState:Qe(ve),...ve.policyScopes?{projectPolicy:{path:x(ee.cwd??process.cwd()),weakenings:ve.policyScopes.weakeningsIgnored?[]:ve.policyScopes.weakenings}}:{},destructiveCommandRules:Y,secretPatterns:yt,secretDenial:{reason:ot,intent:it},version:an(),preview:ge.errors.length>0?null:Ye(ge.policy,se.env)});return}if(M.method==="POST"&&ce.pathname==="/api/policy/preview"){let ge=await Qt(M);if(!ge.ok){en(z,ge.status,{errors:[ge.error]});return}let ve=$u(se,ge.value);en(z,ve.errors.length>0?400:200,ve);return}if(M.method==="POST"&&ce.pathname==="/api/policy/explain"){let ge=await Qt(M);if(!ge.ok){en(z,ge.status,{errors:[ge.error]});return}let ve=ge.value;if(ve===null||typeof ve.command!=="string"){en(z,400,{errors:["command must be a string"]});return}let xe=Sr(ve.policy,se.home);if(xe.length>0){en(z,400,{errors:xe});return}en(z,200,rk(se,ve.command,ve.policy,ee));return}if(M.method==="POST"&&ce.pathname==="/api/policy"){let ge=await Qt(M);if(!ge.ok){en(z,ge.status,{errors:[ge.error]});return}let ve=$n(se,ge.value,ee);en(z,ve.errors.length>0?400:200,ve);return}if(M.method==="POST"&&ce.pathname==="/api/reset"){en(z,200,$n(se,ie,ee));return}if(M.method==="POST"&&ce.pathname==="/api/repair"){en(z,200,Ou(se,ee));return}if(M.method==="POST"&&ce.pathname==="/api/policy/project/choose-directory"){let ge=await(ee.chooseDirectory??Hi)();if("path"in ge)te.dir=ge.path,te.revision+=1;en(z,200,{cancelled:"cancelled"in ge,..."error"in ge?{error:ge.error}:{}});return}if(M.method==="GET"&&ce.pathname==="/api/policy/project"){let ge=Zp(te,ee),ve=Xp(se,ge,ee),xe=ve?{projection:{},diagnostics:[ve]}:Gp(ge,se.home),Se=Pr(se,ee);en(z,200,{path:x(ge),revision:te.revision,baseline:Se.baseline,userPolicyDiagnostics:Se.diagnostics,projection:xe.projection,projectionDiagnostics:xe.diagnostics,canPickDirectory:Fi(process.platform,process.env)});return}if(M.method==="POST"&&ce.pathname==="/api/policy/project/diff"){let ge=await qp(se,M,z,te,ee);if(!ge)return;let ve=Gp(ge.dir,se.home),xe=Pr(se,ee).baseline,Se=oe(xe,he(ge.proposal,se.home).policy);en(z,200,{rows:Eo(oe(xe,ve.projection).policy,Se.policy,!1),weakenings:Se.weakenings,existingFileDiagnostics:ve.diagnostics});return}if(M.method==="POST"&&ce.pathname==="/api/policy/project/apply"){let ge=await qp(se,M,z,te,ee);if(!ge)return;let ve=tk(ge.dir,ge.proposal,se.home);en(z,ve.errors.length>0?500:200,ve);return}if(M.method==="GET"&&ce.pathname==="/api/activity"){let ge=ae(se,ee),ve=ok(ce.searchParams.get("days"),ge);if(ve===null){en(z,400,{error:`days must be an integer between 1 and ${ge}`});return}en(z,200,Ip(se,ve,ee.activityLogsDir));return}if(M.method==="POST"&&ce.pathname==="/api/rules/choose-directory"){en(z,200,await Hi());return}if(M.method==="GET"&&ce.pathname==="/api/rules"){let ge=K(se,Mi(ee)),ve=new Map(ge.rules.map((xe)=>[xe.name,xe]));en(z,200,{projectPath:ee.cwd??process.cwd(),canPickDirectory:Fi(process.platform,process.env),rulebooks:ge.rulebooks.map((xe)=>({source:xe.source,spec:xe.spec,name:xe.name,version:xe.version,rules:xe.rules.flatMap((Se)=>{let De=ve.get(Se);if(!De)return[];return[{name:De.name,command:De.command,subcommand:De.subcommand,block_args:De.block_args,reason:De.reason}]})})),errors:ge.errors,warnings:ge.warnings});return}if(M.method==="GET"&&ce.pathname==="/api/star/context"){en(z,200,await(ee.fetchStarContext??(()=>hk(se,{logsDir:ee.activityLogsDir})))());return}if(M.method==="POST"&&ce.pathname==="/api/star"){let ge=await(ee.starRepo??uk)();en(z,200,ge.ok?{ok:!0}:{ok:!1,fallbackUrl:Jw});return}if(M.method==="GET"&&ce.pathname==="/api/integrations"){en(z,200,await(ee.fetchIntegrations??(()=>pk(se)))());return}if(M.method==="GET"&&ce.pathname==="/api/health"){en(z,200,await(ee.fetchHealth??mk)());return}if(M.method==="POST"&&(ce.pathname==="/api/install"||ce.pathname==="/api/uninstall")){let ge=await Qt(M);if(!ge.ok){en(z,ge.status,{errors:[ge.error]});return}let ve=ge.value?.target;if(typeof ve!=="string"||!Rn.some((Se)=>Se.target===ve)){en(z,400,{error:"unknown target"});return}let xe=ce.pathname==="/api/install"?"install":"uninstall";en(z,200,await(ee.runIntegration??gk)(xe,ve));return}en(z,404,{error:"Not found"})}function Up(A,M){return zw(Jp(de(A,M)),"gui.json")}function Bp(A){if(!Kp(A))return{};try{return Np(JSON.parse(qw(A,"utf-8")))}catch{return{}}}function ek(A,M){try{return Gw(Jp(A),{recursive:!0}),rn(A,`${JSON.stringify(M,null,2)}
`),null}catch(z){return z instanceof Error?z.message:String(z)}}function Mi(A){return{...A,cwd:A.cwd??process.cwd()}}function Zp(A,M){return A.dir??M.cwd??process.cwd()}function Xp(A,M,z){if(!N(A,{...z,cwd:M}))return null;return`${x(M)} is the user policy, not a project policy; choose a project directory, or run the GUI from one`}function Gp(A,M){let z=x(A),X=Kp(z)?At(z):{value:void 0,errors:[]},ee=he(X.value,M);return{projection:ee.policy,diagnostics:[...X.errors,...ee.diagnostics]}}async function qp(A,M,z,X,ee){let te=Zp(X,ee),se=X.revision,ce=await Qt(M);if(!ce.ok)return en(z,ce.status,{errors:[ce.error]}),null;let ge=ce.value;if(typeof ge?.revision!=="number")return en(z,400,{errors:["revision must be a number"]}),null;if(ge.revision!==se)return en(z,409,{errors:[Yw]}),null;let ve=Xp(A,te,ee);if(ve)return en(z,400,{errors:[ve]}),null;let xe=nk(ge.proposal,A.home);if(xe.length>0)return en(z,400,{errors:xe}),null;return{dir:te,proposal:ge.proposal}}function nk(A,M){let z=Sr(A,M);if(z.length>0)return z;return[...A?.audit===void 0?[]:[Zw],...Je(A)]}function tk(A,M,z){let X=x(A),ee=Ao(M,P(M,z));try{return v(i(R(A,"project policy"),X),`${JSON.stringify(ee,null,2)}
`),{path:X,errors:[]}}catch(te){return{path:X,errors:[te instanceof Error?te.message:String(te)]}}}function rk(A,M,z,X){let ee=P(z,A.home),te=S(A,Mi(X)),se=ye({rules:te.policy.rules,transparentWrappers:te.policy.transparentWrappers,heredocDataWrappers:te.policy.heredocDataWrappers,commandTools:te.policy.commandTools,safety:Xe(ee.safety),worktreeMode:ee.workflow.worktree_mode,destructiveCommandProtectionEnabled:ee.destructive_command_protection.enabled,destructiveCommandRuleOverrides:ee.destructive_command_protection.overrides,destructiveCommandAllowPaths:ee.destructive_command_protection.allow_paths,secretProtection:{enabled:ee.secret_protection.enabled,disabledRules:St(ee.secret_protection.overrides),denyPaths:ee.secret_protection.deny_paths,allowPaths:ee.secret_protection.allow_paths},ruleMessages:bt(ee)});return yr(M,{policySnapshot:se,cwd:X.cwd,userConfigDir:X.userConfigDir},A)}function ok(A,M){if(A===null)return Math.min(Ww,M);let z=Number(A);if(!Number.isInteger(z)||z<1||z>M)return null;return z}function sk(A,M,z){if(M.searchParams.get("token")!==z)return!1;if(A.method!=="POST")return!0;return A.headers["x-cc-safety-net-token"]===z}var ik=1048576;async function Qt(A){let M=[],z=0;for await(let X of A){let ee=X;if(z+=ee.byteLength,z>ik)return{ok:!1,status:413,error:"Request body is too large"};M.push(ee)}try{return{ok:!0,value:JSON.parse(Buffer.concat(M).toString("utf-8")||"{}")}}catch(X){return{ok:!1,status:400,error:`Invalid JSON: ${X instanceof Error?X.message:String(X)}`}}}function ak(A,M){A.writeHead(200,{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}),A.end(M)}function en(A,M,z){A.writeHead(M,{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}),A.end(JSON.stringify(z))}function lk(A){return new Promise((M,z)=>{A.close((X)=>X?z(X):M())})}function ck(A){return new Promise((M)=>{let z=()=>{process.off("SIGINT",X),process.off("SIGTERM",X)},X=()=>{z(),A.close().then(M)};process.once("SIGINT",X),process.once("SIGTERM",X)})}function dk(A){let M=process.platform==="darwin"?"open":process.platform==="win32"?"cmd":"xdg-open",z=process.platform==="win32"?["/c","start","",A]:[A];return new Promise((X,ee)=>{let te=zp(M,z,{detached:!0,stdio:"ignore"}),se=(ge)=>{te.off("spawn",ce),ee(ge)},ce=()=>{te.off("error",se),te.unref(),X()};te.once("error",se),te.once("spawn",ce)})}async function uk(A="gh",M=Wp){return{ok:await yk(A,["api","-X","PUT",`/user/starred/${Ui}`],M)===0}}async function pk(A,M={}){let z=await jr((ee)=>Kt({environment:A,cwd:process.cwd(),openCodeVersion:ee}).status!=="n/a",M.fetcher),X=fk(A,z);return{targets:wn.map((ee)=>{let te=X.find((se)=>se.platform===ee.id);return{target:ee.id,label:ln(ee.id),version:z.versions[ee.id]??null,status:te?.configured?"active":te?.detected?"disabled":te?.inspectionStatus==="not-inspected"?"not-inspected":"not-installed"}}),system:{version:z.version,nodeVersion:z.nodeVersion,platform:z.platform}}}function fk(A,M){return Jt(A,process.cwd(),{ampPluginListOutput:M.ampPluginListOutput,codexPluginListOutput:M.codexPluginListOutput,copilotCliVersion:M.versions["copilot-cli"],vscodeVersion:M.versions.vscode,openCodeVersion:M.versions.opencode,openCodePluginListOutput:M.openCodePluginListOutput})}async function mk(A={}){let M=await(A.checkUpdates??Ln)();return{update:{latestVersion:M.latestVersion??null,updateAvailable:M.updateAvailable}}}var Vp=Promise.resolve();function gk(A,M,z={}){let X=async()=>{let te=[],{log:se,error:ce}=console;console.log=(...ge)=>te.push(ge.map(String).join(" ")),console.error=console.log;try{return{ok:await xr(A,[],{selectTargets:async()=>[M],output:new Kw({write(ve,xe,Se){te.push(String(ve).replace(/\n$/,"")),Se()}}),...z})===0&&M!=="vscode",output:te.join(`
`)}}finally{console.log=se,console.error=ce}},ee=Vp.then(X);return Vp=ee.then(()=>{return},()=>{return}),ee}async function hk(A,M={}){let[z,X]=await Promise.all([vk(M.fetchRepo),Promise.resolve(Or(A,ae(A),M.logsDir).totalBlocked)]);return{starCount:z,blockedTotal:X}}function yk(A,M,z){return new Promise((X)=>{let ee=zp(A,M,{stdio:"ignore",windowsHide:!0}),te=!1,se=setTimeout(()=>{ee.kill(),ce(null)},z),ce=(ge)=>{if(te)return;te=!0,clearTimeout(se),X(ge)};ee.once("error",()=>ce(null)),ee.once("close",ce)})}async function vk(A=fetch){try{let M=await A(`https://api.github.com/repos/${Ui}`,{headers:{accept:"application/vnd.github+json"},signal:AbortSignal.timeout(Wp)});if(!M.ok)return null;let z=await M.json();return typeof z.stargazers_count==="number"?z.stargazers_count:null}catch{return null}}function bk(A){if(A[0]!=="help")return!1;let M=A[1];if(!M)mi(),process.exit(0);if(vr(M))process.exit(0);console.error(`Unknown command: ${M}`),console.error("Run 'cc-safety-net --help' for available commands."),process.exit(1)}var wk={hook:async()=>{console.error("hook requires exactly one integration flag. Try: cc-safety-net hook --kimi-code"),vr("hook",console.error),process.exit(1)},install:async(A)=>{process.exit(await xr("install",A))},update:async(A)=>{process.exit(await Ii(A))},uninstall:async(A)=>{process.exit(await xr("uninstall",A))},rule:async(A)=>{process.exit(await Ep(a(),A))},policy:async(A)=>{process.exit(await ju(a(),A))},status:async(A)=>{if(En(dn({label:"status"},A).errors))process.exit(1);_p(a())},statusline:async(A)=>{let M=dn({label:"statusline",booleans:{claudeCode:["-cc","--claude-code"]}},A);if(M.errors.length===0&&M.flags.claudeCode){await ji(a());return}if(En(M.errors),!M.flags.claudeCode)console.error("statusline requires --claude-code (-cc)");vr("statusline",console.error),process.exit(1)},doctor:async(A)=>{let M=oi(A);if(!M)process.exit(1);let z=await ed(a(),{json:M.json,skipUpdateCheck:M.skipUpdateCheck});process.exit(z)},logs:async(A)=>{process.exit(await Wi(a(),A))},gui:async(A)=>{process.exit(await Yp(A))},explain:async(A)=>{process.exit(await dd(a(),A))}};async function kk(A){let M=dn({label:"cc-safety-net",booleans:{version:["-V","--version"]},positionals:"list"},A);if(bk(A))return;let z=A[0],X=z?$r(z):void 0;if(M.help&&X&&X.name!=="rule")vr(X.name),process.exit(0);if(!z||M.help&&!X)mi(),process.exit(0);if(M.flags.version)fd(),process.exit(0);if(X){await wk[X.name](A.slice(1));return}if(z==="--statusline"){await ji(a());return}console.error(z.startsWith("-")?`Unknown option: ${z}`:`Unknown command: ${z}`),console.error("Run 'cc-safety-net --help' for usage."),process.exit(1)}export{kk as runCli};
