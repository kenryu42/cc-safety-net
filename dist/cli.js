import{u,a,ee,r,dt,k,x,Te,Rt,ze,pt,A,Tt,ft,l,_t,o,T,i,pe,s,S,Pe,K,It,At,g,_e,Ie,Ot,H,re,fe,P,Dt,G,y,me,ge,f,M,oe,mt,gt,W,e,_,L,Ae,Oe,qe,he,m,t,Ke,He,Je,ye,ht,yt,be,Ge,Ye,ve,Ze,J,ie,Xe,De,b,E,vt,p,Y,xt,Z,se,ae,St,Qe,Se,wt,Ct,I,D,et,Et,nt,w,rt,we,Me,R,v,C,B,Lt,ot,it,st,at,lt,ct,h,F}from"./chunks/index-xcg6tcfj.js";import{d,U,N,c,We,n,Ce,Be,kt}from"./chunks/index-jcas1pn2.js";import{ue,Q,ut,z,V}from"./chunks/index-xysrgy1t.js";var Ki=["-h","--help"];function cn(){return{flags:Ki.join(", "),description:"Show this help"}}function mn(O,j){let q=Object.entries(O.booleans??{}),X=Object.entries(O.values??{}),ne=Object.entries(O.lists??{}),te=Object.fromEntries(q.map(([Ee])=>[Ee,!1])),le={},ce=Object.fromEntries(ne.map(([Ee])=>[Ee,[]])),de=[],ke=[],xe=!1,Re=-1;for(let[Ee,$e]of j.entries()){if(Ee<=Re)continue;if($e==="--"){de.push(...j.slice(Ee+1));break}if(Ki.includes($e)){xe=!0;continue}let Le=q.find(([,Ve])=>Ve.includes($e));if(Le){te[Le[0]]=!0;continue}let Ne=X.find(([,Ve])=>Ve.includes($e));if(Ne){let Ve=j[Ee+1];if(Ve===void 0||Ve.startsWith("-")){ke.push(`${$e} requires a value`);continue}le[Ne[0]]=Ve,Re=Ee+1;continue}let je=ne.find(([,Ve])=>Ve.includes($e));if(je){let Ve=j.slice(Ee+1),Fe=Ve.findIndex((tn)=>tn.startsWith("-")),nn=Ve.slice(0,Fe===-1?Ve.length:Fe);if(nn.length===0){ke.push(`${$e} requires at least one value`);continue}ce[je[0]]=[...ce[je[0]]??[],...nn],Re=Ee+nn.length;continue}if($e.startsWith("-")){ke.push(`Unknown option for ${O.label}: ${$e}`);continue}if(O.positionals==="tail"){de.push(...j.slice(Ee));break}de.push($e)}if(O.positionals!=="list"&&O.positionals!=="tail")ke.push(...de.map((Ee)=>`Unexpected argument for ${O.label}: ${Ee}`));return{flags:te,values:le,lists:ce,positionals:de,help:xe,errors:ke}}function an(O){for(let j of O)console.error(j);return O.length>0}import{readdirSync as wm,statSync as Xi,unlinkSync as km}from"node:fs";import{basename as ea,dirname as Cm,isAbsolute as xm,join as Sm,relative as Pm,resolve as Rm,sep as Em}from"node:path";var Yi=(O)=>{let j=Date.now()-new Date(O).getTime();if(!Number.isFinite(j))return"";let q=Math.floor(j/60000),X=Math.floor(q/60),ne=Math.floor(X/24);if(ne>0)return`${ne}d ago`;if(X>0)return`${X}h ago`;if(q>0)return`${q}m ago`;return"just now"},ts=(O)=>{let j=(O??"").trim().split(/\s+/).filter((ne)=>ne&&!/^[A-Za-z_][A-Za-z0-9_]*=/.test(ne)),q=j[0]?.split("/").pop();if(!q)return null;let X=j[1];return X&&/^[a-z][a-z0-9-]*$/.test(X)?`${q} ${X}`:q};function Zi(O){let j=(ne)=>`${ne.sessionId}
${ts(ne.segment||ne.command)}`,q=O.filter((ne)=>ne.decision!=="allow"),X=q.filter((ne)=>ne.sessionId).reduce((ne,te)=>ne.set(j(te),(ne.get(j(te))??0)+1),new Map);return new Set(q.filter((ne)=>ne.failureStage||(X.get(j(ne))??0)>=2))}import{existsSync as fm,readdirSync as gm,readFileSync as hm}from"node:fs";import{join as ym}from"node:path";function Jn(O,j){try{return gm(O,{withFileTypes:!0,encoding:"utf8"}).flatMap((q)=>{let X=ym(O,q.name);if(q.isDirectory())return Jn(X,j);if(q.name.endsWith(".jsonl"))return[X];return[]})}catch{if(j&&fm(O))j.count++;return[]}}var vm=["segment","reason","sessionId","decision","agent","ruleId","failureStage"];function bm(O){if(!e(O))return!1;if(typeof O.ts!=="string"||typeof O.command!=="string")return!1;return vm.every((j)=>O[j]===void 0||typeof O[j]==="string")}function Mt(O,j){try{return hm(O,"utf-8").split(`
`).filter(Boolean).flatMap((q)=>{try{let X=JSON.parse(q);if(!bm(X)){if(j)j.count++;return[]}return[X]}catch{if(j)j.count++;return[]}})}catch{if(j)j.count++;return[]}}function fn(O){return Array.from(O,(j)=>{let q=j.charCodeAt(0);if(q<=31||q>=127&&q<=159)return`\\x${q.toString(16).padStart(2,"0")}`;return j}).join("")}function Im(O,j){let q=ue(O),X=mn({label:"logs",booleans:{all:["--all"],suspect:["--suspect"],json:["--json"],pruneLegacy:["--prune-legacy"],dryRun:["--dry-run"]},values:{id:["--id"],limit:["--limit"],since:["--since"],agent:["--agent"],rule:["--rule"],session:["--session"],project:["--project"]}},j);if(an(X.errors))return null;if(X.values.id!==void 0&&!/^[a-f0-9]{16}$/.test(X.values.id))return console.error("--id must be 16 hexadecimal characters"),null;let ne=X.values.limit===void 0?20:Qi(X.values.limit);if(ne===null)return console.error("--limit must be a positive number"),null;let te=X.values.since===void 0?Math.min(30,q):Qi(X.values.since);if(te===null||te>q)return console.error(`--since must be a positive number of days no greater than ${q}`),null;let le={...X.flags,...X.values,limit:ne,since:te,project:X.values.project===void 0?void 0:Rm(X.values.project)},ce=le.agent!==void 0||le.rule!==void 0||le.session!==void 0||le.project!==void 0||le.suspect||X.values.since!==void 0||X.values.limit!==void 0;if(le.id&&ce)return console.error("--id cannot be combined with --agent, --rule, --session, --project, --suspect, --since, or --limit"),null;if(le.pruneLegacy&&(le.id!==void 0||le.all||ce))return console.error("--prune-legacy cannot be combined with --id, --agent, --rule, --session, --project, --suspect, --all, --since, or --limit"),null;if(le.dryRun&&!le.pruneLegacy)return console.error("--dry-run requires --prune-legacy"),null;return le}async function na(O,j,q={}){let X=Im(O,j);if(!X)return 1;let ne=q.logsDir??z(O);if(X.pruneLegacy)return Am(ne,X.json,X.dryRun);if(!ne)return console.log(X.json?"[]":X.id?`No retained audit log entry found for id ${fn(X.id)}.`:"No audit log entries found."),0;Q(O,ne);let te={count:0},le=Jn(ne,te).flatMap((Re)=>Mt(Re,te).map((Ee)=>({entry:Ee,file:Re})));if(te.count>0)console.error(`warning: ${te.count} audit log ${te.count===1?"source":"sources"} could not be read; these results are incomplete`);if(X.id)return Om(le,X,q.timeZone);let ce=Date.now()-X.since*24*60*60*1000,de=le.filter((Re)=>Dm(Re,X,ne,ce)),ke=X.suspect?Zi(de.map((Re)=>Re.entry)):null,xe=(ke?de.filter((Re)=>ke.has(Re.entry)):de).sort((Re,Ee)=>Date.parse(Ee.entry.ts)-Date.parse(Re.entry.ts)).slice(0,X.limit);if(X.json)return console.log(JSON.stringify(xe.map((Re)=>Re.entry),null,2)),0;if(xe.length===0)return console.log("No audit log entries found."),0;for(let Re of xe)console.log(jm(Re.entry,q.timeZone));return 0}function Am(O,j,q){let X=O?Tm(O).map((ce)=>Sm(O,ce)):[];if(q)return _m(X,j);let ne=[],te=0,le=0;for(let ce of X){let de=Xi(ce,{throwIfNoEntry:!1})?.size??0,ke=$m(ce);if(ke){ne.push(`${ea(ce)}: ${ke}`);continue}te++,le+=de}if(j)return console.log(JSON.stringify({removedFiles:te,removedBytes:le,failedFiles:ne.length})),ne.length===0?0:1;console.log(te===0&&ne.length===0?"No legacy audit log files found.":`Removed ${te} legacy audit log ${te===1?"file":"files"} (${ta(le)}).`);for(let ce of ne)console.error(`Could not remove ${fn(ce)}`);if(console.log("Nested v2 audit logs were not changed."),te>0)console.log("This deletion cannot be undone.");return ne.length===0?0:1}function _m(O,j){let q=O.reduce((X,ne)=>X+(Xi(ne,{throwIfNoEntry:!1})?.size??0),0);if(j)return console.log(JSON.stringify({dryRun:!0,files:O.length,bytes:q})),0;if(console.log(O.length===0?"No legacy audit log files found.":`Would remove ${O.length} legacy audit log ${O.length===1?"file":"files"} (${ta(q)}).`),console.log("Nested v2 audit logs are not included."),O.length>0)console.log("Run the same command without --dry-run to delete them.");return 0}function Tm(O){try{return wm(O,{withFileTypes:!0}).filter((j)=>j.isFile()&&j.name.endsWith(".jsonl")).map((j)=>j.name)}catch{return[]}}function $m(O){try{return km(O),null}catch(j){return j instanceof Error?j.message:String(j)}}function ta(O){let j=["B","KiB","MiB","GiB"],q=Math.min(Math.floor(Math.log2(Math.max(O,1))/10),j.length-1);return`${Math.round(O/1024**q*10)/10} ${j[q]}`}function Om(O,j,q){let X=O.filter((te)=>te.entry.id===j.id);if(X.length>1)return console.error(`Multiple audit log entries found for id ${fn(j.id??"")}.`),1;if(j.json)return console.log(JSON.stringify(X.map((te)=>te.entry),null,2)),0;let ne=X[0];if(!ne)return console.log(`No retained audit log entry found for id ${fn(j.id??"")}.`),0;return console.log(Fm(ne.entry,q)),0}function Dm(O,j,q,X){if(!j.all&&O.entry.decision==="allow")return!1;if(Date.parse(O.entry.ts)<X)return!1;if(j.agent!==void 0&&O.entry.agent!==j.agent)return!1;if(j.rule!==void 0&&O.entry.ruleId!==j.rule)return!1;if(j.session!==void 0&&!Nm(O,q,j.session))return!1;if(j.project!==void 0&&!Lm(O.entry.cwd,j.project))return!1;return!0}function Nm(O,j,q){if(O.entry.sessionId===q)return!0;return Cm(O.file)===j&&ea(O.file,".jsonl")===q}function Lm(O,j){if(!O)return!1;let q=Pm(j,O);return q!==".."&&!q.startsWith(`..${Em}`)&&!xm(q)}function jm(O,j){let q=fn(O.id??"-"),X=fn(O.decision??"deny"),ne=O.cwd?`  [${fn(O.cwd)}]`:"",te=O.segment||O.command,le=te===O.command?"":"↳ ",ce=te.length>50?`${te.slice(0,50)}…`:te;return`${q.padEnd(16)}  ${fn(ra(O.ts,j))}  ${X.padEnd(5)}  ${fn(O.agent??"-").padEnd(15)}  ${fn(O.ruleId??"-").padEnd(20)}  ${le}${fn(ce)}${ne}`}function Fm(O,j){let q=(ne)=>fn(ne===void 0||ne===null||ne===""?"-":ne),X=O.shape?`${O.agent??"-"} (shape: ${O.shape})`:O.agent??"-";return[`id:        ${q(O.id)}`,`ts:        ${q(ra(O.ts,j))}`,`decision:  ${q(O.decision)}`,`agent:     ${q(X)}`,`level:     ${q(O.level)}`,`tool:      ${q(O.toolName)}`,`rule:      ${q(O.ruleId)}`,`intent:    ${q(O.intent)}`,`stage:     ${q(O.failureStage)}`,`error:     ${q(O.errorCode)}`,`session:   ${q(O.sessionId)}`,`cwd:       ${q(O.cwd)}`,`version:   ${q(O.v)}`,`truncated: ${q(O.truncated===!0?"yes":void 0)}`,`reason:    ${q(O.reason)}`,`command:   ${q(O.command)}`,`segment:   ${q(O.segment)}`].join(`
`)}function ra(O,j){let q=new Date(O);if(Number.isNaN(q.getTime()))return O;return new Intl.DateTimeFormat("sv-SE",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:j}).format(q)}function Qi(O){let j=Number(O);return Number.isFinite(j)&&j>0?j:null}var oa={name:"doctor",aliases:["--doctor"],description:"Run diagnostic checks to verify installation and configuration",usage:"doctor [options]",options:[{flags:"--json",description:"Output diagnostics as JSON"},{flags:"--skip-update-check",description:"Skip npm registry version check"},cn()],examples:["cc-safety-net doctor","cc-safety-net doctor --json","cc-safety-net doctor --skip-update-check"]};var sa={name:"explain",description:"Show step-by-step analysis trace of how a command would be analyzed",usage:"explain [options] <command>",argument:"<command>",options:[{flags:"--json",description:"Output analysis as JSON"},{flags:"--cwd",argument:"<path>",description:"Use custom working directory"},{flags:"--shell",argument:"<auto|posix|powershell>",description:"Parse the command as this shell (default: auto)"},cn()],examples:['cc-safety-net explain "git reset --hard"','cc-safety-net explain --json "rm -rf /"','cc-safety-net explain --cwd /tmp "git status"',"cc-safety-net explain --shell posix 'rmdir /s /q d:\\'"]};var ia={name:"gui",description:"Open the local policy editor GUI",usage:"gui [options]",options:[{flags:"--no-open",description:"Print the URL without opening a browser"},cn()],examples:["cc-safety-net gui","cc-safety-net gui --no-open"]};var lr=["npx","--offline","--no-install","@deepseek-ai/dsh","--version"],aa="@deepseek-ai/dsh@latest",la=["npx","--offline","--no-install","@deepseek-ai/dsh@latest","--version"],ca=["cursor-agent","--version"];function gn(O,j,q){return{flag:O,artifactKind:j,probeCommand:[q,"--version"]}}var da=[{id:"antigravity-cli",displayName:"Antigravity CLI",runtime:{flags:["-ac","--agy-cli"],description:"Run as Antigravity CLI PreToolUse hook",legacyTopLevelFlags:[]},install:gn("--agy-cli","plugin","agy")},{id:"claude-code",displayName:"Claude Code",runtime:{displayName:"Coding CLI",flags:["-cc","--coding-cli"],legacyFlags:["--claude-code"],description:"Run as Coding CLI PreToolUse hook",legacyTopLevelFlags:["-cc","--claude-code"]},install:gn("--claude-code","plugin","claude")},{id:"codex",displayName:"Codex",runtime:{flags:["-cx","--codex"],description:"Run as a Codex PreToolUse hook",legacyTopLevelFlags:[]},install:gn("--codex","plugin","codex")},{id:"copilot-cli",displayName:"GitHub Copilot CLI",runtime:{flags:["-cp","--copilot-cli"],description:"Run as GitHub Copilot CLI PreToolUse hook",legacyTopLevelFlags:["-cp","--copilot-cli"]},install:gn("--copilot-cli","plugin","copilot")},{id:"gemini-cli",displayName:"Gemini CLI",runtime:{flags:["-gc","--gemini-cli"],description:"Run as Gemini CLI BeforeTool hook",legacyTopLevelFlags:["-gc","--gemini-cli"]},install:gn("--gemini-cli","extension","gemini")},{id:"grok-build",displayName:"Grok Build",runtime:{flags:["-gb","--grok-build"],description:"Run as Grok Build PreToolUse hook",legacyTopLevelFlags:[]},install:gn("--grok-build","hook config","grok")},{id:"hermes-agent",displayName:"Hermes Agent",runtime:{flags:["-ha","--hermes-agent"],description:"Run as Hermes Agent pre_tool_call hook",legacyTopLevelFlags:[]},install:gn("--hermes-agent","plugin","hermes")},{id:"kimi-code",displayName:"Kimi Code",runtime:{flags:["-kc","--kimi-code"],description:"Run as Kimi Code PreToolUse hook",legacyTopLevelFlags:[]},install:gn("--kimi-code","hook config","kimi")},{id:"mistral-vibe",displayName:"Mistral Vibe",runtime:{flags:["-mv","--mistral-vibe"],description:"Run as Mistral Vibe pre_tool hook",legacyTopLevelFlags:[]},install:gn("--mistral-vibe","hook config","vibe")},{id:"openclaw",displayName:"OpenClaw",install:gn("--openclaw","plugin","openclaw")},{id:"opencode",displayName:"OpenCode",install:gn("--opencode","plugin","opencode")},{id:"pi",displayName:"Pi",install:gn("--pi","package","pi")},{id:"oh-my-pi",displayName:"Oh My Pi",install:gn("--omp","package","omp")},{id:"cursor",displayName:"Cursor",runtime:{flags:["-cu","--cursor"],description:"Run as Cursor preToolUse hook",legacyTopLevelFlags:[]},install:gn("--cursor","hook config","cursor")},{id:"deepseek-harness",displayName:"DeepSeek Harness",install:{flag:"--deepseek-harness",artifactKind:"package",probeCommand:lr}},{id:"devin",displayName:"Devin CLI",runtime:{flags:["-dv","--devin"],description:"Run as Devin CLI PreToolUse hook",legacyTopLevelFlags:[]},install:gn("--devin","hook config","devin")},{id:"droid",displayName:"Factory Droid",runtime:{flags:["-fd","--droid"],description:"Run as Factory Droid PreToolUse hook",legacyTopLevelFlags:[]},install:gn("--droid","hook config","droid")},{id:"qwen-code",displayName:"Qwen Code",runtime:{flags:["-qc","--qwen-code"],description:"Run as Qwen Code PreToolUse hook",legacyTopLevelFlags:[]},install:gn("--qwen-code","hook config","qwen")},{id:"vscode",displayName:"VS Code",install:gn("--vscode","plugin","code")},{id:"amp",displayName:"Amp Code",install:gn("--amp","plugin","amp")}],rs=da.slice().sort((O,j)=>O.displayName.localeCompare(j.displayName,"en")),Fr=rs.map((O)=>O.id).sort((O,j)=>Number(j==="claude-code")-Number(O==="claude-code")),cr=rs.filter((O)=>("runtime"in O)).map((O)=>({id:O.id,displayName:"displayName"in O.runtime?O.runtime.displayName:O.displayName,flags:O.runtime.flags,legacyFlags:"legacyFlags"in O.runtime?O.runtime.legacyFlags:[],description:O.runtime.description,legacyTopLevelFlags:O.runtime.legacyTopLevelFlags})),Tn=rs.map((O)=>({id:O.id,...O.install})),Hm=Object.fromEntries(da.map((O)=>[O.id,O.displayName]));function un(O){return Hm[O]}var Mm=cr.map((O)=>({flags:O.flags.join(", "),description:O.description})),Um=cr.flatMap((O)=>O.flags.map((j)=>`cc-safety-net hook ${j}`)),ua={name:"hook",description:"Run as an agent CLI hook (reads JSON from stdin)",usage:"hook INTEGRATION_FLAG",options:[...Mm,cn()],examples:Um};function pa(O){let j=O==="install"?"Install":"Uninstall",q=`cc-safety-net ${O}`;return{name:O,description:`${j} CC Safety Net ${O==="install"?"into":"from"} a coding agent CLI`,usage:`${O} [TARGET_FLAG]`,options:[...Tn.map((X)=>({flags:X.flag,description:`${j} ${un(X.id)} ${X.artifactKind}`})),cn()],examples:[q,...Tn.map((X)=>`${q} ${X.flag}`)]}}var ma=pa("install"),fa=pa("uninstall"),ga={name:"update",description:"Update every installed CC Safety Net integration to the latest version",usage:"update",options:[cn()],examples:["cc-safety-net update"]};var ha={name:"logs",description:"Browse audit log entries recorded by hooks",usage:"logs [options]",options:[{flags:"--id",argument:"<id>",description:"Show one entry from retained history by its 16-character id (not guaranteed once it is older than the configured retention)"},{flags:"--limit",argument:"<n>",description:"Maximum entries to print",default:"20"},{flags:"--since",argument:"<days>",description:"Only include entries newer than this many days (max: the configured audit retention, 1-365)",default:"30"},{flags:"--agent",argument:"<name>",description:"Filter by agent name"},{flags:"--rule",argument:"<ruleId>",description:"Filter by rule id"},{flags:"--session",argument:"<id>",description:"Filter by session id"},{flags:"--project",argument:"<path>",description:"Filter by project path"},{flags:"--suspect",description:"Only denials that look like false positives"},{flags:"--all",description:"Include allow entries"},{flags:"--prune-legacy",description:"Permanently delete all legacy root-level logs; nested logs are untouched"},{flags:"--dry-run",description:"With --prune-legacy, report what would be deleted and delete nothing"},{flags:"--json",description:"Output entries as JSON"},cn()],examples:["cc-safety-net logs --id 3fa9c2d1a70e8b42","cc-safety-net logs --agent claude-code","cc-safety-net logs --project . --since 7","cc-safety-net logs --suspect --since 7","cc-safety-net logs --json","cc-safety-net logs --prune-legacy --dry-run","cc-safety-net logs --prune-legacy"]};var Hr={name:"policy",description:"Check and apply project or user policy proposals",usage:"policy <subcommand>",subcommands:[{usage:"check <file>",description:"Validate a policy proposal and print its diff"},{usage:"apply <file>",description:"Apply a proposal after confirming in a terminal"}],options:[{flags:"-g, --global",description:"Use the user-scope policy instead of the project one"},cn()],examples:["cc-safety-net policy check proposal.json","cc-safety-net policy apply proposal.json","cc-safety-net policy apply proposal.json --global"]};var os=[{flags:"--ref",argument:"<ref>",description:"Use a branch, tag, or commit"},{flags:"--only",argument:"<rulebook...>",description:"Add only these repository rulebooks"},{flags:"-g, --global",description:"Use user-scope rule config"},cn()],ss=["cc-safety-net rule add project-rules","cc-safety-net rule add acme/safety-rules","cc-safety-net rule add acme/safety-rules --only aws gcloud","cc-safety-net rule add acme/safety-rules --ref v2 --only aws","cc-safety-net rule add --only terraform aws"],Ut={name:"rule",description:"Manage CC Safety Net rule config and rulebook sources",usage:"rule <subcommand>",subcommands:[{usage:"init [--example]",description:"Create inert rule config"},{usage:"add [source] [--ref <ref>] [--only <rulebook...>]",description:"Add rulebook sources and sync"},{usage:"remove <source>",description:"Remove a rulebook source and sync"},{usage:"update [source]",description:"Re-fetch and vendor remote rulebooks"},{usage:"sync",description:"Deprecated: migrate lock and cache leftovers"},{usage:"list",description:"List active rulebooks"},{usage:"wrapper add <command>",description:"Trust a transparent command wrapper"},{usage:"wrapper remove <command>",description:"Remove a transparent command wrapper"},{usage:"wrapper list",description:"List transparent command wrappers"},{usage:"tool add <name...> [--cwd-arg <name> | --no-cwd-arg] [--command-arg <name>] [--project]",description:"Analyze community shell tools (user scope by default)"},{usage:"tool remove <name...> [--project]",description:"Stop analyzing declared tools"},{usage:"tool list",description:"List declared command tools in both scopes"},{usage:"migrate [--cleanup]",description:"Migrate legacy inline rules"},{usage:"doc",description:"Print the rulebook authoring guide"},{usage:"verify",description:"Validate rule config files"}],options:[{flags:"-g, --global",description:"Use user-scope rule config"},{flags:"--cleanup",description:"Delete legacy files after rule migrate verifies them"},{flags:"--delete-source",description:"Delete clean local source directory on remove"},{flags:"--example",description:"Create an inactive example rulebook with rule init"},{flags:"--project",description:"Use project-scope rule config with rule tool"},{flags:"--cwd-arg",argument:"<name>",description:"Name the working-directory argument with rule tool add"},{flags:"--no-cwd-arg",description:"Read no working-directory argument with rule tool add, for a remote tool"},{flags:"--command-arg",argument:"<name>",description:"Name the argument that holds the command with rule tool add"},...os.slice(0,2),cn()],examples:["cc-safety-net rule init","cc-safety-net rule init --example","cc-safety-net rule wrapper add rtk","cc-safety-net rule tool add ops_bash","cc-safety-net rule tool add ops_run_background --cwd-arg cwd --project","cc-safety-net rule tool add phone_shell --no-cwd-arg","cc-safety-net rule tool add ctx_execute --command-arg code",...ss,"cc-safety-net rule update","cc-safety-net rule migrate --cleanup","cc-safety-net rule verify"]};var ya={name:"status",description:"Show what the runtime is enforcing right now",usage:"status",options:[cn()],examples:["cc-safety-net status"]};var va={name:"statusline",description:"Print status line with mode indicators for shell integration",usage:"statusline --claude-code",options:[{flags:"-cc, --claude-code",description:"Print status line for Claude Code"},cn()],examples:["cc-safety-net statusline -cc","cc-safety-net statusline --claude-code"]};var is=[ya,oa,ha,sa,Ut,Hr,ma,ga,fa,ua,ia,va];function Mr(O){let j=O.toLowerCase();return is.find((q)=>q.name.toLowerCase()===j||q.aliases?.some((X)=>X.toLowerCase()===j))}import{existsSync as Py}from"node:fs";import{basename as Bm}from"node:path";function Ur(O,j=7,q=z(O)){let X=Date.now()-j*24*60*60*1000,ne=[],te=new Set,le=0,ce,de,ke,xe;if(q)Q(O,q);let Re={count:0},Ee=q?Jn(q,Re):[];for(let Le of Ee)for(let Ne of Mt(Le,Re)){if(Ne.decision==="allow")continue;let je=new Date(Ne.ts).getTime();if(je>=X){if(le++,te.add(Ne.sessionId??Bm(Le,".jsonl")),de===void 0||je<=de)ce=Ne.ts,de=je;if(xe===void 0||je>xe)ke=Ne.ts,xe=je;Gm(ne,Ne,je)}}let $e=ne.map((Le)=>({timestamp:Le.ts,command:Le.command,reason:Le.reason,relativeTime:Yi(new Date(Le.ts))}));return{totalBlocked:le,sessionCount:te.size,recentEntries:$e,oldestEntry:ce,newestEntry:ke,unreadable:Re.count}}function Gm(O,j,q){let X=O.findIndex((ne)=>q>new Date(ne.ts).getTime());if(X===-1){if(O.length<3)O.push(j);return}if(O.splice(X,0,j),O.length>3)O.pop()}import{dirname as nf}from"node:path";import{dirname as qm,join as Vm,resolve as Wm}from"node:path";var zm="config.json";function bn(O,j,q,X){S(Jm(O),`${JSON.stringify(j,null,2)}
`,q,X)}function Jm(O){return typeof O==="string"?pe(O):O}function ls(O){return{errors:be(Ym(O),": "," "),ruleNames:new Set(Ze(O).map((j)=>j.toLowerCase()))}}var Km="must match pattern (letters, numbers, hyphens, underscores; max 64 chars)",ba="must match pattern (letters, numbers, hyphens, underscores)";function Ym(O){if(!e(O))return[t([],"Config must be an object")];return[...O.version===1?[]:[t(["version"],"must be 1")],...Zm(O.rules)]}function Zm(O){if(O===void 0)return[];if(!Array.isArray(O))return[t(["rules"],"must be an array")];return[...O.flatMap((j,q)=>e(j)?Qm(j,["rules",q]):[t(["rules",q],"must be an object")]),...Ke(O)]}function Qm(O,j){return[...as(O.name,[...j,"name"],"required string",g,Km),...as(O.command,[...j,"command"],"required string",_,ba),...O.subcommand===void 0?[]:as(O.subcommand,[...j,"subcommand"],"must be a string if provided",_,ba),...Xm(O.block_args,[...j,"block_args"]),...ef(O.reason,[...j,"reason"]),...O.intent===void 0||Ge(O.intent)?[]:[t([...j,"intent"],He)]]}function as(O,j,q,X,ne){if(typeof O!=="string")return[t(j,q)];return X.test(O)?[]:[t(j,ne)]}function Xm(O,j){if(!Array.isArray(O))return[t(j,"required array")];if(O.length===0)return[t(j,"must have at least one element")];return O.flatMap((q,X)=>{if(typeof q!=="string")return[t([...j,X],"must be a string")];return q===""?[t([...j,X],"must not be empty")]:[]})}function ef(O,j){if(typeof O!=="string")return[t(j,"required string")];if(O==="")return[t(j,"must not be empty")];return O.length>L?[t(j,`must be at most ${L} characters`)]:[]}function wa(O){let j=ka(O);if(!j.ok)return j.result;return ls(j.parsed)}function ka(O){let j=(q)=>({ok:!1,result:{errors:[q],ruleNames:new Set}});try{let q=typeof O==="string"?pe(O):O,X=s(q);if(X===null)return j(`File not found: ${q.path}`);if(!X.trim())return j("Config file is empty");return{ok:!0,parsed:JSON.parse(X)}}catch(q){if(q instanceof SyntaxError)return j("Invalid JSON");return j(q instanceof Error?q.message:String(q))}}function Bt(O){return Wm(O,".safety-net.json")}function Gt(O){let j=ka(O);if(!j.ok)return j.result;let q=ht(j.parsed);return{errors:q.errors,ruleNames:q.sources}}function qt(O,j={}){return Vm(qm(me(O,j)),zm)}function Ca(O,j,q){let X;try{if(s(j)===null)return{path:O,exists:!1,valid:!1,ruleCount:0};X=Gt(j),X.errors.push(...ie(O,q))}catch(ne){if(!(ne instanceof o))throw ne;X={errors:[ne.message],ruleNames:new Set}}return{path:O,exists:!0,valid:X.errors.length===0,ruleCount:X.ruleNames.size,...X.errors.length>0?{errors:X.errors}:{}}}function tf(O,j){return{source:j,name:O.name,command:O.command,subcommand:O.subcommand,blockArgs:[...O.block_args],reason:O.reason}}function xa(O,j){let q=ge(O),X=G(j),ne=nf(q),te=J(O,{cwd:j,userConfigPath:q,projectConfigPath:X,userConfigDir:ne}),le=oe(O,{cwd:j,userConfigPath:q,projectConfigPath:X,userConfigDir:ne}),ce=new Map(te.rulebooks.flatMap((de)=>de.rules.map((ke)=>[ke,de.source])));return{userConfig:Ca(q,le.userConfigTarget,le.userScope),projectConfig:Ca(X,le.projectConfigTarget,le.projectScope),effectiveRules:te.rules.map((de)=>tf(de,ce.get(de.name)??"project"))}}function Sa(O){let j=(q,X,ne="off")=>({name:q.name,value:Te(q,O.env),isSet:Rt(q,O.env),legacyName:q.legacyName,legacyValue:q.legacyName?O.env.get(q.legacyName):void 0,legacyIsSet:q.legacyName?O.env.get(q.legacyName)!==void 0:void 0,description:X,defaultBehavior:ne});return[j(r.level,"Safety level preset: standard, strict, or paranoid","standard"),j(r.strict,"Legacy; equivalent to safety.overrides.fail_closed","permissive"),j(r.paranoid,"Legacy; equivalent to safety.overrides.paranoid_rm and paranoid_interpreters"),j(r.paranoidRm,"Legacy; equivalent to safety.overrides.paranoid_rm"),j(r.paranoidInterpreters,"Legacy; equivalent to safety.overrides.paranoid_interpreters"),j(r.worktree,"Allow local git discards in linked worktrees"),j(r.debug,"Print diagnostic messages to stderr"),j(r.auditScope,"Command decisions recorded: all, or blocked (privacy-minimizing, denials only)","all"),j(r.projectTightenOnly,"Ignore project policy settings that weaken the user policy"),j(r.blockOnHookFailure,"Block a tool call when CC Safety Net fails before reaching a verdict","off (allow and report on stderr)"),{name:"CC_SAFETY_NET_HOME",value:O.env.get("CC_SAFETY_NET_HOME"),isSet:O.env.get("CC_SAFETY_NET_HOME")!==void 0,description:"Override user-scope config/cache directory",defaultBehavior:"~/.cc-safety-net"}]}var Pa={error:0,warning:1,info:2},rf=["policy","config","audit"];function of(O){return O.map((j)=>{if(j==="ownership")return"is not owned by the current user";if(j==="permissions")return"has unsafe permissions";if(j==="symlink")return"is a symbolic link";return"is not a directory"}).join(" and ")}function Ra(O){let j=[];if(O.hooks.length>0&&O.hooks.every((ne)=>!ne.configured))j.push({checkId:"integration.none-configured",severity:"error",title:"No integration configured",detail:"CC Safety Net is not connected to any supported coding-agent integration.",fixHint:"Run `cc-safety-net install` and configure at least one integration."});for(let ne of O.hooks){if(ne.inspectionStatus!=="failed")continue;let te=un(ne.platform);j.push({checkId:"integration.inspection-failed",severity:"error",title:`${te} inspection failed`,detail:`Doctor could not verify the ${te} integration configuration.`,fixHint:`Correct the reported ${te} configuration error, then run \`cc-safety-net doctor\` again.`,integration:ne.platform})}for(let ne of["user","project"]){let te=O[`${ne}Config`];if(!te.exists||te.valid)continue;j.push({checkId:`config.${ne}-invalid`,severity:"error",title:`${ne==="user"?"User":"Project"} configuration is invalid`,detail:`Doctor could not load a valid ${ne} rules configuration.`,fixHint:"Run `cc-safety-net rule verify`, correct the reported error, then rerun doctor.",path:te.path})}if(O.configState.state==="degraded")j.push({checkId:"config.runtime-degraded",severity:"warning",title:"Runtime is enforcing a fallback configuration",detail:`The rejected candidate configuration is not active: ${O.configState.reason}`,fixHint:"Fix the file named in the reason, or run `cc-safety-net rule update` to vendor a remote source, then rerun doctor."});if(O.v2Leftovers?.length)j.push({checkId:"config.v2-leftovers",severity:"info",title:"Rulebook lock and cache leftovers detected",detail:`Files an earlier version left behind are no longer read: ${O.v2Leftovers.join(", ")}.`,fixHint:"Run `cc-safety-net rule sync` (add `--global` for user scope) to migrate them, then rerun doctor."});if(O.legacyConfigs?.length)j.push({checkId:"config.legacy-ignored",severity:"warning",title:"Legacy inline rule configs are ignored",detail:`CC Safety Net no longer loads these files, so their rules enforce nothing: ${O.legacyConfigs.join(", ")}.`,fixHint:"Run `cc-safety-net rule migrate` to convert them (add `--cleanup` to delete each file once it is converted), then rerun doctor."});let q=O.environment.find((ne)=>ne.name==="CC_SAFETY_NET_AUDIT_SCOPE");if(dt(q?.value)==="invalid")j.push({checkId:"environment.audit-scope-invalid",severity:"warning",title:"Audit scope value is invalid",detail:"CC_SAFETY_NET_AUDIT_SCOPE is not `all` or `blocked`, so allowed command decisions are not recorded.",fixHint:"Set CC_SAFETY_NET_AUDIT_SCOPE to `all` or `blocked`, then restart the integration."});for(let ne of rf)for(let te of O.posture.directories){if(te.kind!==ne||te.status!=="unsafe")continue;j.push({checkId:`posture.${ne}-directory-unsafe`,severity:"error",title:`${ne[0]?.toUpperCase()}${ne.slice(1)} directory is unsafe`,detail:`The ${ne} directory ${of(te.issues)}.`,fixHint:"Ensure this is a real directory owned by the current user with no group or other write access, then rerun doctor.",...te.path?{path:te.path}:{}})}let X=[...O.effectiveSafety.weakenedRuleOverrides].sort();if(X.length>0)j.push({checkId:"posture.rule-overrides-weaken-preset",severity:"warning",title:"Rule overrides weaken the selected preset",detail:`Explicit overrides disable rules the resolved preset would enable: ${X.join(", ")}.`,fixHint:`Remove these \`off\` overrides or set them to \`on\`: ${X.join(", ")}.`});return j.sort((ne,te)=>Pa[ne.severity]-Pa[te.severity])}function $n(){return Boolean(process.stdout.isTTY&&!process.env.NO_COLOR)}var sf=(O)=>$n()?`\x1B[32m${O}\x1B[0m`:O,af=(O)=>$n()?`\x1B[33m${O}\x1B[0m`:O,lf=(O)=>$n()?`\x1B[34m${O}\x1B[0m`:O,cf=(O)=>$n()?`\x1B[36m${O}\x1B[0m`:O,df=(O)=>$n()?`\x1B[31m${O}\x1B[0m`:O,uf=(O)=>$n()?`\x1B[2m${O}\x1B[0m`:O,pf=(O)=>$n()?`\x1B[1m${O}\x1B[0m`:O,Ue={green:sf,yellow:af,blue:lf,cyan:cf,red:df,dim:uf,bold:pf},mf="\x1B[0m",ff=[39,82,198,226,208,51,196,46,201,214,93,154,220,27,49,190,200,33,129,227,45,160,63,118,123,202];function gf(O){let j=O;return()=>(j=(j*1664525+1013904223)%4294967296,j/4294967296)}function hf(O){let j=[...ff],q=gf(O);for(let X=j.length-1;X>0;X--){let ne=Math.floor(q()*(X+1)),te=j[X];j[X]=j[ne],j[ne]=te}return j}function yf(O,j=0){if(!$n())return"";let q=hf(j);return`\x1B[38;5;${q[O%q.length]}m`}function Ea(O,j,q=0){if(!$n())return`"${O}"`;return`${yf(j,q)}"${O}"${mf}`}function Br(O){return O==="default"?"built-in default":`${O} policy`}var vf=new RegExp("\x1B\\[[0-9;]*m","g"),cs=(O)=>O.replace(vf,"").length;function Kn(O){let j=(O.headers??O.rows[0]??[]).map((le,ce)=>{let de=Math.max(...O.rows.map((ke)=>cs(ke[ce]??"")));return Math.max(cs(le),de)}),q=(le,ce)=>le+" ".repeat(Math.max(0,ce-cs(le))),X=(le,ce)=>ce[0]+j.map((de)=>le.repeat(de+2)).join(ce[1])+ce[2],ne=(le)=>`│ ${le.map((ce,de)=>q(ce,j[de]??0)).join(" │ ")} │`,te=O.headers?[`   ${ne(O.headers)}`,`   ${X("─",["├","┼","┤"])}`]:[];return[`   ${X("─",["┌","┬","┐"])}`,...te,...O.rows.map((le)=>`   ${ne(le)}`),`   ${X("─",["└","┴","┘"])}`].join(`
`)}function Ia(O){let j=[],q=[];for(let X of O){let ne=un(X.platform);for(let te of X.errors??[]){if(X.configured){j.push(`   Warning (${ne}): ${te}`);continue}q.push(Ue.red(`   Error (${ne}): ${te}`))}}return["Hook Integration",bf(O),...j,...q].join(`
`)}function bf(O){let j=["Platform","Discovery","Configuration","Inspection"],q=O.map((X)=>{let ne=un(X.platform);if(X.inspectionStatus==="not-inspected"){let de=Ue.dim("Not inspected");return[ne,de,de,de]}let te=X.detected?Ue.green("Detected"):X.inspectionStatus==="failed"?Ue.red("Unknown"):Ue.dim("Not detected"),le=X.configured?Ue.green("Configured"):X.detected?Ue.yellow("Not configured"):X.inspectionStatus==="failed"?Ue.red("Unknown"):Ue.dim("Not applicable"),ce=X.inspectionStatus==="verified"?Ue.green("Verified"):X.inspectionStatus==="failed"?Ue.red("Failed"):Ue.dim("Not applicable");return[ne,te,le,ce]});return Kn({headers:j,rows:q})}function Aa(O){let q=["Guard Engine Verification",`   Synthetic self-test: ${O.failed>0?Ue.red(`${O.passed}/${O.total} FAIL`):Ue.green(`${O.passed}/${O.total} passed`)}`],X=O.results.filter((ne)=>!ne.passed);if(X.length>0){q.push(""),q.push(Ue.red("   Failures:"));for(let ne of X)q.push(Ue.red(`   • ${ne.description}`)),q.push(Ue.red(`     expected ${ne.expected}, got ${ne.actual}`))}return q.join(`
`)}function wf(O){let j=["Source","Name","Command","Block Args"],q=O.map((X)=>[X.source,X.name,X.subcommand?`${X.command} ${X.subcommand}`:X.command,X.blockArgs.join(", ")]);return Kn({headers:j,rows:q})}function _a(O){return["Configuration",kf(O.userConfig,O.projectConfig),"",...O.effectiveRules.length?[`   Effective rules (${O.effectiveRules.length} total):`,wf(O.effectiveRules)]:["   Effective rules: (none - using built-in rules only)"]].join(`
`)}function kf(O,j){let q=["Scope","Status"],X=(te)=>{if(!te.exists)return Ue.dim("N/A");if(!te.valid)return Ue.red(`Invalid (${te.errors?.[0]??"unknown error"})`);return Ue.green("Configured")},ne=[["User",X(O)],["Project",X(j)]];return Kn({headers:q,rows:ne})}function Ta(O){return`Environment
${Cf(O)}`}function $a(O){let j=O.effectiveSafety.policyScopes,q=["Effective Safety",`   Selected preset: ${O.effectiveSafety.selectedPreset}${j?` (${Br(j.levelScope)})`:""}`,`   Effective: ${O.effectiveSafety.level}`];for(let X of ee){let ne=O.effectiveSafety.capabilities[X],te=ne.enabled?Ue.green("ON"):Ue.dim("OFF"),le=ne.sources.length>0?` (${ne.sources.join(", ")})`:"";q.push(`   ${X}: ${te} via ${ne.source}${le}`)}if(j&&j.weakenings.length>0){q.push(`   Project policy deltas${j.weakeningsIgnored?" (ignored)":""}:`);for(let X of j.weakenings)q.push(`      ${X}`)}q.push(`   Stored rule customizations: ${O.effectiveSafety.ruleCounts.stored}`),q.push(`   Effective rule customizations: ${O.effectiveSafety.ruleCounts.effective}`);for(let[X,ne]of Object.entries(O.effectiveSafety.ruleOverrides))q.push(`   ${X}: ${ne}`);return q.join(`
`)}function Oa(O){let j=["Findings"];if(O.length===0)return j.push("   No findings from inspected doctor facts."),j.join(`
`);for(let q of O){let X=`[${q.severity.toUpperCase()}] ${q.checkId}: ${fn(q.title)}`,ne=q.severity==="error"?Ue.red:q.severity==="warning"?Ue.yellow:Ue.blue;if(j.push(`   ${ne(X)}`),j.push(`      ${fn(q.detail)}`),q.path)j.push(`      Path: ${fn(q.path)}`);if(q.fixHint)j.push(`      Fix: ${fn(q.fixHint)}`)}return j.join(`
`)}function Cf(O){let j=["Variable","Status","Legacy"],q=O.map((X)=>{let ne=X.isSet?Ue.green("✓"):Ue.dim("✗"),te=X.legacyName&&X.legacyIsSet?`${X.legacyName} ${Ue.green("✓")}`:X.legacyName??"";return[X.name,ne,te]});return Kn({headers:j,rows:q})}function Da(O){let j=[];if(O.totalBlocked===0)j.push("Recent Activity"),j.push("   No blocked commands in the last 7 days"),j.push("   Tip: This is normal for new installations");else j.push(`Recent Activity · last 7 days (${O.totalBlocked} blocked / ${O.sessionCount} sessions)`),j.push(xf(O.recentEntries));if(O.unreadable>0)j.push(`   Warning: ${O.unreadable} audit log ${O.unreadable===1?"source":"sources"} could not be read; this summary is incomplete`);return j.join(`
`)}function xf(O){let j=["Time","Command"],q=O.map((X)=>{let ne=fn(X.command.replace(/\r\n|\r|\n/g," ↵ ").replace(/\t/g," ")),te=ne.length>40?`${ne.slice(0,37)}...`:ne;return[X.relativeTime,te]});return Kn({headers:j,rows:q})}function Na(O){let j=(q)=>`Update Check
${Kn({rows:q})}`;if(O.error)return j([["Status",`${Ue.yellow("⚠")} Error`],["Installed",O.currentVersion],["Error",Ue.dim(O.error)]]);if(O.latestVersion===null)return j([["Status",Ue.dim("Skipped")],["Installed",O.currentVersion]]);if(!O.updateAvailable)return j([["Status",`${Ue.green("✓")} Up to date`],["Version",O.currentVersion]]);return[j([["Status",`${Ue.yellow("⚠")} Update Available`],["Current",O.currentVersion],["Latest",Ue.green(O.latestVersion)]]),"","   Run: bunx cc-safety-net@latest doctor","   Or:  npx cc-safety-net@latest doctor"].join(`
`)}function La(O){let j=(X)=>X??Ue.dim("not found"),q=[["cc-safety-net",O.version],...Fr.map((X)=>[un(X),j(O.versions[X])]),["Node.js",j(O.nodeVersion)],["npm",j(O.npmVersion)],["Bun",j(O.bunVersion)],["Platform",O.platform]];return`System Info
${Kn({headers:["Component","Version"],rows:q})}`}function ja(O){if(O.findings.length===0)return Ue.green(`
No findings from inspected doctor facts.`);let j={error:O.findings.filter((te)=>te.severity==="error").length,warning:O.findings.filter((te)=>te.severity==="warning").length,info:O.findings.filter((te)=>te.severity==="info").length},q=["error","warning","info"].filter((te)=>j[te]>0).map((te)=>`${j[te]} ${te}`),X=O.findings.length===1?"finding":"findings",ne=`
${O.findings.length} ${X}: ${q.join(", ")}.`;if(j.error>0)return Ue.red(ne);if(j.warning>0)return Ue.yellow(ne);return Ue.blue(ne)}import{lstatSync as Sf}from"node:fs";import{dirname as ds}from"node:path";function us(O,j){try{let q=Sf(j);if(q.isSymbolicLink())return{kind:O,path:j,status:"unsafe",issues:["symlink"]};if(!q.isDirectory())return{kind:O,path:j,status:"unsafe",issues:["not-directory"]};if(process.platform==="win32"||typeof process.getuid!=="function")return{kind:O,path:j,status:"unknown",issues:[]};let X=[...q.uid!==process.getuid()?["ownership"]:[],...(q.mode&18)!==0?["permissions"]:[]];return{kind:O,path:j,status:X.length>0?"unsafe":"safe",issues:X}}catch(q){if(typeof q==="object"&&q!==null&&"code"in q&&q.code==="ENOENT")return{kind:O,path:j,status:"not-applicable",issues:[]};return{kind:O,path:j,status:"unknown",issues:[]}}}function Fa(O,j){let q=z(O);return{directories:[us("policy",ds(ds(j))),us("config",ds(j)),...q?[us("audit",q)]:[{kind:"audit",status:"unknown",issues:[]}]]}}import{spawn as Pf}from"node:child_process";import{existsSync as Ha,statSync as Rf}from"node:fs";import{delimiter as Ba,extname as Ef,join as Ga}from"node:path";import{stripVTControlCharacters as Ma}from"node:util";var qa="2.14.0",If=5000,Af="_CC_SAFETY_NET_TEST_SPAWN_PLATFORM";function dn(){return qa}function ps(O,j){let q=O[j];if(q)return q;let X=Object.keys(O).find((ne)=>ne.toLowerCase()===j.toLowerCase()&&!!O[ne]);return X?O[X]:q}function _f(O){return(ps(O,"PATHEXT")||".COM;.EXE;.BAT;.CMD").split(";").filter((j)=>j.length>0)}function Va(O,j){let q=Ef(O)?[O]:[..._f(j).map((X)=>`${O}${X}`),O];if(O.includes("/")||O.includes("\\"))return q.find((X)=>Ha(X));return(ps(j,"PATH")??"").split(Ba).flatMap((X)=>q.map((ne)=>Ga(X,ne))).find((X)=>Ha(X))}function Wa(O){return O[Af]==="win32"?"win32":process.platform}var Gr=(O,j)=>(j.PATH??"").split(Ba).some((q)=>{if(q.length===0)return!1;try{let X=Rf(Ga(q,O));return X.isFile()&&(X.mode&73)!==0}catch{return!1}});function za(O,j){return Wa(j)==="win32"?Va(O,j)!==void 0:Gr(O,j)}function Ua(O){if(!/[\s"&|<>^]/.test(O))return O;return`"${O.replace(/"/g,'""')}"`}function Yn(O,j){let[q,...X]=O;if(!q||Wa(j)!=="win32")return{cmd:q??"",args:X};let ne=Va(q,j)??q;if(!/\.(?:bat|cmd)$/i.test(ne))return{cmd:ne,args:X};return{cmd:ps(j,"COMSPEC")??"cmd.exe",args:["/d","/s","/c",`"${["call",Ua(ne),...X.map(Ua)].join(" ")}"`],windowsVerbatimArguments:!0}}var Vt=async(O,j=If)=>{let q=await Tf(O,{timeoutMs:j});if(q.code!==0)return null;return Ma(q.stdout).trim()||Ma(q.stderr).trim()||null};function Tf(O,j){let[q,...X]=O;if(!q)return Promise.resolve({code:null,stdout:"",stderr:""});return new Promise((ne)=>{try{let te=Yn([q,...X],process.env),le=Pf(te.cmd,te.args,{stdio:["ignore","pipe","pipe"],windowsVerbatimArguments:te.windowsVerbatimArguments}),ce=!1,de="",ke="";le.stdout.on("data",(Ee)=>{de+=Ee.toString()}),le.stderr.on("data",(Ee)=>{ke+=Ee.toString()});let xe=(Ee)=>{if(ce)return;ce=!0,clearTimeout(Re),ne(Ee)},Re=setTimeout(()=>{le.kill(),xe({code:null,stdout:de,stderr:ke})},j.timeoutMs);le.on("close",(Ee)=>{xe({code:Ee,stdout:de,stderr:ke})}),le.on("error",()=>{xe({code:null,stdout:de,stderr:ke})})}catch{ne({code:null,stdout:"",stderr:""})}})}function dr(O){if(!O)return null;let j=/Claude Code\s+(\d+\.\d+\.\d+)/i.exec(O);if(j)return j[1]??null;let q=/v?(\d+\.\d+\.\d+(?:-[a-zA-Z0-9.]+)?)/i.exec(O);if(q)return q[1]??null;return O.split(`
`)[0]?.trim()||null}async function qr(O,j=Vt,q=process.cwd()){let X=Promise.all(Tn.map(async(Re)=>[Re.id,dr(await j([...Re.probeCommand]))??(Re.id==="deepseek-harness"?dr(await j([...la])):null)])),[ne,te,le,ce,de,ke,xe]=await Promise.all([X,X.then(async(Re)=>{let Ee=Re.find(([Ne])=>Ne==="opencode")?.[1];if(!Ee?.startsWith("2.")||!O(Ee))return null;let $e=["--param",`location[directory]=${q}`],Le=["opencode","api","integration.list",...$e];return await j(Le,30000),j(["opencode","api","plugin.list",...$e],30000)}),j(["codex","plugin","list","--marketplace","cc-marketplace"],30000),j(["amp","plugins","list"],30000),j(["node","--version"]),j(["npm","--version"]),j(["bun","--version"])]);return{version:qa,versions:Object.fromEntries(ne),codexPluginListOutput:le,ampPluginListOutput:ce,openCodePluginListOutput:te,nodeVersion:dr(de),npmVersion:dr(ke),bunVersion:dr(xe),platform:`${process.platform} ${process.arch}`}}function ms(O,j){if(j==="dev")return!1;let q=O.split(".").map(Number),X=j.split(".").map(Number),[ne=0,te=0,le=0]=q,[ce=0,de=0,ke=0]=X;if(ne!==ce)return ne>ce;if(te!==de)return te>de;return le>ke}async function Fn(){let O=dn(),j=new AbortController,q=setTimeout(()=>j.abort(),3000);try{let X=await fetch("https://registry.npmjs.org/cc-safety-net/latest",{signal:j.signal});if(!X.ok)return{currentVersion:O,latestVersion:null,updateAvailable:!1,error:`npm registry returned ${X.status}`};let ne=await X.json(),te=ms(ne.version,O);return{currentVersion:O,latestVersion:ne.version,updateAvailable:te}}catch(X){return{currentVersion:O,latestVersion:null,updateAvailable:!1,error:X instanceof Error?X.message:"Network error"}}finally{clearTimeout(q)}}import*as nl from"node:readline";var Za=(O)=>`\x1B[${O}B`,$f=(O)=>`\x1B[${O}A`;var Ja=["░","▒","▓","╱","╲","┃","━","┏","┓","┗","┛","╋"];function Of(O){return new Promise((j)=>setTimeout(j,O))}function Df(O,j,q){if(!q)return j(O);if(q.aborted)return Promise.resolve();return new Promise((X,ne)=>{let te=()=>q.removeEventListener("abort",le),le=()=>{te(),X()};q.addEventListener("abort",le,{once:!0}),j(O).then(()=>{te(),X()},(ce)=>{te(),ne(ce)})})}function Vr(O){return Math.max(0,Math.min(1,O))}function Wt(O){return Math.max(0,Math.min(255,Math.round(O)))}function fs(O){return O<=0.0031308?12.92*O:1.055*O**0.4166666666666667-0.055}function Nf(O,j,q){let X=q*Math.PI/180,ne=j*Math.cos(X),te=j*Math.sin(X),le=(O+0.3963377774*ne+0.2158037573*te)**3,ce=(O-0.1055613458*ne-0.0638541728*te)**3,de=(O-0.0894841775*ne-1.291485548*te)**3;return{blue:Wt(fs(Vr(-0.0041960863*le-0.7034186147*ce+1.707614701*de))*255),green:Wt(fs(Vr(-1.2684380046*le+2.6097574011*ce-0.3413193965*de))*255),red:Wt(fs(Vr(4.0767416621*le-3.3077115913*ce+0.2309699292*de))*255)}}function gs(O,j){let q=(j*O*180/Math.PI%360+360)%360;return Nf(0.72,0.15,q)}function Qa(O,j=0.1){let q=gs(j,O);return`\x1B[38;2;${q.red};${q.green};${q.blue}m`}function Lf(O,j){return{blue:Wt(O.blue+(255-O.blue)*j),green:Wt(O.green+(255-O.green)*j),red:Wt(O.red+(255-O.red)*j)}}function Xa(O,j,q){let X=Math.imul(O+2654435769,2246822507)^Math.imul(j+3266489909,668265263)^Math.imul(q+374761393,2654435761),ne=X^X>>>15,te=Math.imul(ne,739982445),le=te^te>>>12,ce=Math.imul(le,695872825);return((ce^ce>>>15)>>>0)/4294967296}function jf(O,j,q){let X=Math.floor(Xa(O,j,q)*Ja.length);return Ja[X]??"░"}function Ka(O){let j=Vr(O);return j*j*j*(j*(j*6-15)+10)}function Ff(O){if(O.length===0)return"";let j=[],q=!1,X="";for(let ne of O){let te=`${ne.red};${ne.green};${ne.blue}`;if(ne.bold!==q)j.push(ne.bold?"\x1B[1m":"\x1B[22m"),q=ne.bold;if(te!==X)j.push(`\x1B[38;2;${te}m`),X=te;j.push(ne.character)}return`${j.join("")}\x1B[22m\x1B[39m`}function Hf(O,j,q,X,ne){return O.map((te,le)=>({...gs(q,X+j+le/ne),bold:!1,character:te}))}function Mf(O,j,q,X,ne,te,le,ce){let de=Math.max(1,X*0.75),ke=Math.min(1,q/de),xe=ne*Ka(ke),Re=Math.max(0,(q-de)/Math.max(1,X-de)),Ee=(1-Ka(q/X))*ce*2,$e=0.35*Math.max(0,1-Re*2),Le=ke>=1,Ne=Math.min(O.length,Math.ceil(xe+2+1));return O.slice(0,Ne).map((je,Ve)=>{let Fe=gs(te,le+j+Ve/ce+Ee),nn=Ve+Xa(j,Ve,7919)*2-1;if(nn>xe+2)return{...Fe,bold:!1,character:" "};let tn=xe-nn,en=0.8*Math.exp(-(tn*tn)/12.5),on=Math.min(0.9,en+$e),_n=!Le&&nn>xe-4;return{...Lf(Fe,on),bold:on>0.3,character:_n?jf(j,Ve,q):je}})}function Ya(O){return`\x1B[?2026h${O.map((j,q)=>`\x1B8${q>0?Za(q):""}${Ff(j)}`).join("")}\x1B[?2026l`}async function hs(O,j={}){if(!O)return;let q=j.output??process.stdout,X=j.sleep??Of,ne=j.seed??0,te=O.split(`
`).map((xe)=>Array.from(xe)),le=Math.max(...te.map((xe)=>xe.length)),ce=12000*te.filter((xe)=>xe.length>0).length/40,de=le>0?Math.max(1,Math.ceil(ce/16.666666666666668)):0,ke=de>0?ce/de:0;q.write(`\x1B[?25l${te.length>1?`${`
`.repeat(te.length-1)}${$f(te.length-1)}`:""}\x1B7`);try{for(let xe=1;xe<=de;xe+=1){if(j.signal?.aborted)break;q.write(Ya(te.map((Re,Ee)=>Mf(Re,Ee,xe,de,le,0.1,ne,3)))),await Df(ke,X,j.signal)}}finally{if(q.write(Ya(te.map((xe,Re)=>Hf(xe,Re,0.1,ne,3)))),q.write("\x1B8"),te.length>1)q.write(Za(te.length-1));q.write(`
\x1B[0m\x1B[?25h`)}}var el=["┏━┛┏━┛  ┏━┛┏━┃┏━┛┏━┛━┏┛┃ ┃  ┏━ ┏━┛━┏┛","┃  ┃    ━━┃┏━┃┏━┛┏━┛ ┃ ━┏┛  ┃ ┃┏━┛ ┃ ","━━┛━━┛  ━━┛┛ ┛┛  ━━┛ ┛  ┛   ┛ ┛━━┛ ┛ "].join(`
`);function Uf(O){return Boolean(O.isTTY)}async function ur(O={}){let j=O.output??process.stdout;if(!Uf(j))return;let q=O.input??process.stdin,X={output:j,seed:O.seed??Math.random()*8192,sleep:O.sleep};if(!q.isTTY||typeof q.setRawMode!=="function"){await hs(el,X);return}let ne=new AbortController,te=q.readableFlowing===!0,le=q.isRaw===!0,ce=!1,de=(ke,xe)=>{if(xe.ctrl&&xe.name==="c")ce=!0;if(ce||xe.name==="return"||xe.name==="enter")ne.abort()};nl.emitKeypressEvents(q),q.on("keypress",de),q.setRawMode(!0),q.resume();try{await hs(el,{...X,signal:ne.signal})}finally{if(q.off("keypress",de),q.setRawMode(le),!te)q.pause()}if(!ce)return;if(O.onInterrupt){O.onInterrupt();return}process.kill(process.pid,"SIGINT")}import{createHash as Vf}from"node:crypto";import{existsSync as rl}from"node:fs";import{dirname as Wr,join as ol}from"node:path";import{dirname as tl,join as Bf}from"node:path";var Gf="rule.lock";function qf(O){return Bf(tl(O),Gf)}function vn(O,j){let q=j.global?j.userConfigPath??ge(O,j):j.projectConfigPath??G(j.cwd??process.cwd()),X=j.global?mt(O,j):gt(q,j.cwd??process.cwd()),ne=qf(q);return{configDir:tl(q),configPath:q,lockPath:ne,filesystemScope:X,configTarget:i(X,q),lockTarget:i(X,ne)}}var Wf="`cc-safety-net rule sync` is deprecated: rulebooks are live files that need no synchronization. This run only migrates the lock and cache an earlier version left behind.",zf="cache",Jf="rulebooks";function sl(O,j={}){let q=vn(O,j),X=i(q.filesystemScope,al(q.configDir)),ne=s(q.lockTarget);if(console.log(Wf),ne===null&&!rl(X.path))return console.log(`No v2 lock or cache leftovers found in ${Wr(q.configDir)}; nothing to migrate.`),0;let te=Xf(ne),le=m(q.configTarget);if(!le.config&&(s(q.configTarget)!==null||te.size>0))return console.error(`Cannot migrate: the rules config in ${Wr(q.configDir)} is missing or unreadable while v2 leftovers remain. Restore rule.json, then re-run rule sync.`),1;let ce=le.config?.rules??[];for(let de of ce.flatMap((ke)=>Kf(ke,te,q,X,j.global===!0)))console.log(de);return K(q.lockTarget),It(X),console.log(`Removed the v2 lock and cache under ${Wr(q.configDir)}.`),0}function il(O,j){return[...new Set([{cwd:j},{cwd:j,global:!0}].flatMap((q)=>{let X=vn(O,q);return[X.lockPath,al(X.configDir)]}))].filter((q)=>rl(q))}function Kf(O,j,q,X,ne){if(!P(O))return[];let te=H(O).name,le=i(q.filesystemScope,W(q.configDir,te)),ce=s(le);if(ce!==null&&Yf(ce,te))return[];let de=j.get(O),ke=de?Zf(de,te,X.path,q.filesystemScope):null;if(ke===null)return[`Could not migrate ${O} from the v2 cache. Run \`cc-safety-net rule update ${O}${ne?" --global":""}\` to vendor it.`];if(S(le,ke),ce!==null)return[`Restored ${O} from the v2 cache over an invalid file.`];return[`Vendored ${O} from the v2 cache.`]}function Yf(O,j){let q=De(O);return!("problem"in q)&&q.rulebook.name===j}function Zf(O,j,q,X){let ne=ol(q,Jf,`${Qf(O)}--${O.digest.replace("sha256:","").slice(0,12)}`,_e),te=s(i(X,ne));if(te===null||tg(te)!==O.digest)return null;let le=De(te);if("problem"in le||le.rulebook.name!==j)return null;return te}function al(O){return ol(Wr(O),zf)}function Qf(O){return([O.owner,O.repo,O.display_ref,O.name].every((X)=>typeof X==="string"&&X!=="")?`${O.owner}/${O.repo}#${O.display_ref}/${O.name}`:O.spec).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"rulebook"}function Xf(O){let j=O===null?null:ng(O),q=ll(j)&&Array.isArray(j.rulebooks)?j.rulebooks:[];return new Map(q.filter(eg).map((X)=>[X.spec,X]))}function eg(O){return ll(O)&&typeof O.spec==="string"&&typeof O.digest==="string"}function ll(O){return!!O&&typeof O==="object"}function ng(O){try{return JSON.parse(O)}catch{return null}}function tg(O){return`sha256:${Vf("sha256").update(O).digest("hex")}`}var cl="\r\x1B[2K",rg="\x1B[?25l",og="\x1B[39m",sg="\x1B[?25h",ig=100,ag=0.55,lg=80,dl=["⠋","⠙","⠹","⠸","⠼","⠴","⠦","⠧","⠇","⠏"];function cg(O){return new Promise((j)=>setTimeout(j,O))}async function zr(O,j={}){let q=j.output??process.stdout;if(!q.isTTY)return O;let X=j.sleep??cg,ne=!1,te=O.then((ce)=>(ne=!0,ce),(ce)=>{throw ne=!0,ce});if(await Promise.race([te.then(()=>!0),X(ig).then(()=>!1)]))return te;q.write(rg);try{for(let ce=0;!ne;ce+=1)q.write(`${cl}${Qa(ce*ag)}${dl[ce%dl.length]}${og} ${j.loadingMessage??"Loading…"}`),await Promise.race([te,X(lg)]);return await te}finally{q.write(`${cl}${sg}`)}}async function pr(O,j,q,X={}){let ne=j();if(O)await q();if(O&&ne.ready)await zr(ne.ready,X);return ne.finish()}import{stripVTControlCharacters as dg}from"node:util";var Jr="amp plugins list",ug=/^\s*[✓✗]\s+cc-safety-net(?:\.ts)?\s+\(User Plugins\)\s+(\S+)\s*$/;function ul(O){if(!O.ampPluginListOutput)return{platform:"amp",status:"n/a"};let j=dg(O.ampPluginListOutput).split(`
`).map((q)=>ug.exec(q)?.[1]).find((q)=>q!==void 0);if(!j)return{platform:"amp",status:"n/a"};if(j!=="active")return{platform:"amp",status:"disabled",method:Jr,configPath:Jr,errors:[`Amp personal plugin cc-safety-net is ${j}; run "plugins: reload" in Amp or reinstall with install --amp`]};return{platform:"amp",status:"configured",method:Jr,configPath:Jr}}import{join as ys}from"node:path";import{isAbsolute as wS,join as yg}from"node:path";function Kr(O){return yg(O,".gemini","config","hooks.json")}var mr="cc-safety-net",vg=/cc-safety-net(?:\.js)?\s+hook\s+(?:[^\s]+\s+)*(?:--agy-cli|-ac)(\s|["']|$)/;function Yr(O){return ys(O,".gemini","config","plugins",mr)}function vs(O){let j=d(ys(O,".gemini","config","config.json"));return j.kind==="ok"&&j.value?.plugins?.[mr]?.enabled===!1}function bg(O){if(!e(O))return[];return Object.values(O).flatMap((j)=>{if(!e(j))return[];let q=j.PreToolUse;if(!Array.isArray(q))return[];return q.flatMap((X)=>{if(!e(X))return[];let ne=X.hooks;if(!Array.isArray(ne))return[];return ne.flatMap((te)=>{if(!e(te))return[];let le=te.command;if(typeof le!=="string"||!vg.test(le))return[];return[{command:le,enabled:j.enabled!==!1}]})})})}function pl(O,j,q){let X=U("antigravity-cli","Antigravity",O,(te)=>bg(JSON.parse(te)));if("status"in X)return X;let ne=X.value;if(q&&ne.some((te)=>te.enabled))return{platform:"antigravity-cli",status:"configured",method:j,configPath:O};if(ne.length>0)return{platform:"antigravity-cli",status:"disabled",method:j,configPath:O};return{platform:"antigravity-cli",status:"n/a",configPath:O}}function ml(O){let j=O.environment.home,q=[pl(ys(Yr(j),"hooks.json"),"plugin",!vs(j)),pl(Kr(j),"hook config",!0)];return q.find((X)=>X.status==="configured")??q.find((X)=>X.status==="disabled")??q.find((X)=>X.errors!==void 0)??q[1]}import{existsSync as wg}from"node:fs";import{join as On}from"node:path";var Zr="cc-safety-net@cc-marketplace";function Qr(O){return O.env.get("CLAUDE_CONFIG_DIR")||On(O.home,".claude")}function fl(O){return On(O.env.get("CLAUDE_CODE_PLUGIN_CACHE_DIR")||On(Qr(O),"plugins"),"installed_plugins.json")}function gl(O,j){let q=n(n(O,"plugins"),j);return Array.isArray(q)&&q.length>0}function Xr(O,j){let q=d(fl(O));return q.kind==="ok"&&gl(q.value,j)}function bs(O){return hl(fl(O),On(Qr(O),"settings.json"))}function hl(O,j){let q=d(O);if(q.kind==="unreadable")return{platform:"claude-code",status:"not-inspected"};if(q.kind==="missing")return{platform:"claude-code",status:"n/a"};if(!gl(q.value,Zr))return{platform:"claude-code",status:"n/a"};let X=d(j);if(X.kind==="unreadable")return{platform:"claude-code",status:"not-inspected"};if(!(X.kind==="ok"&&n(n(X.value,"enabledPlugins"),Zr)===!0))return{platform:"claude-code",status:"disabled",method:"plugin config",configPath:j,errors:[`${Zr} is installed but not enabled in Claude Code`]};return{platform:"claude-code",status:"configured",method:"plugin config",configPath:O}}function yl(O){let j=On(O.home,".claude"),q=On(j,"plugins","installed_plugins.json");if(hl(q,On(j,"settings.json")).status!=="configured")return;let X=d(q),ne=X.kind==="ok"?n(n(X.value,"plugins"),Zr):void 0,te=(Array.isArray(ne)?ne:[]).filter((ke)=>n(ke,"scope")==="user").map((ke)=>n(ke,"installPath")).find((ke)=>typeof ke==="string");if(!te)return;let le=On(te,".cursor-plugin","plugin.json"),ce=d(le),de=ce.kind==="ok"?n(ce.value,"hooks"):void 0;return typeof de==="string"&&wg(On(te,de))?le:void 0}function vl(O){return bs(O.environment)}var bl="Start Codex, open `/hooks`, select the cc-safety-net PreToolUse hook, and press `t` to trust it.";function wl(O){if(!O.codexPluginListOutput)return{platform:"codex",status:"n/a"};let j=O.codexPluginListOutput.split(`
`).find((q)=>q.includes("https://github.com/kenryu42/cc-safety-net.git"));if(!j)return{platform:"codex",status:"n/a"};if(!j.includes("installed,"))return{platform:"codex",status:"n/a"};if(!j.includes("installed, enabled"))return{platform:"codex",status:"disabled",method:"codex plugin list",configPath:"codex plugin list",errors:["Codex plugin line for https://github.com/kenryu42/cc-safety-net.git must contain installed, enabled."]};return{platform:"codex",status:"configured",method:"codex plugin list",configPath:"codex plugin list",errors:["Codex runs only trusted hooks, and doctor cannot check trust. Start Codex, open `/hooks`, select the cc-safety-net PreToolUse hook, and press `t` to trust it."]}}import{existsSync as ro,readdirSync as kg,readFileSync as Cg}from"node:fs";import{join as wn}from"node:path";function pn(O){let j="",q=0,X=!1,ne=!1,te=-1;while(q<O.length){let le=O[q],ce=O[q+1];if(ne){j+=le,ne=!1,q++;continue}if(le==='"'&&!X){X=!0,te=-1,j+=le,q++;continue}if(le==='"'&&X){X=!1,j+=le,q++;continue}if(le==="\\"&&X){ne=!0,j+=le,q++;continue}if(X){j+=le,q++;continue}if(le==="/"&&ce==="/"){while(q<O.length&&O[q]!==`
`)q++;continue}if(le==="/"&&ce==="*"){q+=2;while(q<O.length-1){if(O[q]==="*"&&O[q+1]==="/"){q+=2;break}q++}continue}if(le===","){te=j.length,j+=le,q++;continue}if(le==="}"||le==="]"){if(te!==-1){let de=j.slice(te+1);if(/^\s*$/.test(de))j=j.slice(0,te)+de}te=-1,j+=le,q++;continue}if(!/\s/.test(le))te=-1;j+=le,q++}return j}function Cl(O,j,q){let X=j+1,ne=!1;while(X<O.length){if(ne){ne=!1,X++;continue}if(O[X]==="\\"){ne=!0,X++;continue}if(O[X]==='"')return X+1;X++}throw Error(q)}function ks(O,j,q){let X=O[j],ne=X==="["?"]":"}",te=0,le=j;while(le<O.length){let ce=q.skipComment?.(O,le)??le;if(ce!==le){le=ce;continue}if(O[le]==='"'){le=Cl(O,le,q.stringError);continue}if(O[le]===X)te++;if(O[le]===ne){if(te--,te===0)return le}le++}throw Error(q.bracketError)}function xl(O,j){let q=O.lastIndexOf(`
`,j)+1;return/^[ \t]*/.exec(O.slice(q))?.[0]??""}function Sl(O,j){let q=j.end+(/^\s*/.exec(O.slice(j.end))?.[0].length??0);if(O[q]===","){let le=O[q+1]===`
`?q+2:q+1;return`${O.slice(0,j.start)}${O.slice(le)}`}let X=O.slice(0,j.start).search(/\s*$/)-1;if(O[X]!==",")return`${O.slice(0,j.start)}${O.slice(j.end)}`;let ne=O.lastIndexOf(`
`,X-1),te=ne!==-1&&/^\s*$/.test(O.slice(ne+1,X))?ne:X;return`${O.slice(0,te)}${O.slice(j.end)}`}function ws(O,j){if(O.startsWith("//",j)){let q=O.indexOf(`
`,j+2);return q===-1?O.length:q+1}if(O.startsWith("/*",j)){let q=O.indexOf("*/",j+2);return q===-1?O.length:q+2}return j}function kl(O,j){let q=j;while(q<O.length){if(/\s/.test(O[q]??"")){q++;continue}let X=ws(O,q);if(X===q)return q;q=X}return q}function Pl(O,j,q){let X=0,ne=0;while(ne<O.length){let te=ws(O,ne);if(te!==ne){ne=te;continue}if(O[ne]==='"'){let le=Cl(O,ne,q.stringError);if(X===1&&JSON.parse(O.slice(ne,le))===j){let ce=kl(O,le),de=kl(O,ce+1);if(O[ce]===":"&&O[de]==="[")return{start:de,end:ks(O,de,{skipComment:ws,...q})}}ne=le;continue}if(O[ne]==="{"||O[ne]==="[")X++;if(O[ne]==="}"||O[ne]==="]")X--;ne++}return}var Rn="cc-safety-net@cc-marketplace",eo=["cc-marketplace","cc-safety-net"],Rl=["_direct","copilot-safety-net"],El=["cc-marketplace","safety-net"],Il="safety-net@cc-marketplace";function no(O,j){let q=j.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`(^|[^a-z0-9-])${q}([^a-z0-9-]|$)`,"m").test(O??"")}function Al(O){return no(O,"cc-safety-net@cc-marketplace")}function _l(O){return no(O,"cc-marketplace")}function Tl(O){return no(O,"copilot-safety-net")}function $l(O){return no(O,"safety-net@cc-marketplace")}function to(O){if(!O?.includes("cc-safety-net"))return!1;return/(^|\s)hook\s+(?:[^\s]+\s+)*(--copilot-cli|-cp)(\s|$)/.test(O)}function Dl(O,j){if(!O)return null;let q=O.match(/(\d+)\.(\d+)\.(\d+)/);if(!q)return null;let X=[Number(q[1]),Number(q[2]),Number(q[3])];for(let ne=0;ne<j.length;ne++){let te=X[ne]??0,le=j[ne]??0;if(te!==le)return te>le}return!0}function xg(O){return Dl(O,[0,0,422])}function Sg(O){return Dl(O,[1,0,8])}function hr(O){return O.env.get("COPILOT_HOME")||wn(O.home,".copilot")}function Nl(O){return O.disableAllHooks!==!0&&Ll(O)}function Ll(O){return(O.hooks?.preToolUse??[]).some((q)=>{if(q.type!==void 0&&q.type!=="command")return!1;return to(q.command)||to(q.bash)||to(q.powershell)||to(q.exec&&[q.exec,...q.args??[]].join(" "))})}function fr(O){return O===void 0||typeof O==="string"}function Pg(O){return O===void 0||Array.isArray(O)&&O.every((j)=>typeof j==="string")}function Rg(O){if(!e(O))return!1;if(O.disableAllHooks!==void 0&&typeof O.disableAllHooks!=="boolean")return!1;if(O.hooks===void 0)return!0;if(!e(O.hooks))return!1;let j=O.hooks.preToolUse;if(j===void 0)return!0;return Array.isArray(j)&&j.every((q)=>e(q)&&fr(q.type)&&fr(q.command)&&fr(q.bash)&&fr(q.powershell)&&fr(q.exec)&&Pg(q.args))}function Cs(O,j){try{let q=JSON.parse(pn(Cg(O,"utf-8")));if(!Rg(q)){j?.push(`Invalid hook config ${O}: hooks.preToolUse must be an array of hook objects`);return}return q}catch(q){j?.push(`Failed to parse ${O}: ${q instanceof Error?q.message:String(q)}`);return}}function jl(O,j){try{return kg(O).filter((q)=>q.endsWith(".json")).sort((q,X)=>q.localeCompare(X))}catch(q){return j?.push(`Failed to read ${O}: ${q instanceof Error?q.message:String(q)}`),[]}}function Eg(O,j){if(!ro(O))return[];let q=[];for(let X of jl(O,j)){let ne=wn(O,X),te=Cs(ne,j);if(te&&Nl(te))q.push(ne)}return q}function gr(O,j){if(!ro(O))return;let q=Cs(O,j);if(!q)return;return{path:O,config:q}}function Ol(O,j,q,X){if(j){O.push(`GitHub Copilot CLI ${j} does not support ${q}; requires ${X}+`);return}O.push(`GitHub Copilot CLI version unavailable; skipping ${q} because it requires ${X}+`)}function Ig(O){for(let j of O){if(j?.config.disableAllHooks===!0)return j.path;if(j?.config.disableAllHooks===!1)return}return}function Ag(O,j,q,X){let ne=hr(O),te=wn(j,".github","hooks"),le=wn(ne,"hooks"),ce=wn(j,".github","copilot"),de=wn(j,".claude"),ke=Sg(q),xe=ke===!0?X:void 0,Re=[gr(wn(ce,"settings.local.json"),xe),gr(wn(ce,"settings.json"),xe),gr(wn(de,"settings.local.json"),xe),gr(wn(de,"settings.json"),xe)],Ee=gr(wn(ne,"settings.json"),xe),$e=[Ee?.config.disableAllHooks===!0?void 0:Ee];if(ke!==!1){let en=Ig(Re);if(en){if(ke===null)X.push(`GitHub Copilot CLI version unavailable; treating disableAllHooks in ${en} as active`);return{activeConfigPaths:[],repoInlineSources:Re,disabledBy:en}}}let Le=Eg(te,X),Ne=xg(q),je=Ne===!0?X:void 0,Ve=ro(le)?jl(le,je):[],Fe=[];for(let en of Ve){let on=wn(le,en),_n=Cs(on,je);if(_n&&Nl(_n))Fe.push(on)}if(Ne!==!0&&Fe.length>0)Ol(X,q,`user hook files in ${le}`,"0.0.422"),Fe.length=0;let nn=[];for(let en of[...Re,...$e]){if(!en)continue;if(!Ll(en.config))continue;if(ke===!0){nn.push(en);continue}Ol(X,q,"inline hook definitions in Copilot config files","1.0.8");break}let tn=(en)=>en.filter((on)=>!!on&&nn.includes(on)).map((on)=>on.path);return{activeConfigPaths:[...tn(Re),...Le,...tn($e),...Fe],repoInlineSources:Re}}function oo(O){let j=[],q=Ag(O.environment,O.cwd,O.copilotCliVersion,j);if(q.disabledBy)return{platform:"copilot-cli",status:"disabled",method:"hook config",configPath:q.disabledBy,configPaths:[q.disabledBy],errors:j.length>0?j:void 0};let X=hr(O.environment),ne=wn(X,"installed-plugins",...eo),te=ro(ne),le=wn(X,"settings.json"),ce=d(le,pn),de=($e)=>n(n($e,"enabledPlugins"),Rn),ke=q.repoInlineSources.find(($e)=>typeof de($e?.config)==="boolean"),xe=ke??(ce.kind==="ok"?{path:le,config:ce.value}:void 0);if(te&&!ke&&ce.kind==="unreadable")return{platform:"copilot-cli",status:"not-inspected"};let Re=te&&xe!==void 0&&de(xe.config)===!1;if(Re&&q.activeConfigPaths.length===0)return{platform:"copilot-cli",status:"disabled",method:"plugin config",configPath:xe.path,errors:[`${Rn} is installed but not enabled in Copilot CLI`]};let Ee=te&&!Re;if(Ee||q.activeConfigPaths.length>0){let $e=q.activeConfigPaths[0];return{platform:"copilot-cli",status:"configured",method:Ee?"plugin config":"hook config",configPath:$e??(Ee?ne:void 0),configPaths:q.activeConfigPaths.length>0?q.activeConfigPaths:void 0,errors:j.length>0?j:void 0}}return{platform:"copilot-cli",status:"n/a",errors:j.length>0?j:void 0}}import{existsSync as Wl,readdirSync as Gg}from"node:fs";import{join as As}from"node:path";import{existsSync as Es,mkdirSync as Lg,readFileSync as jg,rmSync as Fg}from"node:fs";import{dirname as Hg,join as so}from"node:path";import{existsSync as _g,renameSync as Tg,statSync as $g,writeFileSync as Og}from"node:fs";function sn(O,j){let q=`${O}.${process.pid}.tmp`;Og(q,j,_g(O)?{mode:$g(O).mode&511}:{}),Tg(q,O)}import{spawn as Dg}from"node:child_process";function Ng(O){return O.join(" ")}function xs(O,j,q){return[`Failed to run ${Ng(O)}${j===null?"":` (exit ${j})`}.`,q.trim()].filter(Boolean).join(`
`)}function Ss(O){let j={stdout:"",stderr:""};return O.stdout.setEncoding("utf-8"),O.stderr.setEncoding("utf-8"),O.stdout.on("data",(q)=>{j.stdout+=q}),O.stderr.on("data",(q)=>{j.stderr+=q}),j}function hn(O,j){return new Promise((q,X)=>{let ne=Yn([...O],process.env),te=Dg(ne.cmd,ne.args,{stdio:["ignore","pipe","pipe"],windowsVerbatimArguments:ne.windowsVerbatimArguments}),le=Ss(te),ce=()=>[le.stdout,le.stderr].filter(Boolean).join(`
`),de=j?.timeoutMs??120000,ke=setTimeout(()=>{te.kill(),X(Error(xs(O,null,`Timed out after ${de}ms.
${ce()}`.trim())))},de);te.on("error",(xe)=>{clearTimeout(ke),X(Error(xs(O,null,`${xe.message}
${ce()}`.trim())))}),te.on("close",(xe)=>{if(clearTimeout(ke),xe!==0){X(Error(xs(O,xe,ce())));return}q(j?.stdoutOnly?le.stdout:ce())})})}async function Ps(O,j){for(let q of O)await hn(q,j)}async function Fl(O){for(let j of O)try{await hn(j)}catch(q){console.warn(q instanceof Error?q.message:String(q))}}var yn=Object.fromEntries(cr.map((O)=>[O.id,`npx -y cc-safety-net hook ${O.flags[1]}`]));var vr=yn.cursor,Hl=30;function ao(O){return so(O.home,".cursor","hooks.json")}var yr="cc-safety-net";function Is(O){let j=so(O.home,".cursor","plugins");return{cache:so(j,"cache",yr),marketplaceClone:so(j,"marketplaces","github.com","kenryu42","cc-safety-net")}}async function Ml(O){let j=Object.values(Is(O));if(!j.some((X)=>Es(X)))return;let q="No marketplace matches";return await hn(["cursor-agent","plugin","marketplace","remove",yr]).catch((X)=>{if(!(X instanceof Error&&X.message.includes(q)))throw X}),j.forEach((X)=>Fg(X,{recursive:!0,force:!0})),[`Removed the ${yr} marketplace from your Cursor account.`,"If /plugins in cursor-agent still lists CC Safety Net as installed, uninstall it there."].join(`
`)}function Rs(){return{command:vr,timeout:Hl}}function io(O){return e(O)&&O.command===vr}function Mg(O){return Object.keys(O).length===2&&O.command===vr&&O.timeout===Hl}function Ug(O){try{return JSON.parse(jg(O,"utf-8"))}catch(j){if(j instanceof SyntaxError)throw Error(`Failed to parse Cursor hooks config ${O}: ${j.message}`);throw j}}function Ul(O){let j=Ug(O);if(!e(j))throw Error(`Cursor hooks config ${O} must be a JSON object`);if(j.version!==1)throw Error(`Cursor hooks config ${O} must set "version": 1`);if(j.hooks!==void 0&&!e(j.hooks))throw Error(`Cursor hooks config ${O} "hooks" must be an object`);let q=e(j.hooks)?j.hooks.preToolUse:void 0;if(q!==void 0&&!Array.isArray(q))throw Error(`Cursor hooks config ${O} "hooks.preToolUse" must be an array`);return j}function Bl(O){let j=e(O.hooks)?O.hooks.preToolUse:void 0;return Array.isArray(j)?j:[]}function Bg(O){if(!O.some(io))return[...O,Rs()];return O.reduce((j,q)=>{if(!io(q))return j.result.push(q),j;if(!j.inserted)j.result.push(Rs()),j.inserted=!0;return j},{result:[],inserted:!1}).result}function Gl(O,j,q){let X=e(j.hooks)?j.hooks:{},ne={...j,hooks:{...X,preToolUse:q}};sn(O,`${JSON.stringify(ne,null,2)}
`)}function ql(O){let j=ao(O);if(!Es(j))return Lg(Hg(j),{recursive:!0}),sn(j,`${JSON.stringify({version:1,hooks:{preToolUse:[Rs()]}},null,2)}
`),{path:j,alreadyInstalled:!1};let q=Ul(j),X=Bl(q),ne=X.filter(io);if(e(q.hooks)&&Array.isArray(q.hooks.preToolUse)&&ne.length===1&&ne[0]!==void 0&&Mg(ne[0]))return{path:j,alreadyInstalled:!0};return Gl(j,q,Bg(X)),{path:j,alreadyInstalled:!1}}function Vl(O){let j=ao(O);if(!Es(j))return{path:j,alreadyInstalled:!1};let q=Ul(j),X=Bl(q),ne=X.filter((te)=>!io(te));if(ne.length===X.length)return{path:j,alreadyInstalled:!1};return Gl(j,q,ne),{path:j,alreadyInstalled:!0}}function qg(O){if(!e(O))return[];let j=O.hooks;if(!e(j))return[];let q=j.preToolUse;if(!Array.isArray(q))return[];return q.filter((X)=>e(X)&&X.command===vr)}function Vg(O){let j=[];if(O.length>1)j.push("Multiple managed cc-safety-net hooks found; reinstall to collapse duplicates");let q=O[0];if(q&&q.failClosed===!0)j.push('Managed hook sets "failClosed": true, so Cursor blocks every tool call when the hook cannot run; reinstall to repair');if(q&&q.timeout!==30)j.push('Managed hook "timeout" is not 30; reinstall to repair');return j}var lo="Claude Code plugin",_s="Cursor plugin";function Wg(O){let j=As(Is(O).cache,yr);if(!Wl(j))return{};try{return{version:Gg(j).map((q)=>As(j,q)).find((q)=>Wl(As(q,".cache-complete")))}}catch{return{unreadable:j}}}function zg(O,j){if(j){let ne=["Cursor records enabled plugins on your Cursor account, which doctor cannot check, and keeps a plugin's files after it is uninstalled.","Cursor pins marketplace plugins to the commit they were added at, so `cc-safety-net update` cannot update this plugin, while the npx hook (`cc-safety-net install --cursor`) stays current."].join(" ");return{method:_s,configPath:j,duplicate:`The Cursor plugin also runs this check, so every tool call is checked twice. ${ne} If the plugin is installed, run \`cc-safety-net uninstall --cursor\`, uninstall CC Safety Net from /plugins in cursor-agent, then run \`cc-safety-net install --cursor\`.`,alone:`${ne} If /plugins in cursor-agent does not list CC Safety Net as installed, run \`cc-safety-net install --cursor\`.`}}let q=yl(O);if(!q)return;let X="Cursor runs the Claude Code plugin only while it imports Claude Code plugins, which doctor cannot check.";return{method:lo,configPath:q,duplicate:`The Claude Code plugin also runs this check in Cursor, so every tool call is checked twice. ${X} If Cursor runs it, run \`cc-safety-net uninstall --cursor\` to remove this hook.`,alone:`${X} If it stops, run \`cc-safety-net install --cursor\`.`}}function zl(O){let j=Jg(O),q=Wg(O.environment);if(q.unreadable)return j.status==="configured"?{...j,errors:[...j.errors??[],`Cannot read ${q.unreadable}, so doctor cannot tell whether the Cursor plugin also runs this check.`]}:{platform:"cursor",status:"not-inspected"};let X=zg(O.environment,q.version);if(!X)return j;if(j.status==="configured")return{...j,errors:[...j.errors??[],X.duplicate]};return{platform:"cursor",status:"configured",method:X.method,configPath:X.configPath,errors:[...j.errors??[],X.alone]}}function Jg(O){let j=ao(O.environment),q=U("cursor","Cursor",j,JSON.parse);if("status"in q)return q;let X=qg(q.value);if(X.length===0)return{platform:"cursor",status:"n/a",configPath:j};let ne=Vg(X);return{platform:"cursor",status:"configured",method:"hook config",configPath:j,errors:ne.length>0?ne:void 0}}import{existsSync as eh}from"node:fs";import{join as Ts}from"node:path";import{existsSync as Yl,mkdirSync as Kg,readFileSync as Yg}from"node:fs";import{dirname as Zg}from"node:path";function co(O,j){return e(O)&&O.command===j}function Jl(O,j){return e(O)&&Array.isArray(O.hooks)&&O.hooks.some((q)=>co(q,j))}function Zn(O,j,q){return{hooks:[{type:"command",command:O,timeout:j,...q}]}}function Kl(O,j,q){let X=O.flatMap((ne)=>e(ne)&&Array.isArray(ne.hooks)?ne.hooks:[]).filter((ne)=>co(ne,j));return Object.fromEntries(q.flatMap((ne)=>{let te=X.find((le)=>le[ne]!==void 0);return te?[[ne,te[ne]]]:[]}))}function Dn(O,j){return O.flatMap((q)=>{if(!e(q)||!Array.isArray(q.hooks))return[q];let X=q.hooks.filter((ne)=>!co(ne,j));if(X.length===q.hooks.length)return[q];return X.length===0?[]:[{...q,hooks:X}]})}function zt(O,j,q,X){let ne=O.filter((te)=>Jl(te,j));return ne.length===1&&JSON.stringify(ne[0])===JSON.stringify(Zn(j,q,X))}function Hn(O,j){return O.find((q)=>Jl(q,j))}function Mn(O,j,q){let X=Array.isArray(O.hooks)?O.hooks.find((ne)=>co(ne,j)):void 0;return[...O.matcher===void 0||O.matcher===""||O.matcher==="*"?[]:['Managed hook has a "matcher" that narrows coverage; reinstall to repair'],...X?.type==="command"?[]:['Managed hook "type" is not "command"; reinstall to repair'],...X?.timeout===q?[]:[`Managed hook "timeout" is not ${q}; reinstall to repair`]]}var Qg={config:{},hooks:{},preToolUse:[]};function Xg(O){try{return{ok:!0,value:JSON.parse(pn(Yg(O,"utf-8")))}}catch(j){return{ok:!1,message:j instanceof Error?j.message:String(j)}}}function br(O,j){let q=Xg(j);if(!q.ok)return`Failed to parse ${O} ${j}: ${q.message}`;let X=q.value;if(!e(X))return`${O} ${j} must be a JSON object`;let ne=X.hooks===void 0?{}:X.hooks;if(!e(ne))return`${O} ${j} "hooks" must be an object`;let te=ne.PreToolUse===void 0?[]:ne.PreToolUse;if(!Array.isArray(te))return`${O} ${j} "hooks.PreToolUse" must be an array`;return{config:X,hooks:ne,preToolUse:te}}function Zl(O,j){let q=br(O,j);if(typeof q==="string")throw Error(q);return q}function Ql(O,j,q){let X={...j.config,hooks:{...j.hooks,PreToolUse:q}};sn(O,`${JSON.stringify(X,null,2)}
`)}function uo(O,j){let q=Yl(O)?Zl(j.configName,O):Qg,X=Kl(q.preToolUse,j.command,j.userHandlerFieldNames??[]);if(zt(q.preToolUse,j.command,j.timeout,X))return{path:O,alreadyInstalled:!0};return Kg(Zg(O),{recursive:!0}),Ql(O,q,[...Dn(q.preToolUse,j.command),Zn(j.command,j.timeout,X)]),{path:O,alreadyInstalled:!1}}function po(O,j){if(!Yl(O))return{path:O,alreadyInstalled:!1};let q=Zl(j.configName,O),X=Dn(q.preToolUse,j.command);if(JSON.stringify(X)===JSON.stringify(q.preToolUse))return{path:O,alreadyInstalled:!1};return Ql(O,q,X),{path:O,alreadyInstalled:!0}}var mo=yn.devin,$s=30,Os={configName:"Devin CLI config",command:mo,timeout:$s};function fo(O,j=process.platform){let q=j==="win32"?O.env.get("APPDATA")||Ts(O.home,"AppData","Roaming"):O.env.get("XDG_CONFIG_HOME")||Ts(O.home,".config");return Ts(q,"devin","config.json")}function Xl(O){return br(Os.configName,O)}function ec(O){return uo(fo(O),Os)}function nc(O){return po(fo(O),Os)}function tc(O){let j=fo(O.environment);if(!eh(j))return{platform:"devin",status:"n/a",configPath:j};let q=Xl(j);if(typeof q==="string")return{platform:"devin",status:"n/a",configPath:j,errors:[q]};let X=Hn(q.preToolUse,mo);if(!X)return{platform:"devin",status:"n/a",configPath:j};let ne=Mn(X,mo,$s);return{platform:"devin",status:"configured",method:"hook config",configPath:j,errors:ne.length>0?ne:void 0}}import{existsSync as Jt,mkdirSync as nh,readFileSync as th,rmSync as rh}from"node:fs";import{dirname as oh,join as Ds}from"node:path";var Qn=yn.droid,go=30;function ho(O){return Ds(O.home,".factory","hooks.json")}function rc(O){return Ds(O.home,".factory","settings.json")}function oc(O){return Ds(O.home,".factory","hooks","hooks.json")}function sc(O){try{return JSON.parse(pn(th(O,"utf-8")))}catch(j){if(j instanceof SyntaxError)throw Error(`Failed to parse Factory Droid hooks config ${O}: ${j.message}`);throw j}}function Ns(O){let j=sc(O);if(!e(j))throw Error(`Factory Droid hooks config ${O} must be a JSON object`);if(j.PreToolUse===void 0||Array.isArray(j.PreToolUse))return j;throw Error(`Factory Droid hooks config ${O} "PreToolUse" must be an array`)}function sh(O){if(!Jt(O))return{};let j=sc(O);return e(j)&&e(j.hooks)&&j.hooks.PreToolUse!==void 0?{PreToolUse:j.hooks.PreToolUse}:{}}function ih(O){let j=oc(O);return{...sh(rc(O)),...Jt(j)?Ns(j):{}}}function ic(O){return Array.isArray(O.PreToolUse)?O.PreToolUse:[]}function ac(O,j,q){sn(O,`${JSON.stringify({...j,PreToolUse:q},null,2)}
`)}function lc(O){let j=ho(O),q=Jt(j),X=q?Ns(j):ih(O),ne=ic(X);if(q&&zt(ne,Qn,go))return{path:j,alreadyInstalled:!0};return nh(oh(j),{recursive:!0}),ac(j,X,[...Dn(ne,Qn),Zn(Qn,go)]),{path:j,alreadyInstalled:!1}}function cc(O){let j=ho(O);if(!Jt(j))return{path:j,alreadyInstalled:!1};let q=Ns(j),X=ic(q),ne=Dn(X,Qn);if(JSON.stringify(ne)===JSON.stringify(X))return{path:j,alreadyInstalled:!1};let te=Jt(rc(O))||Jt(oc(O));if(ne.length===0&&Object.keys(q).length===1&&!te)return rh(j),{path:j,alreadyInstalled:!0};return ac(j,q,ne),{path:j,alreadyInstalled:!0}}function dc(O){let j=ho(O.environment),q=U("droid","Factory Droid",j,(ce)=>JSON.parse(pn(ce)));if("status"in q)return q;let X=q.value,ne=typeof X==="object"&&X!==null&&"PreToolUse"in X?X.PreToolUse:void 0,te=Hn(Array.isArray(ne)?ne:[],Qn);if(!te)return{platform:"droid",status:"n/a",configPath:j};let le=[...te.commandRegex===void 0||te.commandRegex===""?[]:['Managed hook has a "commandRegex" that narrows coverage; reinstall to repair'],...Mn(te,Qn,go)];return{platform:"droid",status:"configured",method:"hook config",configPath:j,errors:le.length>0?le:void 0}}import{existsSync as ah}from"node:fs";import{join as Ls}from"node:path";var js="gemini-safety-net";function Fs(O){let j=Ls(O.home,".gemini","extensions"),q=Ls(j,js);if(!ah(q))return{platform:"gemini-cli",status:"n/a"};let X=Ls(j,"extension-enablement.json"),ne=d(X);if(ne.kind==="unreadable")return{platform:"gemini-cli",status:"not-inspected"};let te=ne.kind==="ok"?n(n(ne.value,js),"overrides"):void 0;if(Array.isArray(te)&&te.some((ce)=>typeof ce==="string"&&ce.startsWith("!")))return{platform:"gemini-cli",status:"disabled",method:"extension config",configPath:X,errors:[`${js} is disabled in Gemini CLI`]};return{platform:"gemini-cli",status:"configured",method:"extension config",configPath:q}}function uc(O){return Fs(O.environment)}import{readFileSync as uh,statSync as ph}from"node:fs";import{dirname as bc,join as mh}from"node:path";import{existsSync as mc,mkdirSync as lh,readFileSync as fc,rmSync as ch}from"node:fs";import{dirname as dh,join as pc}from"node:path";var Un=yn["grok-build"],vo=30,Hs=Zn(Un,vo);function bo(O){return pc(O.env.get("GROK_HOME")??pc(O.home,".grok"),"hooks","cc-safety-net.json")}function gc(O){try{let j=JSON.parse(O);return e(j)?j:null}catch{return null}}function hc(O){let j=e(O.hooks)?O.hooks.PreToolUse:void 0;return Array.isArray(j)?j:[]}function yo(O,j,q){let X=e(j.hooks)?j.hooks:{};sn(O,`${JSON.stringify({...j,hooks:{...X,PreToolUse:q}},null,2)}
`)}function yc(O){let j=bo(O);if(!mc(j))return lh(dh(j),{recursive:!0}),yo(j,{},[Hs]),{path:j,alreadyInstalled:!1};let q=gc(fc(j,"utf-8"));if(!q)return yo(j,{},[Hs]),{path:j,alreadyInstalled:!1};let X=hc(q);if(zt(X,Un,vo))return{path:j,alreadyInstalled:!0};return yo(j,q,[...Dn(X,Un),Hs]),{path:j,alreadyInstalled:!1}}function vc(O){let j=bo(O);if(!mc(j))return{path:j,alreadyInstalled:!1};let q=gc(fc(j,"utf-8"));if(!q)return{path:j,alreadyInstalled:!1};let X=hc(q),ne=Dn(X,Un);if(JSON.stringify(ne)===JSON.stringify(X))return{path:j,alreadyInstalled:!1};let te=e(q.hooks)?q.hooks:{};if(ne.length===0&&Object.keys(q).length===1&&Object.keys(te).length===1)return ch(j),{path:j,alreadyInstalled:!0};return yo(j,q,ne),{path:j,alreadyInstalled:!0}}function fh(O){try{return ph(O,{throwIfNoEntry:!1})?.isFile()===!0?uh(O,"utf-8"):""}catch{return}}function wc(O){let j=bo(O.environment),q=U("grok-build","Grok Build",j,JSON.parse);if("status"in q)return q;let X=q.value,ne=e(X)&&e(X.hooks)&&Array.isArray(X.hooks.PreToolUse)?X.hooks.PreToolUse:[],te=Hn(ne,Un);if(!te)return{platform:"grok-build",status:"n/a",configPath:j};let le=Array.isArray(te.hooks)?te.hooks.findIndex((Ee)=>e(Ee)&&Ee.command===Un):-1,ce=`global/cc-safety-net:pre_tool_use[${ne.indexOf(te)}].hooks[${le}]`,de=mh(bc(bc(j)),"disabled-hooks"),ke=fh(de),xe=ke?.split(`
`).some((Ee)=>Ee.trim()===ce)===!0,Re=[...ke===void 0?[`Cannot read ${de}, so doctor cannot tell whether Grok Build skips the hook`]:[],...xe?[`Grok Build skips the hook: ${ce} is listed in ${de}; enable it in /hooks`]:[],...Mn(te,Un,vo)];return{platform:"grok-build",status:xe?"disabled":"configured",method:"hook config",configPath:j,errors:Re.length>0?Re:void 0}}import{readFileSync as Ac}from"node:fs";import{join as _c}from"node:path";var xn="cc-safety-net",Ms="# cc-safety-net managed Hermes Agent plugin. Do not edit. Reinstall with: npx -y cc-safety-net install --hermes-agent",gh=20;function kc(O){return`${Ms}
# version: ${O}
`}function hh(O){return`${kc(O)}name: ${xn}
version: "${O}"
description: "Block destructive commands and secret-file access before Hermes runs a tool."
author: "cc-safety-net"
provides_hooks:
  - pre_tool_call
`}function yh(O){return`${kc(O)}"""CC Safety Net guard for Hermes Agent.

Registers pre_tool_call and forwards the tool call to the packaged CC Safety Net
adapter (cc-safety-net hook --hermes-agent) over JSON stdin. The adapter prints nothing
when the call is allowed and an {"action": "block", ...} directive when it is denied.
When the check itself cannot run or answer, the call is allowed with a warning on stderr,
or blocked with its cause named when ${r.blockOnHookFailure.name} is set.
"""

import json
import os
import shutil
import signal
import subprocess
import sys

HOOK_EVENT = "pre_tool_call"
SUPPORTED_TOOLS = ("patch", "read_file", "terminal", "write_file")
ANALYZER = [${yn["hermes-agent"].split(" ").map((j)=>`"${j}"`).join(", ")}]
TIMEOUT_SECONDS = ${gh}
BLOCK_ON_HOOK_FAILURE = "${r.blockOnHookFailure.name}"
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
`}function wr(O){return[{name:"__init__.py",content:yh(O)},{name:"plugin.yaml",content:hh(O)}]}import{mkdirSync as vh,readdirSync as bh,readFileSync as Cc,rmSync as Us}from"node:fs";import{basename as wh,dirname as kh,join as Sn}from"node:path";var Ch="__pycache__",xh=/^[a-z0-9][a-z0-9_-]{0,63}$/;function Sh(O){try{return Cc(O,"utf-8").trim()}catch{return}}function Bs(O,j=process.platform){let q=O.env.get("HERMES_HOME")?.trim();if(q&&wh(kh(q))==="profiles")return q;let X=q||(j==="win32"?Sn(O.env.get("LOCALAPPDATA")?.trim()||Sn(O.home,"AppData","Local"),"hermes"):Sn(O.home,".hermes")),ne=Sn(X,"active_profile"),te=Sh(ne),le=te?.toLowerCase();if(!le||le==="default")return X;if(!xh.test(le))throw Error(`Invalid Hermes profile name "${te}" in ${ne}; run \`hermes profile use <name>\` with a valid profile.`);return Sn(X,"profiles",le)}function Gs(O){return Sn(Bs(O),"plugins",xn)}function qs(O){return O.startsWith(Ms)}function Vs(O,j){let q=Gs(O),X=c(q);if(X&&(X.isSymbolicLink()||!X.isDirectory()))throw Error(`Refusing to ${j} ${q}: not a regular directory. Move or remove it and rerun ${j==="install"?"install":"uninstall"} --hermes-agent.`);return q}function xc(O,j){let q=c(O);if(!q)return;if(q.isSymbolicLink()||!q.isFile())throw Error(`Refusing to ${j} ${O}: not a regular file. Move or remove it.`);let X=Cc(O,"utf-8");if(!qs(X))throw Error(`Refusing to ${j} unmanaged file at ${O}. Move or remove it.`);return X}function Sc(O){let j=Vs(O,"install"),q=wr(dn());if(q.map((ne)=>xc(Sn(j,ne.name),"overwrite")).every((ne,te)=>ne===q[te]?.content))return{path:j,alreadyInstalled:!0};return vh(j,{recursive:!0}),q.forEach((ne)=>{sn(Sn(j,ne.name),ne.content)}),{path:j,alreadyInstalled:!1}}function Ws(O){let j=Vs(O,"remove");if(!c(j))return[];return wr(dn()).filter((q)=>xc(Sn(j,q.name),"remove")!==void 0)}function Pc(O){let j=Vs(O,"remove");if(!c(j))return{path:j,alreadyInstalled:!1};let q=Ws(O);if(q.forEach((X)=>{Us(Sn(j,X.name))}),Us(Sn(j,Ch),{recursive:!0,force:!0}),bh(j).length===0)Us(j,{recursive:!0});return{path:j,alreadyInstalled:q.length>0}}var kr="hermes-agent",Rc=/^([^\s#][^:]*):/,Ph=/^\s+([A-Za-z_][\w-]*):/,Ec=/^\s+-\s*(.*)$/;function Rh(O){return O.trim().replace(/^(["'])(.*)\1$/,"$2")}function Eh(O){let j=O.split(/\r?\n/),q=j.findIndex((te)=>Rc.exec(te)?.[1]?.trim()==="plugins");if(q===-1)return[];let X=j.slice(q+1),ne=X.findIndex((te)=>Rc.test(te));return ne===-1?X:X.slice(0,ne)}function Ic(O,j){let q=Eh(O),X=q.findIndex((le)=>Ph.exec(le)?.[1]===j);if(X===-1)return[];let ne=q.slice(X+1),te=ne.findIndex((le)=>!Ec.test(le));return(te===-1?ne:ne.slice(0,te)).map((le)=>Rh(Ec.exec(le)?.[1]??""))}function Ih(O){try{return Ac(_c(Bs(O),"config.yaml"),"utf-8")}catch{return}}function zs(O){let j=Ih(O)??"";return Ic(j,"enabled").includes(xn)&&!Ic(j,"disabled").includes(xn)}function Tc(O){return/^# version:\s*(.+)$/m.exec(O)?.[1]?.trim()}function Ah(O,j){let q=c(O);if(!q)return{error:`${j.name} is missing from ${O}; run install --hermes-agent`};if(q.isSymbolicLink()||!q.isFile())return{error:`${O} is a symlink or not a regular file; move or remove it`};try{let X=Ac(O,"utf-8");if(!qs(X))return{error:`Unmanaged ${j.name} occupies ${O}; move or remove it`};if(Tc(X)===dn()&&X!==j.content)return{error:`Modified ${j.name} occupies ${O}; run install --hermes-agent to restore it`};return{content:X}}catch(X){return{error:`Failed to read ${O}: ${X instanceof Error?X.message:String(X)}`}}}function _h(O){try{return{path:Gs(O)}}catch(j){return{error:j instanceof Error?j.message:String(j)}}}function $c(O){let j=_h(O.environment);if("error"in j)return{platform:kr,status:"n/a",errors:[j.error]};let q=j.path,X=We(kr,q);if(X)return X;let ne=wr(dn()).map((de)=>Ah(_c(q,de.name),de)),te=ne.flatMap((de)=>("error"in de)?[de.error]:[]);if(te.length>0)return{platform:kr,status:"n/a",configPath:q,errors:te};let le=ne.some((de)=>("content"in de)&&Tc(de.content)!==dn()),ce=le?["Installed Hermes Agent plugin is outdated; run install --hermes-agent to update"]:[];if(!zs(O.environment))return{platform:kr,status:"disabled",method:"plugin directory",configPath:q,errors:[`${xn} is not enabled in Hermes; run \`hermes plugins enable ${xn}\``,...ce]};return{platform:kr,status:"configured",method:"plugin directory",configPath:q,errors:le?ce:void 0}}import{existsSync as Th,readFileSync as $h}from"node:fs";import{join as Ys}from"node:path";var Oh=/cc-safety-net\s+hook\s+(?:[^\s]+\s+)*--kimi-code(\s|["']|$)/,Js="cc-safety-net",ko="plugin config",Dh=new Set(["event","matcher","command","timeout"]),Nh=new Set(["PreToolUse","PostToolUse","PostToolUseFailure","PermissionRequest","PermissionResult","UserPromptSubmit","UserPromptQueued","TurnStarted","Stop","StopFailure","Interrupt","SessionStart","SessionEnd","SessionHeartbeat","SubagentStart","SubagentStop","TaskStarted","PreCompact","PostCompact","Notification"]);function Oc(O){return O.env.get("KIMI_CODE_HOME")||Ys(O.home,".kimi-code")}function wo(O,j){let q=[""],X="",ne=0;for(let te=0;te<O.length;te++){let le=O[te];if(X!==""){let ce=X==='"'&&le==="\\"?O[++te]??"":"";if(q[q.length-1]+=le+ce,ce===""&&le===X)X="";continue}if(le==="#"){let ce=O.indexOf(`
`,te);te=(ce===-1?O.length:ce)-1;continue}if(le===j&&ne===0){q.push("");continue}if(le==='"'||le==="'")X=le;if(le==="["||le==="{")ne++;if(le==="]"||le==="}")ne--;q[q.length-1]+=le}return q.map((te)=>te.trim()).filter((te)=>te!=="")}function Dc(O){let j=/^(?:"([^"]*)"|'([^']*)'|([^\s="']+))\s*=\s*([\s\S]+)$/.exec(O);return j?{key:j[1]??j[2]??j[3]??"",value:j[4]??""}:void 0}function Ks(O){return O===void 0?void 0:/^("""|'''|"|')([\s\S]*)\1$/.exec(O)?.[2]}function Lh(O){let j=O.split(/(?=^\s*\[)/m),q=j.filter((X)=>!/^\s*\[/.test(X)).flatMap((X)=>wo(X,`
`)).map(Dc).find((X)=>X?.key==="hooks")?.value;if(q!==void 0)return wo(q.slice(1,-1),",").map((X)=>wo(X.slice(1,-1),","));return j.filter((X)=>/^\s*\[\[hooks]]/.test(X)).map((X)=>wo(X.replace(/^\s*\[\[hooks]]/,""),`
`))}function jh(O){let j=O.map(Dc),q=O.find((xe,Re)=>j[Re]===void 0),X=j.find((xe)=>xe!==void 0&&!Dh.has(xe.key))?.key,ne=j.find((xe,Re)=>xe!==void 0&&j.findIndex((Ee)=>Ee?.key===xe.key)<Re)?.key,te=(xe)=>j.find((Re)=>Re?.key===xe)?.value,le=te("matcher"),ce=te("timeout"),de=Number(ce?.replace(/(?<=[\da-f])_(?=[\da-f])/gi,""));return[[q!==void 0,`"${q}" is not a key = value pair`],[X!==void 0,`unknown key "${X}"`],[ne!==void 0,`duplicate key "${ne}"`],[!Nh.has(Ks(te("event"))??""),'"event" is not a Kimi Code hook event'],[le!==void 0&&Ks(le)===void 0,'"matcher" is not a string'],[!Ks(te("command")),'"command" is missing or empty'],[ce!==void 0&&!(Number.isInteger(de)&&de>=1&&de<=600),'"timeout" is not an integer from 1 to 600']].find(([xe])=>xe)?.[1]}function Fh(O){let j=Ys(Oc(O),"plugins","installed.json"),q=d(j);if(q.kind==="missing")return;let X=q.kind==="ok"?n(q.value,"plugins"):void 0;if(!Array.isArray(X))return{platform:"kimi-code",status:"n/a",configPath:j,errors:[`Cannot read ${j}, so doctor cannot tell whether the Kimi Code plugin is installed`]};let ne=X.find((te)=>n(te,"id")===Js);if(ne===void 0)return;if(n(ne,"enabled")!==!0)return{platform:"kimi-code",status:"disabled",method:ko,configPath:j,errors:[`${Js} is installed but not enabled in Kimi Code; run /plugins enable ${Js}`]};return{platform:"kimi-code",status:"configured",method:ko,configPath:j}}function Co(O){let j=Ys(Oc(O.environment),"config.toml"),q=()=>Fh(O.environment)??{platform:"kimi-code",status:"n/a",configPath:j};if(!Th(j))return q();let X;try{X=$h(j,"utf-8")}catch(le){return{platform:"kimi-code",status:"n/a",configPath:j,errors:[`Failed to read ${j}: ${le instanceof Error?le.message:String(le)}`]}}if(!Oh.test(X))return q();let te=(/"""|'''/.test(X)?[]:Lh(X)).flatMap((le,ce)=>{let de=jh(le);return de===void 0?[]:[`Kimi Code ignores every hook because hooks entry ${ce+1} is invalid (${de}); fix it in ${j}`]});return{platform:"kimi-code",status:te.length>0?"disabled":"configured",method:"hook config",configPath:j,errors:te.length>0?te:void 0}}import{join as Nc}from"node:path";import{join as Hh,resolve as Mh}from"node:path";var tt={name:"cc-safety-net",type:"pre_tool",command:yn["mistral-vibe"],match:"*"};function Kt(O){let j=O.env.get("VIBE_HOME");return j?Mh(N(j,O.home)):Hh(O.home,".vibe")}function Xn(){throw Error("Expected [[hooks]] tables or an inline hooks array with simple hook fields")}function Zs(O){let j=0;function q(Le){Le.lastIndex=j;let Ne=Le.exec(O);if(Ne)j=Le.lastIndex;return Ne}let X=(Le)=>q(Le)??Xn(),ne=()=>q(/(?:[\t ]*(?:#[^\r\n]*)?\r?\n)*[\t ]*(?:#[^\r\n]*)?/y),te=()=>X(/[\t ]*(?:#[^\r\n]*)?(?:\r?\n|$)/y);ne();let le=Boolean(q(/hooks[\t ]*=[\t ]*\[/y)),ce=j;if(le)ne();let de=[];while(j<O.length&&(!le||O[j]!=="]")){let Le=j;if(X(le?/\{[\t ]*/y:/\[\[[\t ]*hooks[\t ]*]]/y),!le)te(),ne();let Ne=new Map,je=j;do{let Fe=X(/([\w-]+)[\t ]*=[\t ]*("(?:[^"\\\r\n]|\\["\\bfnrt]|\\u[\da-fA-F]{4})*"|'[^'\r\n]*'|true|false|(?:0|[1-9]\d*)(?:\.\d+)?)/y),nn=Fe[1],tn=Fe[2];if(!nn||!tn||Ne.has(nn))Xn();let en=tn.startsWith('"')||tn.startsWith("'");if(nn==="strict"&&!/^(true|false)$/.test(tn))Xn();if(nn==="timeout"&&!Number.isFinite(Number(tn)))Xn();if(nn!=="strict"&&nn!=="timeout"&&!en)Xn();let on=tn.startsWith('"')?JSON.parse(tn):en?tn.slice(1,-1):tn;if(Ne.set(nn,{value:on,start:j-tn.length,end:j}),le){if(!q(/[\t ]*,[\t ]*/y))break;continue}te(),je=j,ne()}while(j<O.length&&O[j]!=="[");if(!Ne.get("name")?.value||!Ne.get("type")?.value||!Ne.get("command")?.value.trim())Xn();if(le)X(/[\t ]*\}/y),je=j,ne();let Ve=le?q(/,/y)?.index:void 0;if(de.push({start:Le,end:je,fields:Ne,comma:Ve}),le&&Ve===void 0)break;if(le)ne()}if(le){if(X(/]/y),ne(),j!==O.length)Xn()}let ke=de.filter((Le)=>Le.fields.get("name")?.value===tt.name),xe=ke[0],Re=ke.length>1||xe&&xe.fields.get("command")?.value!==tt.command,Ee=xe?.fields.get("match")?.value,$e=xe?.fields.get("type")?.value===tt.type&&(Ee===void 0||Ee==="*");return{content:O,inline:le,insert:ce,entries:de,hook:xe,conflict:Re,active:$e}}function Cr(O){return U("mistral-vibe","Mistral Vibe",O,Zs)}function Lc({environment:O,cwd:j}){let q=Nc(Kt(O),"hooks.toml"),X=Cr(q);if(!("value"in X))return X;let ne="mistral-vibe",te="hook config",{hook:le,conflict:ce,active:de}=X.value;if(!le)return{platform:ne,status:"n/a",configPath:q};if(ce)return{platform:ne,status:"n/a",configPath:q,errors:[`Another hook named cc-safety-net exists in ${q}`]};if(!de)return{platform:ne,status:"disabled",method:te,configPath:q,errors:[`The cc-safety-net hook in ${q} must run on pre_tool for all tools`]};let ke={platform:ne,status:"configured",method:te,configPath:q},xe=Nc(j,".vibe","hooks.toml"),Re=xe===q?void 0:c(xe);if(!Re)return ke;let Ee=Re.isFile()?Cr(xe):void 0;if(!Ee||!("value"in Ee))return{...ke,errors:[`Could not inspect project hooks in ${xe}. A hook named cc-safety-net may shadow the user hook when this workspace is trusted`]};if(!Ee.value.hook)return ke;return{...ke,errors:[`The project hook named cc-safety-net in ${xe} shadows the user hook when this workspace is trusted`]}}import{join as Uh}from"node:path";function xo(O){let j=Uh(O.environment.home,".omp","plugins","omp-plugins.lock.json"),q=d(j);if(q.kind==="unreadable")return{platform:"oh-my-pi",status:"not-inspected"};if(q.kind==="missing")return{platform:"oh-my-pi",status:"n/a"};let X=n(n(q.value,"plugins"),"cc-safety-net");if(X===void 0)return{platform:"oh-my-pi",status:"n/a"};if(n(X,"enabled")===!1)return{platform:"oh-my-pi",status:"disabled",method:"plugin",configPath:j,errors:["cc-safety-net is installed but disabled in Oh My Pi plugins"]};return{platform:"oh-my-pi",status:"configured",method:"plugin",configPath:j}}import{readFileSync as Vc}from"node:fs";import{join as Sr}from"node:path";var ln="cc-safety-net",Cn="index.js",Yt="openclaw.plugin.json",Zt="package.json";var So="// cc-safety-net managed OpenClaw plugin. Do not edit. Reinstall with: npx -y cc-safety-net install --openclaw";import{existsSync as Bh,lstatSync as Gh,readdirSync as qh,readFileSync as Vh}from"node:fs";import{dirname as jc,join as Bn}from"node:path";import{fileURLToPath as Wh}from"node:url";var Qs=Bn("openclaw",ln),bt=`run \`openclaw plugins enable ${ln}\``,zh="config reload superseded by a newer runtime config source",Jh=[Cn,Yt,Zt];function Fc(O){let j=O.env.get("OPENCLAW_HOME")?.trim();return j?N(j,O.home):O.home}function Hc(O){let j=Fc(O),q=O.env.get("OPENCLAW_STATE_DIR")?.trim();if(q)return N(q,j);let X=O.env.get("OPENCLAW_CONFIG_PATH")?.trim();return X?jc(N(X,j)):Bn(j,".openclaw")}function Mc(O){let j=O.env.get("OPENCLAW_CONFIG_PATH")?.trim();return j?N(j,Fc(O)):Bn(Hc(O),"openclaw.json")}function xr(O){return Bn(Hc(O),"extensions",ln)}function Kh(O){let j=qh(O);if(j.length===0)return!0;if(j.some((ne)=>!Jh.includes(ne)))return!1;let q=Bn(O,Cn),X=c(q);return X!==void 0&&!X.isSymbolicLink()&&X.isFile()&&Vh(q,"utf-8").startsWith(So)}function Xs(O){let j=xr(O),q=c(j);if(!q)return;if(!q.isSymbolicLink()&&q.isDirectory()&&Kh(j))return;throw Error(`Refusing to modify ${j}: it does not hold a cc-safety-net managed OpenClaw plugin. Move or remove it, then run the command again.`)}function Uc(){let O=jc(Wh(import.meta.url));return[Bn(O,Qs),Bn(O,"..",Qs),Bn(O,"..","..","..","dist",Qs)]}function ei(O=Uc()){return O.find((j)=>Bh(j)&&Gh(j).isDirectory())}function Yh(O=Uc()){let j=ei(O);if(!j)throw Error("Packaged OpenClaw plugin directory not found. Reinstall cc-safety-net and try again.");return j}function Bc(O=Yh()){return[["openclaw","plugins","install",O,"--force","--accept-capabilities"]]}function Zh(O){let j=(()=>{try{return JSON.parse(O)}catch{return}})(),q=n(n(j,"plugin"),"status");return typeof q==="string"?q:void 0}async function Qh(){await hn(["openclaw","plugins","enable",ln]).catch((O)=>{if(!(O instanceof Error&&O.message.includes(zh)))throw O})}async function Gc(O){let j=async()=>Zh(await hn(["openclaw","plugins","inspect",ln,"--runtime","--json"],{stdoutOnly:!0})),q=await j(),X=q==="disabled"&&O;if(X)await Qh();let ne=X?await j():q;if(ne==="loaded")return;throw Error(`${ne===void 0?`The ${ln} plugin's load state could not be verified: OpenClaw's runtime inspect report was unreadable.`:ne==="disabled"?`OpenClaw reports the ${ln} plugin with status "disabled"; ${bt}.`:`OpenClaw reports the ${ln} plugin with status "${ne}".`} Run \`openclaw plugins inspect ${ln} --runtime\` for details.`)}var Po="openclaw";function Qt(O,j){let q=Sr(O,j),X=c(q);if(!X)return{error:`${j} is missing from ${q}; run install --openclaw`};if(X.isSymbolicLink()||!X.isFile())return{error:`${q} is a symlink or not a regular file; move or remove it`};try{return{content:Vc(q,"utf-8")}}catch(ne){return{error:`Failed to read ${q}: ${ne instanceof Error?ne.message:String(ne)}`}}}function Wc(O){try{return JSON.parse(pn(O))}catch{return}}function Xh(O){let j=Qt(O,Yt);if("error"in j)return j.error;if(n(Wc(j.content),"id")===ln)return;return`${Sr(O,Yt)} is not a valid ${ln} manifest; run install --openclaw`}function ey(O){let j=Qt(O,Zt);if("error"in j)return j.error;let q=n(n(Wc(j.content),"openclaw"),"extensions");if(Array.isArray(q)&&q.includes(`./${Cn}`))return;return`${Sr(O,Zt)} does not point OpenClaw at ${Cn}; run install --openclaw`}function qc(O){return Array.isArray(O)?O.filter((j)=>typeof j==="string"):[]}function ny(O){let j=Mc(O);if(!c(j))return`${ln} is not enabled; ${bt}`;let q=(()=>{try{return JSON.parse(pn(Vc(j,"utf-8")))}catch{return}})();if(q===void 0)return`Failed to read ${j}; fix it, then ${bt}`;let X=n(q,"plugins");if(n(X,"enabled")===!1)return`plugins.enabled is false in ${j}; no OpenClaw plugin loads`;let ne=n(n(n(X,"entries"),ln),"enabled");if(qc(n(X,"deny")).includes(ln)||ne===!1)return`${ln} is disabled in ${j}; ${bt}`;let te=qc(n(X,"allow"));if(te.length>0&&!te.includes(ln))return`plugins.allow in ${j} does not list ${ln}; add it, then ${bt}`;if(te.includes(ln)||ne===!0)return;return`${ln} is not enabled; ${bt}`}function zc(O){return/^\/\/ version:\s*(.+)$/m.exec(O)?.[1]?.trim()}function ty(O,j,q){if(q===void 0)return[];let X=Qt(q,Cn);if(!(("content"in X)&&zc(X.content)===j))return[];return[Cn,Yt,Zt].flatMap((te)=>{let le=Qt(O,te),ce=Qt(q,te);if("error"in le||"error"in ce||le.content===ce.content)return[];return[`Modified ${te} occupies ${Sr(O,te)}; run install --openclaw to restore it`]})}function Jc(O){let j=xr(O.environment),q=We(Po,j);if(q)return q;let X=Qt(j,Cn),te=["error"in X?X.error:X.content.startsWith(So)?void 0:`Unmanaged ${Cn} occupies ${Sr(j,Cn)}; move or remove it`,Xh(j),ey(j)].filter((xe)=>xe!==void 0),le="content"in X?zc(X.content):void 0,ce=te.length>0?te:ty(j,le,ei());if(ce.length>0)return{platform:Po,status:"n/a",configPath:j,errors:ce};let de=le===dn()?[]:["Installed OpenClaw plugin is outdated; run install --openclaw to update"],ke=ny(O.environment);if(ke)return{platform:Po,status:"disabled",method:"plugin directory",configPath:j,errors:[ke,...de]};return{platform:Po,status:"configured",method:"plugin directory",configPath:j,errors:de.length>0?de:void 0}}import{existsSync as uy,readFileSync as py}from"node:fs";import{basename as my}from"node:path";import{existsSync as Ro,readFileSync as ti,rmSync as ry}from"node:fs";import{join as En}from"node:path";import{pathToFileURL as oy}from"node:url";var Pr="cc-safety-net",Pt=`${Pr}@latest`,ri=["opencode.json","opencode.jsonc"],sy=60,iy=250,Kc="CCSafetyNetPlugin",ay={stringError:"Unterminated string in OpenCode config",bracketError:"Unmatched plugin array in OpenCode config"};function Yc(O){return En(O.env.get("XDG_CONFIG_HOME")||En(O.home,".config"),"opencode")}function oi(O){return O.env.get("OPENCODE_CONFIG_DIR")||Yc(O)}function si(O){return ri.map((j)=>En(oi(O),j))}function Eo(O){return[...new Set([oi(O),Yc(O)])].flatMap((j)=>ri.map((q)=>En(j,q)))}function Zc(O){return En(O.env.get("XDG_CACHE_HOME")||En(O.home,".cache"),"opencode","packages",Pt)}function Qc(O){ry(Zc(O),{recursive:!0,force:!0})}async function Xc(O){let j=(await hn(["opencode","--version"],{stdoutOnly:!0})).trim(),q=/^(?:opencode\s+)?v?(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/.exec(j),X=Number(q?.[1]),ne=Number(q?.[2]),te=Number(q?.[3]);if(!q||X!==1&&X!==2||X===1&&(ne<18||ne===18&&te<29)||X===2&&ne===0&&te<6)throw Error(`OpenCode 1.18.29+ or 2.0.6+ is required; found ${j||"an unknown version"}.`);if(X===2){for(let ke of si(O)){if(!Ro(ke))continue;let xe=ai(ti(ke,"utf-8"),ke);if(["plugin","plugins"].some((Ee)=>{let $e=n(xe,Ee);return Array.isArray($e)&&$e.some((Le)=>Io(Le)&&(typeof Le==="string"?Le:n(Le,"package"))!==Pt)}))throw Error(`Change the cc-safety-net package spec in ${ke} to ${Pt}, preserving its options, then retry. Adding another spec would create a duplicate plugin ID.`)}let de=(await hn(["opencode","plugin","add",Pt],{stdoutOnly:!0})).includes("is already configured in");if(de)await ni();return{operation:de?"update":"install",commands:de?[["opencode","plugin","update",Pt]]:[],afterInstall:async()=>{let ke=await ni();if(!/^cc-safety-net\s+\S+\s+cc-safety-net@latest\s*$/m.test(ke))throw Error("OpenCode did not load cc-safety-net from cc-safety-net@latest. Run `opencode plugin list` for details.");let xe=["--param",`location[directory]=${process.cwd()}`];await hn(["opencode","api","integration.list",...xe]);let Re=await hn(["opencode","api","plugin.list",...xe],{stdoutOnly:!0}),Ee=ii(Re);if(Ee)throw Error(Ee);if(!ed(Re).some(nd))throw Error("OpenCode lists no active cc-safety-net for this directory. Run `opencode api plugin.list` for details.")}}}let le=Eo(O).some((ce)=>{let de=d(ce,pn);return de.kind==="ok"&&Ao(de.value)});return Qc(O),{operation:le?"reinstall":"install",commands:[["opencode","plugin","-g","-f",Pt]],afterInstall:()=>cy(O)}}function ed(O){return ly(O).filter((j)=>n(j,"id")===Pr||Io(n(n(j,"source"),"target"))).map((j)=>n(j,"state"))}function nd(O){return n(O,"status")==="active"}function ii(O){let j=ed(O);if(j.some(nd))return;let q=j.find((X)=>n(X,"status")==="failed");if(!q)return;return`OpenCode reports cc-safety-net failed: ${String(n(q,"error")).split(`
`)[0]}`}function ly(O){if(!O)return[];try{let j=n(JSON.parse(O),"data");return Array.isArray(j)?j:[]}catch{return[]}}async function ni(O=1){let j=await hn(["opencode","plugin","list"],{stdoutOnly:!0});if(/^cc-safety-net\s|\scc-safety-net@latest\s*$/m.test(j)||O===sy)return j;return await new Promise((q)=>setTimeout(q,iy)),ni(O+1)}async function cy(O){let j=En(Zc(O),"node_modules",Pr),q=En(j,"package.json");if(!Ro(q))throw Error(`The OpenCode plugin cache at ${j} is missing its package, so OpenCode would load nothing and fail open. Run \`opencode plugin -g -f ${Pt}\` for details.`);let X=n(JSON.parse(ti(q,"utf-8")),"main");if(typeof X!=="string")throw Error(`The cached OpenCode plugin at ${j} declares no "main" entry.`);let ne=En(j,X);if(typeof(await import(oy(ne).href))[Kc]==="function")return;throw Error(`The cached OpenCode plugin at ${ne} does not export a callable ${Kc}, so OpenCode would load nothing and fail open.`)}function ai(O,j){try{return JSON.parse(pn(O))}catch(q){if(q instanceof SyntaxError)throw Error(`Failed to parse OpenCode config ${j}: ${q.message}`);throw q}}function Io(O){let j=typeof O==="string"?O:n(O,"package");return typeof j==="string"&&(j===Pr||j.startsWith(`${Pr}@`))}function Ao(O){return["plugin","plugins"].some((j)=>{let q=n(O,j);return Array.isArray(q)&&q.some(Io)})}function dy(O,j){let X=["plugin","plugins"].flatMap((ne)=>{let te=Pl(O,ne,ay);if(!te)return[];let le=[],ce=0,de=te.start+1,ke=O.slice(te.start+1,te.end).matchAll(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|[^"\s{}[\],/]+|[{}[\],]/g);for(let xe of ke){if(xe[0].startsWith("//")||xe[0].startsWith("/*"))continue;let Re=te.start+1+xe.index;if(ce===0)de=Re;if(xe[0]==="{"||xe[0]==="[")ce++;if(xe[0]==="}"||xe[0]==="]")ce--;if(ce!==0||xe[0]===",")continue;let Ee=Re+xe[0].length;if(Io(JSON.parse(pn(O.slice(de,Ee)))))le.push({start:de,end:Ee})}return le}).sort((ne,te)=>ne.start-te.start).reverse().reduce((ne,te)=>{let le=/^(?:\s|\/\/[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)*,/.exec(ne.slice(te.end));if(le?.[0].includes("/")){let ce=te.end+le[0].length-1;return ne.slice(0,te.start)+ne.slice(te.end,ce)+ne.slice(ce+1)}return Sl(ne,te)},O);return ai(X,j),X}function td(O){Qc(O);let j=Eo(O),q=j.find((te)=>Ro(te)),X=[],ne=[];for(let te of j){if(!Ro(te))continue;try{let le=ti(te,"utf-8");if(!Ao(ai(le,te)))continue;sn(te,dy(le,te)),ne.push(te)}catch(le){X.push(le instanceof Error?le.message:String(le))}}if(X.length>0)throw Error(X.join(`
`));return{path:ne[0]??q??En(oi(O),ri[0]),alreadyInstalled:ne.length>0}}function Xt(O){let j=[];for(let q of O.openCodeVersion?.startsWith("2.")?si(O.environment):Eo(O.environment))if(uy(q))try{let X=py(q,"utf-8"),ne=pn(X),te=JSON.parse(ne);if(Ao(te)){let le=ii(O.openCodePluginListOutput);if(le)return{platform:"opencode",status:"disabled",method:"opencode api plugin.list",configPath:q,errors:[...j,le]};return{platform:"opencode",status:"configured",method:"plugin array",configPath:q,errors:j.length>0?j:void 0}}}catch(X){j.push(`Failed to parse ${my(q)}: ${X instanceof Error?X.message:String(X)}`)}return{platform:"opencode",status:"n/a",errors:j.length>0?j:void 0}}import{join as rd}from"node:path";var sd="dist/pi/index.js",od=new Set([sd,"index.js"]),fy=/[*?[\]{}]/;function li(O){let j=O.env.get("PI_CODING_AGENT_DIR");return rd(j?N(j,O.home):rd(O.home,".pi","agent"),"settings.json")}function ci(O){if(typeof O!=="string")return!1;return O==="npm:cc-safety-net"||O.startsWith("npm:cc-safety-net@")}function gy(O){if(!Array.isArray(O)||O.length===0)return!1;if(!O.every((X)=>typeof X==="string"))return!1;let j=(X)=>O.some((ne)=>ne.startsWith(X)&&ne.slice(1).replace(/^\.[/\\]/,"")===sd);if(j("-"))return!1;if(j("+"))return!0;let q=O.filter((X)=>!/^[-+!]/.test(X));return(q.length===0||q.some((X)=>od.has(X)))&&!O.some((X)=>X.startsWith("!")&&(od.has(X.slice(1))||fy.test(X)))}function _o(O){let j=li(O.environment),q=d(j);if(q.kind==="unreadable")return{platform:"pi",status:"not-inspected"};if(q.kind==="missing")return{platform:"pi",status:"n/a"};let X=n(q.value,"packages");if(!Array.isArray(X))return{platform:"pi",status:"n/a"};let ne=X.find((le)=>ci(typeof le==="string"?le:n(le,"source")));if(ne===void 0)return{platform:"pi",status:"n/a"};let te=n(ne,"extensions");if(te!==void 0&&!gy(te))return{platform:"pi",status:"disabled",method:"package config",configPath:j,errors:["npm:cc-safety-net is installed but its extension is disabled in Pi settings"]};return{platform:"pi",status:"configured",method:"package config",configPath:j}}import{existsSync as hy}from"node:fs";import{join as id}from"node:path";var $t={configName:"Qwen Code settings",command:yn["qwen-code"],timeout:30,userHandlerFieldNames:["onFailure"]};function To(O){return id(O.env.get("QWEN_HOME")||id(O.home,".qwen"),"settings.json")}function ad(O){return br($t.configName,O)}function ld(O){return uo(To(O),$t)}function cd(O){return po(To(O),$t)}function dd(O){let j=To(O.environment);if(!hy(j))return{platform:"qwen-code",status:"n/a",configPath:j};let q=ad(j);if(typeof q==="string")return{platform:"qwen-code",status:"n/a",configPath:j,errors:[q]};let X=Hn(q.preToolUse,$t.command);if(!X)return{platform:"qwen-code",status:"n/a",configPath:j};if(q.config.disableAllHooks===!0)return{platform:"qwen-code",status:"disabled",method:"hook config",configPath:j,errors:[`"disableAllHooks" is true in ${j}, so Qwen Code runs no hooks`]};let ne=Mn(X,$t.command,$t.timeout);return{platform:"qwen-code",status:"configured",method:"hook config",configPath:j,errors:ne.length>0?ne:void 0}}import{join as yy}from"node:path";var ud="cc-safety-net",di="Copilot CLI plugin";function vy(O){return typeof O==="string"?O.split("/"):[]}function pd(O){let j=yy(O.environment.home,".vscode","agent-plugins","installed.json"),q=d(j);if(q.kind==="unreadable")return{platform:"vscode",status:"not-inspected"};let X=q.kind==="ok"?n(q.value,"installed"):void 0;if(Array.isArray(X)&&X.some((te)=>n(te,"name")===ud||vy(n(te,"relativePath")).includes(ud)))return{platform:"vscode",status:"configured",method:"plugin config",configPath:j};let ne=oo(O);if(O.vscodeVersion&&ne.status==="configured"&&ne.method==="plugin config")return{platform:"vscode",status:"configured",method:di,configPath:ne.configPath};return{platform:"vscode",status:"n/a"}}var by={amp:ul,"antigravity-cli":ml,"claude-code":vl,codex:wl,"copilot-cli":oo,cursor:zl,"deepseek-harness":kt,devin:tc,droid:dc,"gemini-cli":uc,"grok-build":wc,"hermes-agent":$c,"kimi-code":Co,"mistral-vibe":Lc,"oh-my-pi":xo,openclaw:Jc,opencode:Xt,pi:_o,"qwen-code":dd,vscode:pd};function er(O,j,q){let X={...q,cwd:j,environment:O};return Fr.map((ne)=>wy(by[ne](X)))}function wy(O){if(O.status==="not-inspected")return{platform:O.platform,detected:!1,configured:!1,inspectionStatus:"not-inspected"};return{platform:O.platform,detected:O.status!=="n/a",configured:O.status==="configured",inspectionStatus:O.status!=="n/a"?"verified":O.errors&&O.errors.length>0?"failed":"not-applicable",method:O.method,configPath:O.configPath,configPaths:O.configPaths,errors:O.errors}}import{join as ky}from"node:path";var Cy=Object.freeze([{command:"git reset --hard",description:"git reset --hard",expectBlocked:!0},{command:"rm -rf /",description:"rm -rf /",expectBlocked:!0},{command:"rm -rf ./node_modules",description:"rm in cwd (safe)",expectBlocked:!1}]),xy=Object.freeze({state:"ready",diagnostics:Object.freeze([]),ruleMetadata:Object.freeze({}),policy:Object.freeze({rules:Object.freeze([]),transparentWrappers:Object.freeze([]),heredocDataWrappers:Object.freeze([]),commandTools:Object.freeze([]),safety:Object.freeze({level:"standard"}),worktreeMode:!1,destructiveCommandProtectionEnabled:!0,destructiveCommandRuleOverrides:Object.freeze({}),destructiveCommandAllowPaths:Object.freeze([]),secretProtection:Object.freeze({enabled:!0,disabledRules:Object.freeze([]),denyPaths:Object.freeze([]),allowPaths:Object.freeze([])})})}),Sy={strict:!1,paranoidRm:!1,paranoidInterpreters:!1,worktreeMode:!1,effectiveLevel:"standard",capabilities:{fail_closed:{enabled:!1,source:"preset",sources:[]},paranoid_rm:{enabled:!1,source:"preset",sources:[]},paranoid_interpreters:{enabled:!1,source:"preset",sources:[]}}};function md(O){let j=ky(O.tmpdir,"cc-safety-net-self-test"),q=Cy.map((X)=>{let ne=V(O,p("self-test",{command:X.command},{kind:"command",shell:"auto"},{configCwd:j,executionCwd:j},X.command),{guard:{dependencies:{loadPolicySnapshot:()=>xy,getModes:()=>Sy,findPolicyMutation:()=>null}},audit:{agent:"self-test",getSessionId:()=>{return}}}),te=X.expectBlocked?"blocked":"allowed",le=ne.decision.kind==="deny"?"blocked":"allowed";return{command:X.command,description:X.description,expected:te,actual:le,passed:te===le,reason:ne.decision.kind==="deny"?ne.decision.reason:void 0,ruleId:ne.decision.kind==="deny"?ne.decision.ruleId:void 0}});return{passed:q.filter((X)=>X.passed).length,failed:q.filter((X)=>!X.passed).length,total:q.length,results:q}}function ui(O){let j=mn({label:"doctor",booleans:{json:["--json"],skipUpdateCheck:["--skip-update-check"]}},O);if(an(j.errors))return null;return{json:j.flags.json,skipUpdateCheck:j.flags.skipUpdateCheck}}async function fd(O,j={}){let q=await pr(!j.json,()=>{let X=Ry(O,j);return{ready:X,finish:()=>X}},()=>ur(),{loadingMessage:"Checking system status…"});if(j.json)console.log(JSON.stringify(q,null,2));else Ey(q);return q.engineSelfTest.failed>0||q.findings.some((X)=>X.severity==="error")?1:0}async function Ry(O,j){let q=j.cwd??process.cwd(),X=await qr((je)=>Xt({environment:O,cwd:q,openCodeVersion:je}).status!=="n/a",void 0,q),ne=er(O,q,{ampPluginListOutput:X.ampPluginListOutput,codexPluginListOutput:X.codexPluginListOutput,copilotCliVersion:X.versions["copilot-cli"],vscodeVersion:X.versions.vscode,openCodeVersion:X.versions.opencode,openCodePluginListOutput:X.openCodePluginListOutput}),te=xa(O,q),le=Sa(O),ce=w(O,{cwd:q}),de=ce.policy,ke=k(de,O.env),xe=Z(de,ke.capabilities),Re=Ur(O,7),Ee=il(O,q),$e=[Bt(q),qt(O)].filter((je)=>Py(je)),Le=j.skipUpdateCheck?{currentVersion:dn(),latestVersion:null,updateAvailable:!1}:await Fn(),Ne={hooks:ne,engineSelfTest:md(O),userConfig:te.userConfig,projectConfig:te.projectConfig,configState:rt(ce),effectiveRules:te.effectiveRules,environment:le,effectiveSafety:{selectedPreset:de.safety.level,level:ke.effectiveLevel,capabilities:ke.capabilities,ruleOverrides:de.destructiveCommandRuleOverrides,weakenedRuleOverrides:Object.entries(xe).filter(([,je])=>je.source==="rule_override"&&je.override==="off"&&je.inheritedEnabled&&je.changesInherited).map(([je])=>je),ruleCounts:{stored:Object.keys(de.destructiveCommandRuleOverrides).length,effective:Object.values(xe).filter((je)=>je.changesInherited).length},...ce.policyScopes?{policyScopes:ce.policyScopes}:{}},...Ee.length>0?{v2Leftovers:Ee}:{},...$e.length>0?{legacyConfigs:$e}:{},posture:Fa(O,te.userConfig.path),activity:Re,update:Le,system:X};return{...Ne,findings:Ra(Ne)}}function Ey(O){console.log(),console.log(Ia(O.hooks)),console.log(),console.log(Aa(O.engineSelfTest)),console.log(),console.log(_a(O)),console.log(),console.log(Ta(O.environment)),console.log(),console.log($a(O)),console.log(),console.log(Oa(O.findings)),console.log(),console.log(Da(O.activity)),console.log(),console.log(La(O.system)),console.log(),console.log(Na(O.update)),console.log(ja(O))}import{existsSync as Iy}from"node:fs";var Ay=/^[A-Za-z0-9_@%+=:,./-]+$/,pi="Usage: cc-safety-net explain [--json] [--cwd <path>] [--shell <auto|posix|powershell>] <command>",_y=["auto","posix","powershell"];function mi(O){let j=mn({label:"explain",booleans:{json:["--json"]},values:{cwd:["--cwd"],shell:["--shell"]},positionals:"tail"},O);if(an(j.errors))return console.error(pi),console.error("Pass -- before a command that starts with dashes."),null;if(j.values.cwd!==void 0&&!Iy(j.values.cwd))return console.error(`Error: --cwd path does not exist: ${j.values.cwd}`),null;let q=_y.find((ne)=>ne===j.values.shell);if(j.values.shell!==void 0&&!q)return console.error(`Error: --shell must be auto, posix, or powershell, got: ${j.values.shell}`),console.error(pi),null;let X=j.positionals.length===1?j.positionals[0]:j.positionals.map((ne)=>Ay.test(ne)?ne:`'${ne.replaceAll("'",q==="powershell"?"''":"'\\''")}'`).join(" ");if(!X)return console.error("Error: No command provided"),console.error(pi),null;return{json:j.flags.json,cwd:j.values.cwd,shell:q,command:X}}function gd(O){return{dh:O?"=":"═",dv:O?"|":"║",dtl:O?"+":"╔",dtr:O?"+":"╗",dbl:O?"+":"╚",dbr:O?"+":"╝",h:O?"-":"─",v:O?"|":"│",tl:O?"+":"┌",tr:O?"+":"┐",bl:O?"+":"└",br:O?"+":"┘",sh:O?"=":"━"}}function hd(O,j){let X=j-18;return[`${O.dtl}${O.dh.repeat(j)}${O.dtr}`,`${O.dv}  Command Analysis${" ".repeat(X)}${O.dv}`,`${O.dbl}${O.dh.repeat(j)}${O.dbr}`]}function yd(O,j=0){return`[${O.map((X,ne)=>Ea(X,ne,j)).join(",")}]`}function Rr(O,j,q=70){let X=O.split(" "),ne=[],te="";for(let le of X)if(te&&te.length+le.length+1>q)ne.push(te),te=le;else te=te?`${te} ${le}`:le;if(te)ne.push(te);return ne.map((le,ce)=>ce===0?le:`${j}${le}`)}function vd(O,j,q){let X=(ne,...te)=>({lines:["",`STEP ${j} ${q.h} ${ne}`,...te],incrementStep:!0});switch(O.type){case"parse":case"tmpdir-check":case"cwd-change":case"segment-skipped":return null;case"env-strip":return X("Strip environment variables",`  Removed: ${O.envVars.map((ne)=>`${ne}=<redacted>`).join(", ")}`,`  Tokens:  ${JSON.stringify(O.output)}`);case"leading-tokens-stripped":return X("Strip wrappers",`  Removed: ${O.removed.join(", ")}`,`  Tokens:  ${JSON.stringify(O.output)}`);case"shell-wrapper":return X("Detect shell wrapper",`  Wrapper: ${O.wrapper} -c`,`  Inner:   ${O.innerCommand}`);case"interpreter":return X("Detect interpreter",`  Interpreter: ${O.interpreter}`,`  Code:        ${O.codeArg}`,...O.paranoidBlocked?["  Result:      ✗ BLOCKED (paranoid mode)"]:[]);case"busybox":return X("Busybox wrapper",`  Subcommand: ${O.subcommand}`);case"transparent-wrapper":return X("Transparent wrapper",`  Wrapper: ${O.wrapper}`,`  Tokens:  ${JSON.stringify(O.output)}`);case"recurse":return{lines:[],incrementStep:!1};case"script-file":return X("Read script file",`  Path: ${O.path}`,`  Size: ${O.bytes} bytes`);case"rule-check":return X("Match rules",`  Rule:   ${O.rule}()`,`  Result: ${O.matched?"MATCHED":"No match"}`);case"worktree-relaxation":return X("Worktree relaxation",`  Mode:   ${r.worktree.name}`,`  Git cwd: ${O.gitCwd}`,"  Result: Allowed local discard in linked worktree");case"temp-root-relaxation":return X("Temp-root relaxation",`  Git cwd: ${O.gitCwd}`,"  Result: Allowed git discard in a temp-root repository");case"fallback-scan":return O.embeddedCommandFound?X("Fallback scan",`  Found: ${O.embeddedCommandFound}`):null;case"custom-rules-check":return O.rulesChecked?X("Custom rules",`  Result: ${O.matched?"MATCHED":"No match"}`):null;case"dangerous-text":return O.matched?X("Dangerous text check",`  Token:  ${O.token}`,"  Result: MATCHED"):null;case"strict-unparseable":return X("Strict mode check",`  Command: ${O.rawCommand}`,"  Result:  ✗ UNPARSEABLE");case"error":return{lines:["",`ERROR: ${O.message}`],incrementStep:!1};default:return O}}function fi(O,j){let q=gd(j?.asciiOnly??!1),X=58,ne=[],te=1;ne.push(...hd(q,58)),ne.push("");let le=O.trace.steps.find((Le)=>Le.type==="error");if(le){ne.push("ERROR"),ne.push(`  ${le.message}`),ne.push(""),ne.push("RESULT"),ne.push(`  Status: ${O.result==="blocked"?Ue.red("BLOCKED"):Ue.green("ALLOWED")}`),ne.push(""),ne.push("CONFIG");let Le=O.configSource??"none";return ne.push(`  Path: ${Le}`),ne.join(`
`)}let ce=O.trace.steps.find((Le)=>Le.type==="parse");if(ce){ne.push("INPUT"),ne.push(`  ${ce.input}`),ne.push(""),ne.push(`STEP ${te} ${q.h} Split shell commands`),te++;for(let Le=0;Le<ce.segments.length;Le++){let Ne=ce.segments[Le];if(Ne){let je=Math.random();ne.push(`  Segment ${Le+1}: ${yd(Ne,je)}`)}}}let de=O.trace.segments,ke=de.length>1;for(let Le of de){if(ke){ne.push("");let Fe=ce?.segments[Le.index]?.join(" ")??"",nn=` Segment ${Le.index+1}${Fe?": ":""}`,tn=54-nn.length-1,en=Fe.length>tn?`${Fe.substring(0,tn-1)}…`:Fe,on=`${nn}${en} `,_n=Fe?`${nn}${Ue.cyan(en)} `:on,zn=58-on.length,Ji=Math.floor(zn/2),mm=zn-Ji;ne.push(`${q.sh.repeat(Ji)}${_n}${q.sh.repeat(mm)}`)}if(Le.steps.find((Fe)=>Fe.type==="segment-skipped")){ne.push(""),ne.push("  (skipped — prior segment blocked)");continue}let je=!1,Ve=!1;for(let Fe of Le.steps){let nn=vd(Fe,te,q);if(nn){if(Ve=!0,Fe.type==="recurse"){ne.push("");let tn=" RECURSING ",en=58-tn.length-4;ne.push(`  ${q.tl}${q.h}${tn}${q.h.repeat(en)}`),ne.push(`  ${q.v}`),je=!0;continue}for(let tn of nn.lines)ne.push(je?`  ${q.v} ${tn}`:tn);if(nn.incrementStep)te++}}if(je)ne.push(`  ${q.v}`),ne.push(`  ${q.bl}${q.h.repeat(56)}`);if(!Ve)ne.push(""),ne.push(`  ${Ue.green("✓")} Allowed (no matching rules)`)}if(ne.push(""),ne.push("RESULT"),O.result==="blocked"){if(ne.push(`  Status: ${Ue.red("BLOCKED")}`),O.customRule){if(ne.push(`  Rule: ${O.customRule.id}`),O.customRule.rulebook)ne.push(`  Rulebook: ${O.customRule.rulebook.name} ${O.customRule.rulebook.version}`);if(O.customRule.source)ne.push(`  Source: ${O.customRule.source}`);if(O.customRule.override)ne.push(`  Override: reason ${O.customRule.override.reason}`)}if(O.reason){let Le=Rr(O.reason,"          ");ne.push(`  Reason: ${Le[0]}`);for(let Ne=1;Ne<Le.length;Ne++)ne.push(Le[Ne]??"")}}else ne.push(`  Status: ${Ue.green("ALLOWED")}`);ne.push(""),ne.push("CONFIG");let xe=O.configSource??"none",Re=O.configValid?"":" (invalid)";ne.push(`  Path: ${xe}${Re}`);let Ee=O.safetyPresetScope;ne.push(`  Safety preset: ${O.selectedPreset??"standard"}${Ee?` (${Br(Ee)})`:""}`),ne.push(`  Effective capabilities: ${O.effectiveLevel}`);let $e=Object.entries(O.destructiveCommandRuleOverrides??{});if(ne.push(`  Rule customizations: ${$e.length}`),O.ruleActivation)ne.push(`  Rule activation: ${O.ruleActivation.id} — ${O.ruleActivation.enabled?"on":"off"} via ${O.ruleActivation.source}`);return ne.join(`
`)}function gi(O){return JSON.stringify(O,null,2)}import{resolve as Dy}from"node:path";var bd=512,wd={maxTextLength:2048,maxListLength:128,maxObjectProperties:128,maxDepth:16},Ty=["AKIA","ASIA","ghp_","gho_","ghu_","ghs_","ghr_","github_pat_","glpat-","xox","npm_","pypi-","rk_","sk-","sk_","gsk_","xai-","pplx-","bastn_","tgp_v1_","flp_","wfr_","fw_","fwp_","tp-","psk-"];function vi(O){let j=0,q={allocateSegment(){return j++},getNextSegmentIndex(){return j},branch(){let X=O.fork(),ne=vi(X);return{trace:ne,adopt(){O.replaceSegmentEvents(X.finish().events),j=ne.getNextSegmentIndex()}}},recordGlobal(X){O.record({scope:"global",step:X})},recordSegment(X,ne=q.currentSegmentIndex){if(ne===void 0)return;O.record({scope:"segment",segmentIndex:ne,step:X})}};return q}function bi(O=new Set){let j=[];return{record(q){if(j.length>=bd)return;$o(q.step,O,wd),j.push({...q,step:hi(q.step,wd,O)})},fork(){return bi(O)},replaceSegmentEvents(q){j.splice(0,j.length,...[...j.filter((X)=>X.scope==="global"),...q].slice(0,bd))},finish(){return{events:j}}}}function $o(O,j,q,X=0,ne=new WeakSet){if(typeof O==="string"){let ce=O.slice(0,q.maxTextLength);if(!ft(ce))return;for(let de of Tt(ce))for(let ke of de.match(/[^\s"'()$]+/g)??[])j.add(kd(ke));return}if(!O||typeof O!=="object"||X>=q.maxDepth||ne.has(O))return;if(ne.add(O),Array.isArray(O)){let ce=Math.min(O.length,q.maxListLength);for(let de=0;de<ce;de++)$o(O[de],j,q,X+1,ne);return}let te=0,le=new Set;for(let ce in O){if(!Object.hasOwn(O,ce))continue;if(te>=q.maxObjectProperties)break;te++,$o(ce,j,q);let de=yi(ce,q,j);if(le.has(de))continue;le.add(de),$o(O[ce],j,q,X+1,ne)}}function hi(O,j,q,X=0,ne=new WeakSet){if(typeof O==="string")return yi(O,j,q);if(!O||typeof O!=="object")return O;if(X>=j.maxDepth)return;if(ne.has(O))return;if(ne.add(O),Array.isArray(O)){let ce=[],de=Math.min(O.length,j.maxListLength);for(let ke=0;ke<de;ke++)ce.push(hi(O[ke],j,q,X+1,ne));return ce}let te={},le=0;for(let ce in O){if(!Object.hasOwn(O,ce))continue;if(le>=j.maxObjectProperties)break;le++;let de=yi(ce,j,q);if(Object.hasOwn(te,de))continue;Object.defineProperty(te,de,{value:hi(O[ce],j,q,X+1,ne),enumerable:!0,configurable:!0,writable:!0})}return te}function yi(O,j,q){let X=O.slice(0,j.maxTextLength),ne=ft(X)?pt(X):X,te=q.size>0?Oy(ne,q):ne;return($y(te)?ze(te):te).slice(0,j.maxTextLength)}function $y(O){return O.includes("PRIVATE KEY")||O.includes("://")||O.includes("eyJ")||O.includes(":")&&/(?:authorization|cookie|x-api-key|api-key|(?:^|\s)(?:-u|--user)(?:\s|=))/i.test(O)||O.length>=14&&Ty.some((j)=>O.includes(j))||O.length>=49&&/\b[a-f0-9]{32}\.[A-Za-z0-9]{16}\b/.test(O)}function Oy(O,j){return O.replace(/[^\s"'()$]+/g,(q)=>j.has(kd(q))?"<redacted>":q)}function kd(O){let j=2166136261,q=2166136261;for(let X=0;X<O.length;X++)j=Math.imul(j^O.charCodeAt(X),16777619),q=Math.imul(q^O.charCodeAt(O.length-X-1),16777619);return`${j>>>0}:${q>>>0}:${O.length}`}function Er(O,j={},q){let X=Dy(j.cwd??process.cwd()),ne=j.policySnapshot??w(q,{cwd:X,userConfigDir:j.userConfigDir}),te=k(ne.policy,q.env),le=Me({policySnapshot:ne,effectiveCapabilities:te.capabilities,worktreeMode:te.worktreeMode}),ce={effectiveLevel:le.effectiveLevel,selectedPreset:ne.policy.safety.level,...ne.policyScopes?{safetyPresetScope:ne.policyScopes.levelScope}:{},effectiveCapabilities:le.effectiveCapabilities,destructiveCommandRuleOverrides:ne.policy.destructiveCommandRuleOverrides},{configSource:de,configValid:ke}=Ly(q,{cwd:X,userConfigDir:j.userConfigDir});if(!O||!O.trim())return{trace:{steps:[{type:"error",message:"No command provided"}],segments:[]},result:"allowed",configSource:de,configValid:ke,...ce};let xe=j.shell??"auto",Re=R(O,xe);if(Re.status==="limited")throw new C;let Ee=xe==="auto"&&Re.dialect==="powershell"?R(O,"posix"):Re,$e=Lt(Ee),Le=bi(),Ne=vi(Le);Ne.recordGlobal({type:"parse",input:O,segments:$e.map((zn)=>[...zn])});let je=p("Bash",{command:O},{kind:"command",shell:xe},{configCwd:X,executionCwd:X},O),Ve=F(je,{environment:q,trace:Ne,dependencies:{loadPolicySnapshot:()=>ne}}),Fe=Ve.decision.kind==="deny"?Ve.decision:null;if(Fe&&(Ve.stage==="policy-protection"||Ve.stage==="secret-protection"))return{trace:{steps:[],segments:[{index:0,steps:[{type:"rule-check",rule:Ny(Fe),matched:!0,reason:Fe.reason}]}]},result:"blocked",reason:A(Fe.reason),segment:A(Cd(Fe,O)),ruleId:A(Fe.ruleId),configSource:de,configValid:ke,...ce};let nn=Ne.getNextSegmentIndex();if(Fe&&nn>0&&nn<$e.length)Ne.recordSegment({type:"segment-skipped",index:nn,reason:"prior-segment-blocked"},nn);let tn=Le.finish(),en=Fe?.ruleId??jy(je,ne,te,q),on=Y.find((zn)=>zn.id===en&&zn.activationCapability),_n=on?le.policy.effectiveDestructiveCommandRules[on.id]:void 0;return{trace:Hy(tn),result:Fe?"blocked":"allowed",reason:Fe?A(Fe.reason):void 0,segment:Fe?A(Cd(Fe,O)):void 0,ruleId:Fe?A(Fe.ruleId):void 0,customRule:Fy(My(Fe?.ruleId,ne)),configSource:de,configValid:ke,...ce,...on&&_n?{ruleActivation:{id:on.id,..._n}}:{}}}function Cd(O,j){return O.evidence?.segment??j}function Ny(O){if(O.reason===at)return"policy-protection:findPolicyConfigMutationTargetInSemanticFacts";if(O.reason===st)return"policy-apply-protection:findPolicyApplyInvocationInSemanticFacts";if(O.reason===v)return"git-metadata-protection:findGitMetadataMutationTargetInSemanticFacts";return"secret-protection:findSensitiveTargetInSemanticFacts"}function Ly(O,j){let q=oe(O,j);for(let[X,ne]of[[q.projectConfigPath,q.projectConfigTarget],[q.userConfigPath,q.userConfigTarget]])try{if(s(ne)===null)continue;return{configSource:X,configValid:Gt(ne).errors.length===0}}catch(te){if(te instanceof o)return{configSource:X,configValid:!1};throw te}return{configSource:null,configValid:!0}}function jy(O,j,q,X){let ne=j.policy,te=we({...ne,destructiveCommandProtectionEnabled:!0,destructiveCommandRuleOverrides:{...ne.destructiveCommandRuleOverrides,...Object.fromEntries(Y.flatMap((ce)=>ce.activationCapability?[[ce.id,"on"]]:[]))}},j.state==="degraded"?{diagnostics:j.diagnostics,reason:j.reason}:void 0),le=F(O,{environment:X,dependencies:{loadPolicySnapshot:()=>te,getModes:()=>({...q,strict:!0,paranoidRm:!0,paranoidInterpreters:!0,capabilities:{fail_closed:{...q.capabilities.fail_closed,enabled:!0},paranoid_rm:{...q.capabilities.paranoid_rm,enabled:!0},paranoid_interpreters:{...q.capabilities.paranoid_interpreters,enabled:!0}}}),findSensitiveTarget:()=>null}});return le.decision.kind==="deny"?le.decision.ruleId:void 0}function Fy(O){if(!O)return;return{id:A(O.id),...O.rulebook?{rulebook:{name:A(O.rulebook.name),version:A(O.rulebook.version)}}:{},...O.source?{source:A(O.source)}:{},...O.override?{override:{type:"reason",reason:A(O.override.reason)}}:{}}}function Hy(O){let j=O.events.flatMap((X)=>X.scope==="global"?[X.step]:[]),q=new Map;for(let X of O.events){if(X.scope!=="segment")continue;let ne=q.get(X.segmentIndex)??{index:X.segmentIndex,steps:[]};ne.steps.push(X.step),q.set(X.segmentIndex,ne)}return{steps:j,segments:[...q.values()]}}function My(O,j){let q=O?.replace(/^custom\./,"");if(!q||!j.policy.rules.some((X)=>X.name===q))return;return j.ruleMetadata[q]??Object.freeze({id:q})}function xd(O){return new Promise((j)=>{process.stdout.write(`${O}
`,()=>j())})}async function Sd(O,j){let q=mi(j);if(!q)return 1;try{let X=Er(q.command,{cwd:q.cwd,shell:q.shell},O),ne=!!process.env.NO_COLOR||!process.stdout.isTTY;return await xd(q.json?gi(X):fi(X,{asciiOnly:ne})),0}catch(X){let ne=Uy(X instanceof h?X.cause:X);if(ne===void 0)throw X;if(q.json)return await xd(JSON.stringify({error:ne})),1;return console.error(ne),1}}function Uy(O){if(O instanceof C)return O.message;if(O instanceof B)return O.message;if(O instanceof b)return O.message;if(O instanceof a&&u[O.kind].errorCode==="path-canonicalization-limit")return"Path canonicalization work limit exceeded.";return}var Pd="2.14.0",Nn="  ",nr="cc-safety-net";function wi(O){let j=Math.max(...O.map(([q])=>q.length))+2;return O.map(([q,X])=>`${Nn}${q.padEnd(j)}${X}`)}function Pn(O,j){return`${Nn}${O.padEnd(Math.max(40,O.length+2))}${j}`}function tr(O,j=console.log){let q=[`${nr} ${O.name}`,"",`${Nn}${O.description}`,"","USAGE:",`${Nn}${nr} ${O.usage}`,""];if(O.subcommands?.length)q.push("SUBCOMMANDS:",...wi(O.subcommands.map((X)=>[X.usage,X.description])),"");if(O.options.length)q.push("OPTIONS:",...wi(O.options.map((X)=>[X.argument?`${X.flags} ${X.argument}`:X.flags,X.default?`${X.description} (default: ${X.default})`:X.description])),"");if(O.examples?.length)q.push("EXAMPLES:",...O.examples.map((X)=>`${Nn}${X}`));j(q.join(`
`))}function ki(){let O=[`${nr} v${Pd}`,"","Blocks destructive commands and secret access.","","COMMANDS:",...wi(is.map((j)=>[`${nr} ${j.usage}`,j.description])),"","GLOBAL OPTIONS:",`${Nn}-h, --help       Show help (use with command for command-specific help)`,`${Nn}-V, --version    Show version`,"","HELP:",`${Nn}${nr} help <command>     Show help for a specific command`,`${Nn}${nr} <command> --help   Show help for a specific command`,"","ENVIRONMENT VARIABLES:",Pn(`${r.level.name}=standard|strict|paranoid`,"Set session safety level"),Pn(`${r.worktree.name}=1`,"Allow local git discards in linked worktrees"),Pn(`${r.debug.name}=1`,"Print diagnostic messages to stderr"),Pn(`${r.auditScope.name}=all|blocked`,"Record all command decisions, or denials only"),Pn(`${r.projectTightenOnly.name}=1`,"Ignore project policy settings that weaken the user policy"),Pn(`${r.blockOnHookFailure.name}=1`,"Block a tool call when CC Safety Net fails before reaching a verdict"),Pn("CC_SAFETY_NET_HOME","Override rule config home directory"),"","LEGACY ENVIRONMENT VARIABLES (STILL SUPPORTED):",Pn(`${r.strict.name}=1`,"Force safety.overrides.fail_closed on"),Pn(`${r.paranoid.name}=1`,"Force paranoid_rm and paranoid_interpreters on"),Pn(`${r.paranoidRm.name}=1`,"Force safety.overrides.paranoid_rm on"),Pn(`${r.paranoidInterpreters.name}=1`,"Force safety.overrides.paranoid_interpreters on"),"","Documentation:        https://ccsafetynet.com/docs"];console.log(O.join(`
`))}function Rd(){console.log(Pd)}function Ir(O,j=console.log){let q=Mr(O);if(!q||q.name.toLowerCase()!==O.toLowerCase())return!1;return tr(q,j),!0}import{existsSync as Ho,readFileSync as Tu}from"node:fs";import{join as Fo}from"node:path";import*as Gn from"node:readline";function By(O){return O==="install"?"Install":"Uninstall"}function Gy(O){return O==="install"?"Installing":"Uninstalling"}function qy(O){return O==="install"?"into":"from"}function Ad(O){return O?.available===!0}function Vy(O,j){let q=new Set(j);return O.filter((X)=>q.has(X.target)).map((X)=>X.target)}function Ed(O,j,q){if(O.every((X)=>!X.available))return j;return Array.from({length:O.length},(X,ne)=>ne+1).map((X)=>(j+X*q+O.length)%O.length).find((X)=>Ad(O[X]))}function Wy(O,j,q){if(q.ctrl&&q.name==="c")return"interrupt";if(q.name==="escape"||j==="q")return"abort";if(O==="install"&&(j==="u"||j==="U"))return"update";if(q.name==="up"||j==="k")return"up";if(q.name==="down"||j==="j")return"down";if(q.name==="space"||j===" ")return"toggle";if(q.name==="return"||q.name==="enter")return"confirm";return null}function zy(O){return{cursor:O.findIndex((j)=>j.available),selected:[]}}function Jy(O,j,q){if(q==="confirm"||q==="update"||q==="abort"||q==="interrupt")return{state:O,done:q};if(q==="up")return{state:{...O,cursor:Ed(j,O.cursor,-1)}};if(q==="down")return{state:{...O,cursor:Ed(j,O.cursor,1)}};let X=j[O.cursor];if(!Ad(X))return{state:O};let ne=O.selected.includes(X.target)?O.selected.filter((te)=>te!==X.target):Vy(j,[...O.selected,X.target]);return{state:{...O,selected:ne}}}var _d="◉",Td="◯",$d=">",Od=" ";function Ky(O,j,q){return["",`${By(O)} CC Safety Net ${qy(O)}:`,"",...j.map((X,ne)=>{let te=q.selected.includes(X.target),le=ne===q.cursor,ce=te?_d:Td,de=le?$d:Od,ke=X.available?"":` (${X.unavailableReason??"not installed"})`,xe=`${ce} ${X.label}${ke}`,Re=!X.available?Ue.dim(xe):te?Ue.green(xe):le?Ue.bold(xe):xe;return`${de} ${Re}`}),"",O==="install"?"Space: select  Enter: confirm  u: update installed  Up/Down: move  q/Esc: cancel":j.some((X)=>X.available)?"Space: select  Enter: confirm  Up/Down: move  q/Esc: cancel":`No selectable integrations found for ${O}. q/Esc: close`].join(`
`)}var Id=["global-hook","plugin"];function Yy(O,j,q={}){let X=q.color!==!1?Ue.bold:(te)=>te;return["","Install the Kimi Code integration as:","",...[`Global hook — ${j?"already installed; selecting it reports the current state":"write the hook into ~/.kimi-code/config.toml now"}`,"Native Kimi plugin — print the steps to run inside Kimi Code"].map((te,le)=>{let ce=le===O,de=`${ce?_d:Td} ${te}`;return`${ce?$d:Od} ${ce?X(de):de}`}),"","Enter: confirm  Up/Down: move  q/Esc: cancel"].join(`
`)}function Dd(O){let{input:j,output:q}=O;Gn.emitKeypressEvents(j);let X=j.isRaw===!0;j.setRawMode(!0),j.resume();let ne=0,te=()=>{if(ne===0)return;Gn.moveCursor(q,0,-ne),Gn.cursorTo(q,0),Gn.clearScreenDown(q)},le=()=>{te();let ce=O.render();q.write(`${ce}
`),ne=ce.split(`
`).length};return new Promise((ce)=>{let de=(xe)=>{j.off("keypress",ke),j.setRawMode(X),j.pause(),te(),ce(xe)};function ke(xe,Re){O.onKey(xe,Re,{finish:de,draw:le})}j.on("keypress",ke),le()})}function Nd(O={}){let j=0;return Dd({input:O.input??process.stdin,output:O.output??process.stdout,render:()=>Yy(j,O.globalHookInstalled===!0),onKey:(q,X,ne)=>{if(X.ctrl&&X.name==="c"){ne.finish(null),(O.onInterrupt??(()=>process.kill(process.pid,"SIGINT")))();return}if(X.name==="escape"||q==="q")return ne.finish(null);if(X.name==="return"||X.name==="enter")return ne.finish(Id[j]);if(X.name==="up"||X.name==="down"||q==="k"||q==="j")j=(j+1)%Id.length,ne.draw()}})}function Oo(O=process.stdin,j=process.stdout){return Boolean(O.isTTY&&j.isTTY&&typeof O.setRawMode==="function")}function Ld(O,j,q={}){let X=q.output??process.stdout,ne=zy(j);return Dd({input:q.input??process.stdin,output:X,render:()=>Ky(O,j,ne),onKey:(te,le,ce)=>{let de=Wy(O,te,le);if(!de)return;let ke=Jy(ne,j,de);if(ne=ke.state,ke.done==="interrupt"){ce.finish(null),(q.onInterrupt??(()=>process.kill(process.pid,"SIGINT")))();return}if(ke.done==="abort")return ce.finish(null);if(ke.done==="update")return ce.finish("update");if(ke.done==="confirm"){if(ne.selected.length===0){X.write("\x07"),ce.draw();return}ce.finish([...ne.selected]),X.write(`${Gy(O)} selected integrations...
`);return}ce.draw()}})}import{existsSync as jd,lstatSync as Qy,mkdirSync as Xy,mkdtempSync as ev,readdirSync as nv,readFileSync as or,rmSync as No}from"node:fs";import{basename as tv,dirname as rv,join as kn}from"node:path";import{fileURLToPath as ov}from"node:url";var Ci="// cc-safety-net managed Amp plugin. Do not edit. Reinstall with: npx -y cc-safety-net install --amp",Nt="cc-safety-net",jt="cc-safety-net/index.ts";import{spawn as Zy}from"node:child_process";var xi=(O,j)=>{let q=Yn([...O],process.env);return new Promise((X)=>{let ne=Zy(q.cmd,q.args,{cwd:j,stdio:["ignore","pipe","pipe"],windowsVerbatimArguments:q.windowsVerbatimArguments}),te=Ss(ne),le=!1,ce=setTimeout(()=>{le=!0,ne.kill()},120000);ne.on("error",(de)=>{clearTimeout(ce),X({status:null,errorCode:de.code,stdout:te.stdout,stderr:[de.message,te.stderr].filter(Boolean).join(`
`)})}),ne.on("close",(de)=>{clearTimeout(ce),X({status:le?null:de,errorCode:le?"ETIMEDOUT":void 0,stdout:te.stdout,stderr:te.stderr})})})};var rr="cc-safety-net.ts",Si=kn("amp",jt);function sv(O){return kn(O.home,".config","amp","plugins","cc-safety-net.ts")}function iv(){let O=rv(ov(import.meta.url)),j=kn(O,Si),q=kn(O,"..",Si),X=kn(O,"..","..","..","dist",Si);return[j,q,X]}function av(O=iv()){let j=O.find((q)=>jd(q)&&Qy(q).isFile());if(!j)throw Error("Packaged Amp plugin artifact not found. Reinstall cc-safety-net and try again.");return j}function Fd(O){try{return JSON.parse(O)}catch{return}}function Lo(O){return O.subarray(0,Buffer.byteLength(Ci)).toString("utf-8")===Ci}async function Ar(O,j,q){let X=await O(j,q);if(X.status===0)return X;throw Error([`Failed to run ${j.join(" ")}${X.status===null?"":` (exit ${X.status})`}.`,[X.stdout,X.stderr].filter(Boolean).join(`
`).trim()].filter(Boolean).join(`
`))}async function Hd(O){let j=await O(["amp","plugins","repositories","--json"]);if(j.status===null)throw Error(`${j.errorCode==="ENOENT"?'Amp CLI not found. Install the amp CLI, sign in with "amp login", and rerun install --amp.':`amp plugins repositories --json did not finish (${j.errorCode??"terminated"}). Check that the amp CLI responds and rerun install --amp.`}
${j.stderr}`.trim());if(j.status!==0)throw Error(`Failed to run amp plugins repositories --json (exit ${j.status}). Sign in with "amp login" and rerun install --amp.
${[j.stdout,j.stderr].filter(Boolean).join(`
`)}`.trim());let q=Fd(j.stdout),X=(Array.isArray(q)?q:[]).filter((ne)=>n(ne,"scope")==="user"&&n(ne,"exists")===!0&&n(ne,"viewerCanWrite")===!0).map((ne)=>n(ne,"cloneRef")).find((ne)=>typeof ne==="string"&&ne.length>0);if(!X)throw Error('Your Amp account has no writable Personal Plugins repository. Sign in with "amp login", open Amp once to create it, and rerun install --amp.');return X}async function Md(O,j,q){let X=ev(kn(j.tmpdir,"cc-safety-net-amp-"));try{return await Ar(O,["amp","clone","user-plugins",X]),await q(X)}finally{No(X,{recursive:!0,force:!0})}}function Pi(O){return`rerun ${O==="overwrite"?"install":"uninstall"} --amp`}function Ud(O,j,q){let X=kn(O,j),ne=c(X);if(!ne)return;if(ne.isSymbolicLink()||!ne.isFile())throw Error(`Refusing to ${q} ${j} in your Amp personal plugins repository: not a regular file. Remove it there and ${Pi(q)}.`);let te=or(X);if(Lo(te))return te;throw Error(`Refusing to ${q} unmanaged file ${j} in your Amp personal plugins repository. Remove it there and ${Pi(q)}.`)}function Bd(O,j){let q=kn(O,Nt),X=c(q);if(!X)return;if(X.isSymbolicLink()||!X.isDirectory())throw Error(`Refusing to ${j} ${Nt} in your Amp personal plugins repository: not a regular directory. Remove it there and ${Pi(j)}.`);return Ud(O,jt,j)}function lv(O){let j=kn(O,rr),q=c(j);if(!q||q.isSymbolicLink()||!q.isFile())return;let X=or(j);return Lo(X)?X:void 0}async function Gd(O,j,q,X){if(await Ar(O,q,j),(await Ar(O,["git","status","--porcelain"],j)).stdout.trim()==="")return!1;return await Ar(O,["git","-c","commit.gpgsign=false","-c","user.name=cc-safety-net","-c","user.email=cc-safety-net@localhost","commit","-m",X],j),await Ar(O,["git","push","origin","HEAD"],j),!0}function Do(O,j){cv(O,j),dv(O,j)}function qd(O,j){if(j==="keep")return;throw Error(`Local Amp plugin ${O} is not a managed copy and masks the personal plugin. Remove it and rerun install --amp.`)}function cv(O,j){let q=sv(O),X=c(q);if(!X)return;if(!X.isSymbolicLink()&&X.isFile()&&Lo(or(q))){No(q);return}qd(q,j)}function dv(O,j){let q=kn(O.home,".config","amp","plugins",Nt),X=c(q);if(!X)return;if(!X.isSymbolicLink()&&X.isDirectory()&&uv(q)){No(q,{recursive:!0});return}qd(q,j)}function uv(O){let j=tv(jt);if(nv(O).join("\x00")!==j)return!1;let q=kn(O,j),X=c(q);return!!X&&!X.isSymbolicLink()&&X.isFile()&&Lo(or(q))}function pv(O){let j=f(O);if(!jd(j))return"";let q=Fd(or(j,"utf-8"));if(!q||typeof q!=="object"||Array.isArray(q))return"";return`;globalThis.__CC_SAFETY_NET_EMBEDDED_POLICY__ = ${JSON.stringify(I(q,O.home))};
`}async function Vd(O,j=av(),q=xi){let X=Buffer.concat([or(j),Buffer.from(pv(O),"utf-8")]),ne=await Hd(q);return Md(q,O,async(te)=>{let le=`${ne}/${Nt}`,ce=Bd(te,"overwrite"),de=Ud(te,rr,"overwrite");if(ce?.equals(X)&&!de)return Do(O,"fail"),{path:le,alreadyInstalled:!0};if(Xy(kn(te,Nt),{recursive:!0}),sn(kn(te,jt),X),de)No(kn(te,rr));let ke=await Gd(q,te,["git","add","--",jt,...de?[rr]:[]],`chore: update cc-safety-net plugin to v${dn()}`);return Do(O,"fail"),{path:le,alreadyInstalled:!ke}})}async function Wd(O,j=xi){let q=await Hd(j);return Md(j,O,async(X)=>{let ne=Bd(X,"remove"),te=lv(X),le=`${q}/${te&&!ne?rr:Nt}`;if(!ne&&!te)return Do(O,"keep"),{path:le,alreadyInstalled:!1};return await Gd(j,X,["git","rm","--",...ne?[jt]:[],...te?[rr]:[]],`chore: remove cc-safety-net plugin v${dn()}`),Do(O,"keep"),{path:le,alreadyInstalled:!0}})}import{existsSync as Ri,readFileSync as mv}from"node:fs";var fv=yn["antigravity-cli"],gv="https://github.com/kenryu42/cc-safety-net/tree/plugin";function zd(O){return{commands:[["agy","plugin","install",gv],...vs(O.home)?[["agy","plugin","enable",mr]]:[]],operation:Ri(Yr(O.home))?"update":"install"}}function Jd(O){return{commands:Ri(Yr(O.home))?[["agy","plugin","uninstall",mr]]:[],afterUninstall:()=>{Ei(O)}}}function hv(O){let j=!1;for(let q of Object.values(O)){if(!e(q)||!Array.isArray(q.PreToolUse))continue;q.PreToolUse=q.PreToolUse.flatMap((X)=>{if(!e(X)||!Array.isArray(X.hooks))return[X];let ne=X.hooks.filter((te)=>!e(te)||te.command!==fv);if(ne.length!==X.hooks.length)j=!0;return ne.length===0?[]:[{...X,hooks:ne}]})}return j}function Ei(O){let j=Kr(O.home);if(!Ri(j))return;let q=yv(j);if(!hv(q))return;return sn(j,`${JSON.stringify(q,null,2)}
`),`Removed the legacy Antigravity CLI hook from ${j}`}function yv(O){try{let j=JSON.parse(mv(O,"utf-8"));if(!e(j))throw Error("Antigravity hooks config must be a JSON object");return j}catch(j){if(j instanceof SyntaxError)throw Error(`Failed to parse Antigravity hooks config ${O}: ${j.message}`);throw j}}import{existsSync as _i,readlinkSync as kv}from"node:fs";import{join as qn}from"node:path";import{spawn as vv}from"node:child_process";var In=Tn.map((O)=>({target:O.id,flag:O.flag,label:un(O.id),probeCommand:O.probeCommand}));function Ii(O){let j=new Set(O);return In.map((q)=>q.target).filter((q)=>j.has(q))}async function Kd(O,j){for(let q of O)await j(q)}var bv=5000;function sr(O){return O.join(" ")===lr.join(" ")?wv(O):za(O[0],process.env)}function wv(O){return new Promise((j)=>{let q=Yn([...O],process.env),X=vv(q.cmd,q.args,{env:process.env,stdio:"ignore",windowsVerbatimArguments:q.windowsVerbatimArguments}),ne=!1,te=(ce)=>{if(ne)return;ne=!0,clearTimeout(le),j(ce)},le=setTimeout(()=>{X.kill(),te(!1)},bv);X.on("error",()=>te(!1)),X.on("close",(ce)=>te(ce===0))})}function Yd(O=sr,j={}){let q=new Set(j.configuredTargets??[]);return Promise.all(In.map(async(X)=>({target:X.target,flag:X.flag,label:X.label,...Qd(j.action,await O(X.probeCommand)||X.target==="cursor"&&await O(ca),q.has(X.target))})))}function Zd(O,j){let q=new Set(j.configuredTargets??[]);return O.map((X)=>({...X,...Qd(j.action,X.available,q.has(X.target))}))}function Qd(O,j,q){if(O==="uninstall")return q?{available:!0}:{available:!1,unavailableReason:"not installed"};if(O==="install"&&q)return{available:!1,unavailableReason:"already installed"};if(!j)return{available:!1,unavailableReason:"CLI not installed"};return{available:!0}}var Vn="cc-safety-net",tu=["npx","-y",aa],ru=600000,Xd="DeepSeek Harness",eu=["@deepseek-ai","dsh-desktop"],ou="Quit DeepSeek Harness Desktop, then run this command again: Desktop plugins can only change while it is closed.",Ai=(O)=>`DeepSeek Harness Desktop is not in its default location, so ${O} ${Vn} from its Plugins page.`,su=(O,j)=>_i(qn(Ce(O),j,"package.json"));function Ti(O,j){let q=j.platform??process.platform,X=su(O,"desktop"),ne=q==="darwin"?[qn(O.home,"Applications"),j.systemApplications??"/Applications"].map((te)=>qn(te,`${Xd}.app`,"Contents","Resources","runtime","cli","bin","dsh")):q==="win32"?[qn(O.env.get("LOCALAPPDATA")||qn(O.home,"AppData","Local"),"Programs",Xd,"resources","runtime","cli","bin","dsh.cmd")]:[];return{profile:X,cli:X?ne.find((te)=>_i(te)):void 0}}function iu(O,j=process.platform){if(j==="win32")return _i(qn(O.env.get("APPDATA")||qn(O.home,"AppData","Roaming"),...eu,"lockfile"));let q=Cv(qn(O.home,"Library","Application Support",...eu,"SingletonLock")),X=Number(/-(\d+)$/.exec(q??"")?.[1]);return Number.isInteger(X)&&X>0&&xv(X)}function Cv(O){try{return kv(O)}catch{return}}function xv(O){try{return process.kill(O,0),!0}catch(j){return j.code==="EPERM"}}async function au(O,j={}){let q=Ti(O,j);if(q.cli&&iu(O,j.platform))throw Error(ou);let X=!q.cli||su(O,"web")||await(j.probe??sr)(lr),ne=[...q.cli?[{profile:"desktop",label:"Desktop",dsh:[q.cli]}]:[],...X?[{profile:"web",label:"web",dsh:tu}]:[]],te=Be(O);return{operation:ne.every((le)=>te.some((ce)=>ce.name===le.profile))?"reinstall":"install",timeoutMs:ru,commands:ne.map((le)=>[...le.dsh,"plugin","--profile",le.profile,"add",`${Vn}@${dn()}`]),afterInstall:async()=>{let le=new Set(Be(O).filter((de)=>de.enabled).map((de)=>de.name)),ce=ne.filter((de)=>!le.has(de.profile));if(ce.length>0)throw Error(`DeepSeek Harness installed ${Vn} in the ${nu(ce)} but did not enable it. Enable it from the Plugins page.`)},message:[`Added ${Vn} to the DeepSeek Harness ${nu(ne)}.`,...q.profile&&!q.cli?[Ai("add")]:[]].join(`
`)}}function nu(O){return`${O.map((j)=>j.label).join(" and ")} profile${O.length>1?"s":""}`}function lu(O,j={}){let q=new Set(Be(O).map((te)=>te.name));if(!q.has("desktop")&&!q.has("web"))throw Error(`${Vn} is not installed in the DeepSeek Harness web or Desktop profile`);let X=q.has("desktop")?Ti(O,j).cli:void 0,ne=q.has("desktop")&&!X;if(ne&&!q.has("web"))throw Error(Ai("remove"));if(X&&iu(O,j.platform))throw Error(ou);return{timeoutMs:ru,commands:[...X?[[X,"plugin","--profile","desktop","remove",Vn]]:[],...q.has("web")?[[...tu,"plugin","--profile","web","remove",Vn]]:[]],...ne?{afterUninstall:()=>{throw Error(`Removed ${Vn} from the DeepSeek Harness web profile, but ${Ai("remove")}`)}}:{}}}function cu(O,j,q={}){let X=Ti(j,q).cli!==void 0;return O.map((ne)=>ne.target==="deepseek-harness"&&X?{...ne,available:!0,unavailableReason:void 0}:ne)}import{existsSync as Sv,readdirSync as Pv,rmSync as Rv}from"node:fs";import{join as Ev}from"node:path";function du(O,j=process.platform,q){if(!Sv(O))return;let X=j==="win32"?/^bunx-\d+-cc-safety-net@/:new RegExp(`^bunx-${process.getuid?.()??0}-cc-safety-net@`);Pv(O).filter((ne)=>ne!==q&&X.test(ne)).forEach((ne)=>{Rv(Ev(O,ne),{recursive:!0,force:!0})})}import{existsSync as uu,readdirSync as Iv,rmSync as Av}from"node:fs";import{join as ir}from"node:path";function jo(O,j=process.platform){let q=ir(O.env.get("npm_config_cache")||(j==="win32"?ir(O.env.get("LOCALAPPDATA")||ir(O.home,"AppData","Local"),"npm-cache"):ir(O.home,".npm")),"_npx");if(!uu(q))return;Iv(q).filter((X)=>uu(ir(q,X,"node_modules","cc-safety-net"))).forEach((X)=>{Av(ir(q,X),{recursive:!0,force:!0})})}import{existsSync as yu,mkdirSync as Tv,readFileSync as vu}from"node:fs";import{dirname as $v,join as hu}from"node:path";function _v(O,j){if(O[j]!=="#")return j;let q=O.indexOf(`
`,j+1);return q===-1?O.length:q+1}function $i(O,j,q){let X=new RegExp(`^(\\s*)${j}\\s*=\\s*\\[`),ne=0;for(let te of O.split(`
`)){if(/^\s*\[/.test(te))return;let le=X.exec(te);if(le){let ce=ne+le[0].lastIndexOf("[");return{start:ce,end:ks(O,ce,{skipComment:_v,...q})}}ne+=te.length+1}return}function pu(O,j,q){let X=O.slice(0,j.end).trimEnd(),ne=xl(O,j.end),te=ne===""?"     ":`${ne}  `,le=!X.endsWith("[")&&!X.endsWith(",");return`${X}${le?",":""}
${te}${q}${O.slice(j.end)}`}function mu(O,j,q){let X=O.indexOf(q,j.start);if(X===-1||X>j.end)return O;return`${O.slice(0,X)}${O.slice(X+q.length).replace(/^\s*,/,"")}`}function fu(O,j){let q=new RegExp(`^\\s*${j}\\s*=\\s*\\[\\s*]\\s*(?:#.*)?$`),X=O.split(`
`),ne=X.findIndex((ce)=>/^\s*\[/.test(ce)),te=ne===-1?X:X.slice(0,ne),le=ne===-1?[]:X.slice(ne);return[...te.filter((ce)=>!q.test(ce)),...le].join(`
`)}function gu(O,j,q){let X=new RegExp(`^\\s*\\[\\[${j}]]\\s*$`,"m");return O.split(/(?=^\s*\[)/m).filter((ne)=>!X.test(ne)||!ne.includes(q)).join("").trimEnd()}var _r=yn["kimi-code"],Oi=`[[hooks]]
event = "PreToolUse"
command = "${_r}"`,bu=`{ event = "PreToolUse", command = "${_r}" }`,wu={stringError:"Unterminated string in Kimi Code config",bracketError:"Unmatched hooks array in Kimi Code config"};function ku(O){return hu(O.env.get("KIMI_CODE_HOME")??hu(O.home,".kimi-code"),"config.toml")}function Ov(O){let j=$i(O,"hooks",wu);if(j&&O.slice(j.start+1,j.end).trim())return pu(O,j,bu);let q=fu(O,"hooks").trimEnd();if(q==="")return`${Oi}
`;return`${q}

${Oi}
`}function Cu(O){let j=ku(O);if(Tv($v(j),{recursive:!0}),!yu(j))return sn(j,`${Oi}
`),{path:j,alreadyInstalled:!1};let q=vu(j,"utf-8");if(q.includes(_r))return{path:j,alreadyInstalled:!0};return sn(j,Ov(q)),{path:j,alreadyInstalled:!1}}function xu(O){let j=ku(O);if(!yu(j))return{path:j,alreadyInstalled:!1};let q=vu(j,"utf-8");if(!q.includes(_r))return{path:j,alreadyInstalled:!1};let X=$i(q,"hooks",wu),ne=X?mu(q,X,bu):`${gu(q,"hooks",_r)}
`;return sn(j,ne),{path:j,alreadyInstalled:!0}}import{mkdirSync as Dv}from"node:fs";import{join as Nv}from"node:path";function Lv(O,j){let{content:q,inline:X,hook:ne}=O;if(ne&&j){let de=ne.comma===void 0?q.slice(ne.end):q.slice(ne.end,ne.comma)+q.slice(ne.comma+1);return q.slice(0,ne.start)+de}if(ne)return[...ne.fields].reverse().reduce((de,[ke,xe])=>ke==="type"||ke==="match"?de.slice(0,xe.start)+JSON.stringify(tt[ke])+de.slice(xe.end):de,q);let te=Object.entries(tt).map(([de,ke])=>`${de} = "${ke}"`);if(X){let de=O.entries.at(-1),ke=de?.end??O.insert;return q.slice(0,ke)+(de?", ":"")+`{ ${te.join(", ")} }`+q.slice(ke)}let le=q.includes(`\r
`)?`\r
`:`
`,ce=q&&!q.endsWith(`
`)?le:"";return q+ce+["[[hooks]]",...te,""].join(le)}function Su(O,j){let q=Kt(O),X=Nv(q,"hooks.toml"),ne=c(X);if(ne&&!ne.isFile())throw Error(`Expected a regular file at ${X}`);let te=Cr(X);if("errors"in te&&te.errors?.[0])throw Error(te.errors[0]);let le="value"in te?te.value:Zs("");if(le.conflict)throw Error(`Another hook named ${tt.name} exists in ${X}`);if(j?!le.hook:le.active)return{path:X,alreadyInstalled:!j};let ce=Lv(le,j);return Dv(q,{recursive:!0}),sn(X,ce),{path:X,alreadyInstalled:j}}var Pu=(O)=>Su(O,!1),Ru=(O)=>Su(O,!0);var Di="safety-net@cc-marketplace",Eu=new Set(["antigravity-cli","claude-code","codex","copilot-cli","gemini-cli","hermes-agent","openclaw","opencode","pi","oh-my-pi"]),Iu=new Set(["antigravity-cli","cursor","devin","droid","grok-build","hermes-agent","kimi-code","mistral-vibe","qwen-code"]);function Ni(O){return/^\s*safety-net@cc-marketplace[^a-z0-9-][^\n]*installed,/m.test(O??"")}function $u(O){return/^\s*cc-safety-net[^a-z0-9-][^\n]*installed,/m.test(O??"")}function jv(O){return/^Marketplace `cc-marketplace`\s*$/m.test(O??"")}var Ou={"antigravity-cli":{installCommands:zd,uninstallCommands:Jd},"claude-code":{installCommands:(O)=>{let j=Xr(O,"cc-safety-net@cc-marketplace");return{commands:[...j?[["claude","plugin","marketplace","update","cc-marketplace"],["claude","plugin","update","cc-safety-net@cc-marketplace"]]:[["claude","plugin","marketplace","add","kenryu42/cc-marketplace"],["claude","plugin","marketplace","update","cc-marketplace"],["claude","plugin","install","cc-safety-net@cc-marketplace"]],...bs(O).status==="disabled"?[["claude","plugin","enable","cc-safety-net@cc-marketplace"]]:[]],cleanupCommands:Xr(O,Di)?[["claude","plugin","uninstall",Di]]:[],operation:j?"update":"install"}},uninstallCommands:[["claude","plugin","uninstall","cc-safety-net@cc-marketplace"],["claude","plugin","marketplace","remove","cc-marketplace"]]},codex:{installCommands:async(O,j)=>{let q=j??await hn(["codex","plugin","list","--marketplace","cc-marketplace"]),X=$u(q);return{commands:[X||jv(q)?["codex","plugin","marketplace","upgrade","cc-marketplace"]:["codex","plugin","marketplace","add","kenryu42/cc-marketplace"],["codex","plugin","add","cc-safety-net@cc-marketplace"]],cleanupCommands:Ni(q)?[["codex","plugin","remove","safety-net@cc-marketplace"]]:[],operation:X?"update":"install"}},uninstallCommands:[["codex","plugin","remove","cc-safety-net@cc-marketplace"],["codex","plugin","marketplace","remove","cc-marketplace"]],postInstallMessage:bl},"copilot-cli":{installCommands:async()=>{let O=await hn(["copilot","plugin","list"]),j=[...Tl(O)?[["copilot","plugin","uninstall","copilot-safety-net"]]:[],...$l(O)?[["copilot","plugin","uninstall",Il]]:[]];if(Al(O))return{commands:[["copilot","plugin","marketplace","update","cc-marketplace"],["copilot","plugin","update",Rn]],cleanupCommands:j,operation:"update"};return{commands:[_l(await hn(["copilot","plugin","marketplace","list"]))?["copilot","plugin","marketplace","update","cc-marketplace"]:["copilot","plugin","marketplace","add","kenryu42/cc-marketplace"],["copilot","plugin","install",Rn]],cleanupCommands:j,operation:"install"}},uninstallCommands:[["copilot","plugin","uninstall","cc-safety-net@cc-marketplace"],["copilot","plugin","marketplace","remove","cc-marketplace"]]},"gemini-cli":{installCommands:(O)=>{let j=Fs(O);if(j.status==="configured")return{commands:[["gemini","extensions","update","gemini-safety-net"]],operation:"update"};if(j.status==="disabled")return{commands:[["gemini","extensions","update","gemini-safety-net"],["gemini","extensions","enable","gemini-safety-net"]],operation:"update"};return{operation:"install",commands:[["gemini","extensions","install","https://github.com/kenryu42/gemini-safety-net","--consent"]]}},uninstallCommands:[["gemini","extensions","uninstall","gemini-safety-net"]]},openclaw:{beforeInstall:Xs,installCommands:(O)=>{let j=!Ho(Fo(xr(O),Cn));return{operation:j?"install":"reinstall",commands:Bc(),afterInstall:()=>Gc(j)}},uninstallCommands:[["openclaw","plugins","uninstall",ln,"--force"]],postInstallMessage:["Restart the OpenClaw Gateway to apply the change.","If plugins.allow is set in openclaw.json, it must also list cc-safety-net."].join(`
`)},opencode:{installCommands:Xc},pi:{installCommands:(O)=>({operation:_o({environment:O,cwd:process.cwd()}).status==="n/a"?"install":"reinstall",commands:[["pi","install","npm:cc-safety-net"]]}),uninstallCommands:[["pi","uninstall","npm:cc-safety-net"]]},"oh-my-pi":{installCommands:(O)=>({operation:xo({environment:O,cwd:process.cwd()}).status==="n/a"?"install":"reinstall",commands:[["omp","plugin","install","cc-safety-net"]]}),uninstallCommands:[["omp","plugin","uninstall","cc-safety-net"]]},"deepseek-harness":{installCommands:(O)=>au(O),uninstallCommands:(O)=>lu(O)}};function Du(O,j=(q)=>q){try{let q=JSON.parse(j(Tu(O,"utf-8")));if(!e(q))throw Error(`Settings file ${O} must be a JSON object`);return q}catch(q){if(q instanceof SyntaxError)throw Error(`Failed to parse ${O}: ${q.message}`);throw q}}function Fv(O){let j=Fo(hr(O),"settings.json");if(!Ho(j))return;let q=Du(j,pn),X=q.enabledPlugins;if(!e(X)||X[Rn]!==!1)return;let ne=Tu(j,"utf-8"),te=ne.replace(new RegExp(`("${Rn}"\\s*:\\s*)false`),"$1true");return X[Rn]=!0,sn(j,te!==ne?te:`${JSON.stringify(q,null,2)}
`),`Enabled ${Rn} plugin in ${j}`}function Hv(O){let j=li(O);if(!Ho(j))return;let q=Du(j);if(!Array.isArray(q.packages))return;let X=q.packages.find((ne)=>e(ne)&&ci(ne.source)&&("extensions"in ne));if(!X)return;return delete X.extensions,sn(j,`${JSON.stringify(q,null,2)}
`),`Enabled npm:cc-safety-net extensions in ${j}`}function Mv(O,j){let q=mn({label:j,booleans:Object.fromEntries(In.map((te)=>[te.target,[te.flag]]))},O),X=q.errors[0];if(X)throw Error(X);let ne=In.filter((te)=>q.flags[te.target]).map((te)=>te.target);if(ne.length!==1)throw Error(`Choose exactly one ${j} target: ${In.map((te)=>te.flag).join(", ")}`);return ne[0]}async function Nu(O,j=Vt){let[q,X,ne,te]=await Promise.all([j(["amp","plugins","list"],30000),j(["codex","plugin","list","--marketplace","cc-marketplace"],30000),j(["copilot","--version"]),j(["code","--version"])]);return{codexPluginListOutput:X,hooks:er(O,process.cwd(),{ampPluginListOutput:q,codexPluginListOutput:X,copilotCliVersion:ne,vscodeVersion:te})}}async function Uv(O,j,q=Vt){let X=await Nu(O,q);return X.hooks.filter((ne)=>j==="install"?ne.configured:ne.detected&&ne.method!==lo||ne.inspectionStatus==="not-inspected").filter((ne)=>!Fu(ne)).filter((ne)=>ne.platform!=="codex"||!Ni(X.codexPluginListOutput)||$u(X.codexPluginListOutput)).map((ne)=>ne.platform)}function Bv(O,j,q,X){if(q.length>0||!X.selectTargets&&!Oo(X.input,X.output))return{finish:async()=>[Mv(q,j)]};let ne=X.detectConfiguredTargets??(()=>Uv(O,j,X.fetchVersion)),te=X.probeTargets??sr,le=Promise.all([Yd((ce)=>ce[0]==="vibe"&&O.paths.isDirectory(Kt(O))||te(ce)).then((ce)=>cu(ce,O)),ne()]);return{ready:le,finish:async()=>{let[ce,de]=await le,ke=Zd(ce,{action:j,configuredTargets:de}),xe=X.selectTargets?await X.selectTargets(j,_u(j,ke)):await Ld(j,_u(j,ke),{input:X.input,output:X.output});if(xe==="update")return xe;if(!xe||xe.length===0)return null;return Ii(xe)}}}async function Gv(O,j,q=!1,X){let ne=Ou[O];ne.beforeInstall?.(j);let te=await ne.installCommands(j,X);return await Ps(te.commands,{timeoutMs:te.timeoutMs}),await Fl(te.cleanupCommands??[]),await te.afterInstall?.(),{message:[`${te.operation==="update"||q?"Updated":"Installed"} ${un(O)} integration`,te.message??ne.postInstallMessage].filter(Boolean).join(`
`),installed:te.operation==="install"&&!q}}async function qv(O,j){let q=Ou[O];if(!q.uninstallCommands)throw Error(`${un(O)} uninstall is not supported`);let X=typeof q.uninstallCommands==="function"?q.uninstallCommands(j):{commands:q.uninstallCommands};return await Ps(X.commands,{timeoutMs:X.timeoutMs}),X.afterUninstall?.(),`Uninstalled ${un(O)} integration`}function Vv(O){let j=td(O);return j.alreadyInstalled?`Uninstalled OpenCode plugin from ${j.path}`:`OpenCode plugin not installed in ${j.path}`}var Lu={cursor:{install:ql,uninstall:Vl},devin:{install:ec,uninstall:nc},droid:{install:lc,uninstall:cc},"grok-build":{install:yc,uninstall:vc},"kimi-code":{install:Cu,uninstall:xu},"mistral-vibe":{install:Pu,uninstall:Ru},"qwen-code":{install:ld,uninstall:cd}};function Wv(O,j,q,X=!1){if(O==="install"&&!X)jo(q);let ne=Lu[j][O](q),te=un(j),le=O!=="install"?"Uninstalled":X?"Updated":"Installed";return{message:O==="install"&&ne.alreadyInstalled?X?`${te} hook up to date in ${ne.path}`:`${te} hook already installed in ${ne.path}`:O==="uninstall"&&!ne.alreadyInstalled?`${te} hook not installed in ${ne.path}`:`${le} ${te} hook ${O==="install"?"in":"from"} ${ne.path}`,installed:O==="install"&&!X&&!ne.alreadyInstalled}}var ju={amp:{install:Vd,uninstall:Wd,restartNote:'Amp personal plugins apply to every Amp session, including Orb threads. Restart Amp or run "plugins: reload" to apply the change.'},"hermes-agent":{install:Sc,uninstall:Pc,afterInstall:async(O)=>{let j=zs(O);return await hn(["hermes","plugins","enable",xn,"--no-allow-tool-override"]),!j},beforeUninstall:async(O)=>{Ws(O);try{await hn(["hermes","plugins","disable",xn])}catch(j){console.warn(`${j instanceof Error?j.message:String(j)}
Removing the plugin files anyway; ${xn} may still be listed in the Hermes config.`)}},restartNote:"Restart Hermes to apply the change."}};async function zv(O,j,q,X=!1){let ne=ju[j];if(O==="uninstall")await ne.beforeUninstall?.(q);let te=O==="install"?await ne.install(q):await ne.uninstall(q),le=O==="install"&&await ne.afterInstall?.(q),ce=un(j),de=!le&&(O==="install"&&te.alreadyInstalled||O==="uninstall"&&!te.alreadyInstalled);return{message:[de?O==="install"?`${ce} plugin ${X?"up to date":"already installed"} at ${te.path}`:`${ce} plugin not installed at ${te.path}`:`${O!=="install"?"Uninstalled":X?"Updated":"Installed"} ${ce} plugin ${O==="install"?"at":"from"} ${te.path}`,de?void 0:ne.restartNote].filter(Boolean).join(`
`),installed:O==="install"&&!X&&!de}}var Jv={"antigravity-cli":{afterInstall:Ei},"copilot-cli":{afterInstall:Fv},cursor:{afterUninstall:Ml},"hermes-agent":{beforeInstall:(O,j)=>{if(!j)jo(O)}},openclaw:{beforeUninstall:Xs},pi:{afterInstall:Hv}};function Kv(O){return O in Lu}function Yv(O){return O in ju}var Au=["Install CC Safety Net as a native Kimi Code plugin:","","  1. Start Kimi Code and run: /plugins install https://github.com/kenryu42/cc-safety-net/tree/plugin","     Confirm the trust prompt; it defaults to cancel.","  2. Run /reload, or start a new session.","","Note: Kimi Code hooks are fail-open. When the hook process cannot start, crashes, or times","out, Kimi Code allows the tool call."].join(`
`),Zv={install:["Install CC Safety Net from inside VS Code:","","  1. Open this link, or add kenryu42/cc-marketplace under Chat Customizations > Plugins >","     Manage Marketplaces:","       vscode://chat-plugin/add-marketplace?ref=kenryu42%2Fcc-marketplace",'  2. Choose "VS Code" as the install location and trust the marketplace.',"  3. Install cc-safety-net from the plugin list.","","With GitHub Copilot CLI installed, `cc-safety-net install --copilot-cli` covers VS Code too:","VS Code loads Copilot CLI plugins."].join(`
`),uninstall:["VS Code has no uninstall for agent plugins. Switch cc-safety-net off under","Chat Customizations > Plugins: a plugin that is switched off runs no hooks.","A copy that GitHub Copilot CLI installed is removed with:","  cc-safety-net uninstall --copilot-cli"].join(`
`)};function Fu(O){return O.platform==="kimi-code"&&O.method===ko}function Hu(O){return Co({environment:O,cwd:process.cwd()}).method==="hook config"}function Qv(O){if(!Hu(O))return Au;return[Au,"",Ue.red(["CAUTION: the global Kimi Code hook is installed and will run alongside the plugin.","After the plugin is active, remove it with: cc-safety-net uninstall --kimi-code"].join(`
`))].join(`
`)}function _u(O,j){return j.map((q)=>O==="install"&&q.target==="kimi-code"&&q.unavailableReason==="already installed"?{...q,available:!0,unavailableReason:void 0,label:`${q.label} (global hook installed)`}:q)}function Xv(O,j){if(O.selectKimiInstallMethod)return O.selectKimiInstallMethod();if(!Oo(O.input,O.output))return Promise.resolve("global-hook");return Nd({input:O.input,output:O.output,globalHookInstalled:Hu(j)})}async function Mu(O,j,q,X=!1,ne){if(j==="vscode")return{message:Zv[O]};let te=Jv[j];if(O==="install")te?.beforeInstall?.(q,X);if(O==="uninstall")te?.beforeUninstall?.(q);if(Yv(j))return zv(O,j,q,X);let le=Kv(j)?Wv(O,j,q,X):O==="install"?await Gv(j,q,X,ne):{message:j==="opencode"?Vv(q):await qv(j,q)},ce=O==="install"?await te?.afterInstall?.(q):await te?.afterUninstall?.(q);return ce?{...le,message:`${le.message}
${ce}`}:le}function eb(O){let j=mn({label:"update"},O).errors[0];if(j)throw Error(j)}async function nb(O,j=Vt){let q=await Nu(O,j),X=Fo(hr(O),"installed-plugins");return{targets:Ii([...q.hooks.filter((te)=>te.platform!=="copilot-cli"&&te.detected&&te.method!==lo&&te.method!==_s&&te.method!==di).map((te)=>te.platform),...[eo,El,Rl].flatMap((te)=>Ho(Fo(X,...te))?["copilot-cli"]:[]),...Xr(O,Di)?["claude-code"]:[],...Ni(q.codexPluginListOutput)?["codex"]:[]]),codexPluginListOutput:q.codexPluginListOutput,kimiPlugin:q.hooks.some(Fu)}}async function tb(O){let j=l(),q=O.output??process.stdout,X=(O.scriptPath??process.argv[1]??"").split(/[\\/]/),ne=X.find(($e)=>/^bunx-\d+-/.test($e)),te=ne!==void 0||X.includes("_npx")?null:(O.checkLatestVersion??Fn)(),le=async()=>{let $e=te&&await te;if($e?.updateAvailable)q.write(`
Update available: cc-safety-net ${$e.currentVersion} → ${$e.latestVersion}. Update this CLI with your package manager, e.g. \`npm i -g cc-safety-net@latest\` for a global install.
`)},ce=nb(j,O.fetchVersion??Vt).then(async($e)=>{let Le=new Set($e.targets);return{targets:$e.targets,codexPluginListOutput:$e.codexPluginListOutput,kimiPlugin:$e.kimiPlugin,available:new Map(await Promise.all(In.filter((Ne)=>Le.has(Ne.target)&&Eu.has(Ne.target)).map(async(Ne)=>[Ne.target,await sr(Ne.probeCommand)])))}}),de=await pr(O.showBanner??!0,()=>({ready:ce,finish:()=>ce}),()=>ur({input:O.input??process.stdin,output:q}),{loadingMessage:"Checking installed integrations…",output:q}),ke=await Promise.resolve().then(()=>(du(j.tmpdir,process.platform,ne),null)).catch(($e)=>Tr($e));if(de.targets.length===0){if(q.write("No installed integrations found. Run `cc-safety-net install` to set one up.\n"),ke!==null)console.error(ke);return await le(),ke===null?0:1}let xe=de.targets.some(($e)=>Iu.has($e))?await Promise.resolve().then(()=>(jo(j),null)).catch(($e)=>Tr($e)):null,Re=await zr(Promise.all(de.targets.map(($e)=>{if($e==="kimi-code"&&de.kimiPlugin)return Promise.resolve({message:"Kimi Code plugin skipped: update it in Kimi Code from /plugins (Installed tab, select cc-safety-net, press Enter)",failed:!1});if($e==="vscode")return Promise.resolve({message:"VS Code plugin skipped: update it in VS Code under Chat Customizations > Plugins",failed:!1});if(Eu.has($e)&&!de.available.get($e))return Promise.resolve({message:`${un($e)} not found; skipped`,failed:!1});if(xe!==null&&Iu.has($e)&&$e!=="antigravity-cli")return Promise.resolve({message:xe,failed:!0});return Mu("install",$e,j,!0,de.codexPluginListOutput).then((Le)=>({message:Le.message,failed:!1}),(Le)=>({message:Tr(Le),failed:!0}))})),{loadingMessage:`Updating ${de.targets.length} integration${de.targets.length===1?"":"s"}…`,output:q}),Ee=ke===null?Re:[...Re,{message:ke,failed:!0}];return Ee.forEach(($e)=>$e.failed?console.error($e.message):q.write(`${$e.message}
`)),await le(),Ee.some(($e)=>$e.failed)?1:0}function Li(O,j={}){return Promise.resolve().then(()=>eb(O)).then(()=>tb(j)).catch((q)=>(console.error(Tr(q)),1))}async function $r(O,j,q={}){try{let X=l(),ne=await pr(!0,()=>Bv(X,O,j,q),()=>ur({input:q.input??process.stdin,output:q.output??process.stdout}),{loadingMessage:O==="install"?"Checking available integrations…":"Checking installed integrations…",output:q.output??process.stdout});if(!ne)return(q.output??process.stdout).write(`Cancelled: nothing was ${O}ed.
`),0;if(ne==="update")return(q.runUpdate??(()=>Li([],{fetchVersion:q.fetchVersion,input:q.input,output:q.output,showBanner:!1})))();let te=q.output??process.stdout,le=!1;if(await Kd(ne,async(ce)=>{if(ce==="kimi-code"&&O==="install"){let ke=await Xv(q,X);if(ke===null){te.write(`Cancelled: Kimi Code integration was not installed.
`);return}if(ke==="plugin"){te.write(`${Qv(X)}
`);return}}let de=await zr(Mu(O,ce,X),{loadingMessage:`${O==="install"?"Installing":"Uninstalling"} ${un(ce)} integration…`,output:te});if(te.write(`${de.message}
`),de.installed)le=!0}),le&&Oo(q.input,te))te.write(`Verify your setup in a new session at https://ccsafetynet.com/verify
`);return 0}catch(X){return console.error(Tr(X)),1}}function Tr(O){let j=O instanceof Error?O.message:String(O),q=typeof O==="object"&&O!==null&&"code"in O?O.code:null;if(q==="EACCES"||q==="EPERM")return`${j}
Check file permissions for the target config file and parent directory.`;if(q==="ENOENT")return`${j}
Check that the target config path and parent directory exist.`;if(q==="ENOTDIR")return`${j}
Check that every parent path component is a directory.`;return j}import{mkdirSync as ab}from"node:fs";import{dirname as lb}from"node:path";import{createInterface as cb}from"node:readline";import{existsSync as Gu,readFileSync as rb}from"node:fs";function Ft(O,j){let q=Ct(O,j);return{policy:q.policy,errors:be(yt(q.issues,wt,(X)=>X.kind==="custom")," "," ")}}function Or(O,j){return Ft(O,j).errors}function Uu(O,j){return{"safety.level":O.safety.level,...Mo("safety.overrides",O.safety.overrides),"workflow.worktree_mode":String(O.workflow.worktree_mode),"destructive_command_protection.enabled":String(O.destructive_command_protection.enabled),...Mo("destructive_command_protection.overrides",O.destructive_command_protection.overrides),...Bu("destructive_command_protection.messages",O.destructive_command_protection.messages),"destructive_command_protection.allow_paths":ji(O.destructive_command_protection.allow_paths),"secret_protection.enabled":String(O.secret_protection.enabled),...Mo("secret_protection.overrides",O.secret_protection.overrides),...Bu("secret_protection.messages",O.secret_protection.messages),"secret_protection.deny_paths":ji(O.secret_protection.deny_paths),"secret_protection.allow_paths":ji(O.secret_protection.allow_paths),...j?{"audit.retention_days":String(O.audit.retention_days)}:{}}}function Uo(O,j,q){let X=Uu(O,q),ne=Uu(j,q);return[...new Set([...Object.keys(X),...Object.keys(ne)])].flatMap((te)=>X[te]===ne[te]?[]:[{field:te,before:X[te],after:ne[te]}])}function Dr(O,j){let q=f(O,j);if(!Gu(q))return{baseline:I(globalThis.__CC_SAFETY_NET_EMBEDDED_POLICY__,O.home),diagnostics:[]};let X=Ht(q),ne=Ft(X.value,O.home);return{baseline:ne.policy,diagnostics:X.errors.length>0?X.errors:ne.errors}}function Ht(O){if(!Gu(O))return{errors:[`${O}: file not found`]};try{return{value:JSON.parse(rb(O,"utf-8")),errors:[]}}catch(j){let q=j instanceof Error?j.message:String(j);return{errors:[`${O}: ${j instanceof SyntaxError?`Invalid JSON: ${q}`:q}`]}}}function Bo(O,j){let q=e(O)?O:{};return{version:j.version,...Object.fromEntries(["safety","workflow","destructive_command_protection","secret_protection"].filter((X)=>q[X]!==void 0).map((X)=>[X,q[X]]))}}function Mo(O,j){return Object.fromEntries(Object.entries(j).flatMap(([q,X])=>X===void 0?[]:[[`${O}.${q}`,String(X)]]))}function Bu(O,j={}){return Mo(O,Object.fromEntries(Object.entries(j).map(([q,X])=>[q,JSON.stringify(X)])))}function ji(O){return O.length===0?"(none)":O.join(", ")}import{chmodSync as ob,existsSync as qu,mkdirSync as sb,readFileSync as Vu}from"node:fs";import{dirname as ib}from"node:path";function Wu(O,j={}){let q=f(O,j);if(!qu(q))return{path:q,exists:!1,raw:"",policy:D(),errors:[]};let X=Vu(q,"utf-8");if(!X.trim())return{path:q,exists:!0,raw:X,policy:D(),errors:["Config file is empty"]};try{let ne=Ft(JSON.parse(X),O.home);return{path:q,exists:!0,raw:X,policy:ne.policy,errors:ne.errors}}catch(ne){return{path:q,exists:!0,raw:X,policy:D(),errors:[`Invalid JSON: ${ne instanceof Error?ne.message:String(ne)}`]}}}function Ln(O,j,q={}){let X=f(O,q),ne=Ft(j,O.home);if(ne.errors.length>0)return{path:X,policy:D(),errors:ne.errors};let te=ne.policy;return sb(ib(X),{recursive:!0,mode:448}),S(pe(X),`${JSON.stringify(te,null,2)}
`,384),ob(X,384),{path:X,policy:te,errors:[]}}function zu(O,j){let q=Ft(j,O.home);if(q.errors.length>0)return{errors:q.errors};return{preview:et(q.policy,O.env),errors:[]}}function Ju(O,j={}){let q=f(O,j);if(!qu(q))return Ln(O,ae,j);let X=Vu(q,"utf-8");if(!X.trim())return Ln(O,ae,j);try{return Ln(O,I(JSON.parse(X),O.home),j)}catch{return Ln(O,ae,j)}}var Ku=new Set(["check","apply"]),Yu="(unset)";async function Qu(O,j,q={}){let X=mn({label:"policy",booleans:{global:["-g","--global"]},positionals:"list"},j),ne=X.positionals[0],te=[...X.errors,...ne&&!Ku.has(ne)?[`Unknown policy subcommand: ${ne}`]:[],...ne&&Ku.has(ne)&&!X.positionals[1]?[`policy ${ne} requires a file`]:[],...X.positionals.slice(2).map((Ne)=>`Unexpected policy argument: ${Ne}`)];if(an(te))return 1;let le=X.positionals[1];if(!ne||!le)return tr(Hr,console.error),1;let ce=q.cwd??process.cwd(),de=X.flags.global?f(O):y(ce);if(!X.flags.global&&M(O,{cwd:ce}))return console.error(`${de} is the user policy, not a project policy; use --global for the user scope, or run from a project directory`),1;let ke=Ht(le),xe=[...ke.errors,...Or(ke.value,O.home).map((Ne)=>`${le}: ${Ne}`),...!X.flags.global&&e(ke.value)&&ke.value.audit!==void 0?[`${le}: audit settings are user scope only; remove the audit section from a project proposal`]:[],...(X.flags.global?[]:Qe(ke.value)).map((Ne)=>`${le}: ${Ne}`)];if(xe.length>0){for(let Ne of xe)console.error(Ne);return 1}let Re=I(ke.value,O.home);if(console.log(`Scope: ${X.flags.global?"user":"project"} (${de})`),console.log(`Proposal: ${le}`),X.flags.global)Zu(I(Ht(de).value,O.home),Re,!0);if(!X.flags.global){let Ne=Dr(O).baseline;console.log("Effective policy (user + project merged):"),Zu(se(Ne,Se(Ht(de).value,O.home).policy).policy,se(Ne,Se(ke.value,O.home).policy).policy,!1)}if(ne==="check")return 0;let Ee=q.input??process.stdin,$e=q.output??process.stdout;if(!Ee.isTTY||!$e.isTTY)return console.error("policy apply confirms interactively; run this yourself in a terminal:"),console.error(`  cc-safety-net policy apply ${le}${X.flags.global?" --global":""}`),1;if(!await db(`Apply this policy to ${de}? [y/N] `,Ee,$e))return console.log("Cancelled; nothing was written."),0;return ub(O,de,ke.value,Re,X.flags.global),console.log(`Policy applied: ${de}`),0}function db(O,j,q){let X=cb({input:j,output:q,terminal:!1});return new Promise((ne)=>{X.once("close",()=>ne(!1)),X.question(O,(te)=>{ne(/^y(es)?$/i.test(te.trim())),X.close()})})}function ub(O,j,q,X,ne){if(ne){Ln(O,X);return}ab(lb(j),{recursive:!0}),bn(j,Bo(q,X))}function Zu(O,j,q){let X=Uo(O,j,q);if(X.length===0){console.log("No changes.");return}console.log(`Changes (${X.length}):`);for(let ne of X)console.log(`  ${ne.field}: ${ne.before??Yu} -> ${ne.after??Yu}`)}import{join as kw}from"node:path";var Xu="# Custom Rules Reference\n\nAgent reference for generating CC Safety Net rulebook configuration.\n\n## Config Locations\n\n| Scope | Config path | Rulebook path | Priority |\n|-------|-------------|---------------|----------|\n| User | `~/.cc-safety-net/rules/rule.json` | `~/.cc-safety-net/rules/<rulebook-name>/rulebook.json` | First |\n| Project | `.cc-safety-net/rules/rule.json` | `.cc-safety-net/rules/<rulebook-name>/rulebook.json` | Second |\n| GitHub source | Listed in a local `rule.json` | Vendored into the consumer's `<rulebook-name>/rulebook.json` by `rule add` | Source order |\n\nEvery rulebook is a live file: the runtime reads it on each tool call, so an edit applies to the next command with no publishing step.\n\nUser scope is evaluated before project scope; within a scope, sources apply in `rules` array order. A duplicate active rulebook name keeps the first claim and ignores the later rulebook with a warning, so a user-scoped name shadows a project-scoped one.\n\nUse `cc-safety-net rule init` to create an inert local config. Use `--global` for user scope. Use `cc-safety-net rule init --example` to also create an inactive example rulebook. `CC_SAFETY_NET_HOME` overrides the `~/.cc-safety-net` user root.\n\nLegacy inline `.safety-net.json` and `~/.cc-safety-net/config.json` files are not loaded at runtime. Convert them with `cc-safety-net rule migrate`.\n\n## rule.json Schema\n\n```json\n{\n  \"version\": 1,\n  \"rules\": [\"project-rules\", \"owner/repo#main/team-rules\"],\n  \"overrides\": {\n    \"project-rules/block-docker-system-prune\": {\n      \"reason\": \"Use targeted Docker cleanup commands.\"\n    },\n    \"team-rules/block-npm-global\": \"off\"\n  },\n  \"transparent_wrappers\": [\"rtk\"]\n}\n```\n\n- `version`: Required. Must be `1`.\n- `$schema`: Optional. `cc-safety-net rule verify` inserts it into a valid `rule.json` that lacks it.\n- `rules`: Optional array of rulebook source strings. Missing `rules` is treated as `[]`.\n- `overrides`: Optional object keyed by `<rulebook-name>/<rule-name>`.\n- `overrides` values are either `\"off\"` to disable a rule or an object with a required `reason` (replacement block reason) and an optional `intent` (one of `hard_stop`, `use_alternative`, `scope_down`, `manual_only`, `stop_and_explain`).\n- A project override cannot target a user-scoped rule: only that override is ignored, the user rule keeps its configured state, and `rule verify` reports the diagnostic as a failure.\n- `transparent_wrappers`: Optional array of command names that transparently execute a visible child command.\n- `caffeinate`, `exec`, `nice`, `nohup`, `setsid`, `stdbuf`, `time`, and `timeout` are built-in transparent wrappers and need no configuration. Configure only other wrappers you intentionally trust, such as `\"rtk\"`.\n- Use `cc-safety-net rule wrapper add rtk` to configure RTK without manually editing `rule.json`.\n- `command_tools`: Optional array of shell tools that a plugin adds to an agent and that CC Safety Net does not know. Each entry is a tool name such as `\"ops_bash\"`, or `{ \"name\": \"ops_run_background\", \"cwd\": \"cwd\" }` when the tool takes its working directory in a named argument (otherwise `workdir`, `cwd`, or `working_directory` is read). Use `{ \"name\": \"phone_shell\", \"cwd\": false }` for a tool whose working directory is not on this machine, such as one that runs commands on a remote host: CC Safety Net reads no working-directory argument for it and checks its commands against the session directory. A call to a declared tool with a non-empty string `command` is analyzed like a built-in shell command. For an entry that names no `command` argument, a call with no `command` and a `script_path` is analyzed as `bash <script_path>`. Use `{ \"name\": \"ctx_execute\", \"command\": \"code\" }` for a tool that takes its command in another argument: that argument is read instead of `command`, as a string or as an array of strings, and each string of an array is analyzed as its own command. User and project lists merge; the user entry wins a name declared in both.\n- Built-in file tools such as `read` are already analyzed and cannot be declared; `rule verify` reports one declared by hand. A shell tool name that another agent has built in, such as `shell`, can be declared: the declaration applies to an agent that does not already analyze that name. Hermes Agent and OpenClaw pass only their own tools to CC Safety Net, so a declaration has no effect there.\n- Use `cc-safety-net rule tool add ops_bash ops_run_background` to declare tools in the user config, or add `--project` for the project config. Add `--cwd-arg <name>` to name the working-directory argument, or `--no-cwd-arg` to read none. Add `--command-arg <name>` to name the argument that holds the command.\n\n## Rulebook Sources\n\n- Local sources are bare rulebook names such as `project-rules`; the rulebook file is `.cc-safety-net/rules/project-rules/rulebook.json`.\n- Run `cc-safety-net rule add owner/repo` to add every rulebook currently present on the repository's default branch.\n- Use `--only` to select one or more rulebooks while preserving their order: `cc-safety-net rule add owner/repo --only aws gcloud`.\n- Use `--ref` to select a branch, tag, or commit instead of the default branch: `cc-safety-net rule add owner/repo --ref v2 --only aws`.\n- GitHub sources are stored in canonical form as `owner/repo#ref/<rulebook-name>`. That form remains valid in `rule.json` and as direct CLI input.\n- GitHub refs may contain `/`-separated path segments, such as `feature/rulebook-v2`.\n- The GitHub source name, the repository directory name, and the rulebook `name` must match exactly.\n- Rulebook source strings must be unique in a config.\n\n## rulebook.json Schema\n\n```json\n{\n  \"rulebook_version\": 1,\n  \"name\": \"project-rules\",\n  \"version\": \"1.0.0\",\n  \"description\": \"Project-specific CC Safety Net rules.\",\n  \"author\": \"project\",\n  \"allowed_commands\": [\"docker\"],\n  \"rules\": [\n    {\n      \"name\": \"block-docker-system-prune\",\n      \"command\": \"docker\",\n      \"subcommand\": \"system\",\n      \"block_args\": [\"prune\"],\n      \"reason\": \"Use targeted cleanup instead.\"\n    }\n  ],\n  \"tests\": [\n    {\n      \"command\": \"docker system prune\",\n      \"expect\": \"blocked\",\n      \"rule\": \"block-docker-system-prune\"\n    },\n    {\n      \"command\": \"docker ps\",\n      \"expect\": \"allowed\"\n    }\n  ]\n}\n```\n\n### Rulebook Fields\n\n| Field | Required | Constraints |\n|-------|----------|-------------|\n| `rulebook_version` | Yes | Must be `1` or `2` |\n| `name` | Yes | `^[a-zA-Z][a-zA-Z0-9_-]{0,63}$` |\n| `version` | Yes | Non-empty string |\n| `description` | No | Free text; not type-checked at runtime |\n| `author` | No | Free text; not type-checked at runtime |\n| `allowed_commands` | Yes | Unique command names matching `^[a-zA-Z][a-zA-Z0-9_-]*$` |\n| `rules` | Yes | Array of rule objects |\n| `options_with_values` | No | `rulebook_version` 2 only. Object keyed by a rule's `command`; each value is a non-empty array of unique options that start with `-` |\n| `tests` | No | Array of fixtures |\n\n### Rule Fields\n\n| Field | Required | Constraints |\n|-------|----------|-------------|\n| `name` | Yes | Unique within the rulebook (case-insensitive); same pattern as rulebook `name` |\n| `command` | Yes | Must be listed in `allowed_commands`; basename only, not path |\n| `subcommand` | No | Same pattern as `command`; omit to match any subcommand |\n| `intent` | No | One of `hard_stop`, `use_alternative`, `scope_down`, `manual_only`, `stop_and_explain` |\n| `block_args` | Yes | Non-empty array of non-empty strings |\n| `reason` | Yes | Non-empty string, max 256 chars |\n\n### Rule Fields (`rulebook_version` 2)\n\nVersion 2 replaces `subcommand` and `block_args` with an exact-token `match` object. Version 1 rulebooks keep their fields and their behavior; a client that does not support version 2 rejects the rulebook instead of applying broader version 1 semantics.\n\n```json\n{\n  \"name\": \"block-terraform-apply-destroy\",\n  \"command\": \"terraform\",\n  \"match\": {\n    \"command_path\": [\"apply\"],\n    \"any_args\": [\"-destroy\", \"--destroy\"]\n  },\n  \"reason\": \"Review a destroy plan first with 'terraform plan -destroy'.\",\n  \"intent\": \"use_alternative\"\n}\n```\n\n| Field | Required | Constraints |\n|-------|----------|-------------|\n| `name` | Yes | Same as version 1 |\n| `command` | Yes | Same as version 1 |\n| `match.command_path` | Yes | Non-empty array of non-empty command words |\n| `match.any_args` | No | Non-empty array of unique non-empty argument tokens |\n| `match.exclude_args` | No | Non-empty array of unique non-empty argument tokens |\n| `intent` | No | Same as version 1 |\n| `reason` | Yes | Same as version 1 |\n\n### Matching Behavior (`rulebook_version` 2)\n\n- **Command**: Normalized to lowercase basename, as in version 1.\n- **Command path**: After recognized options and their values are skipped, the next command words must equal `command_path` exactly. AWS, gcloud, and Azure CLI value-taking global options are built in; Terraform's `-chdir=dir` is `=`-joined and is skipped with its own token.\n- **Options that take a value**: For any other command, declare them once in the rulebook's `options_with_values`, such as `\"options_with_values\": { \"kubectl\": [\"-n\", \"--namespace\", \"--context\"] }`. The token after a declared option is read as its value for every rule of that command, so `kubectl -n payments delete pod api` matches `\"command_path\": [\"delete\"]`. Declared options add to the built-in ones.\n- **Unrecognized options**: A token starting with `-` that is neither built in nor declared is skipped without consuming a value, so a value-taking option with a separate value (`--newflag value`) makes the rule miss. This fails open deliberately; declare the option to close the gap. A client older than this key ignores it and keeps missing those commands; it also refuses to add or update a rulebook whose `blocked` fixture depends on a declared option, because that fixture fails there.\n- **`any_args`**: At least one listed token must appear literally among the arguments.\n- **`exclude_args`**: Any listed token appearing literally among the arguments prevents the match, which is how a safe preview such as `aws s3 rm --dryrun` stays allowed.\n- **No short-option expansion**: Arguments compare as exact tokens, so list every accepted spelling (`\"-destroy\"` and `\"--destroy\"`).\n- **Literal and case-sensitive**: No regex, glob, or substring matching. The first matching rule wins.\n- Release channels are separate rules: `gcloud beta compute instances delete` needs its own `command_path`.\n\n### Test Fixture Fields\n\n| Field | Required | Constraints |\n|-------|----------|-------------|\n| `command` | Yes | Non-empty shell command string |\n| `expect` | Yes | `\"blocked\"` or `\"allowed\"` |\n| `rule` | Required for blocked fixtures | Rule name expected to block the command |\n\nFixtures are optional documentation of intended behavior. Version 1 fixtures are shape-validated only. Version 2 fixtures are evaluated when a source is fetched by `rule add` or `rule update`, and by `rule verify`; a failing fixture rejects that source before it is written. Each fixture is read the way the hook reads a command, against this rulebook's rules only, so a wrapped spelling such as `sudo docker system prune`, `env FOO=1 docker system prune`, or `bash -c 'docker system prune'` is a valid `blocked` fixture. Built-in rules that can be turned off are not applied. A `blocked` fixture that another rule blocks first fails and names that rule; an `allowed` fixture fails only when one of this rulebook's rules matches. Wrappers from `transparent_wrappers` are not applied, because a rulebook must verify the same for every consumer. For the same reason no file is read: a fixture that runs a script by path, such as `bash deploy.sh`, is judged on its command line alone. Loading a rulebook does not re-evaluate fixtures. CC Safety Net never executes fixture commands; they are analyzer inputs only.\n\n## Matching Behavior\n\nThe subcommand, argument, and option rules below describe `rulebook_version` 1 rules; version 2 rules match as described in Matching Behavior (`rulebook_version` 2). Execution order and transparent wrappers apply to both.\n\n- **Command**: Normalized to lowercase basename with any trailing `.exe` removed (`/usr/bin/git` → `git`).\n- **Subcommand**: The first command token after recognized Git and Docker global options and their values; `--` ends option parsing. An unrecognized option without `=` may consume the following token as its value.\n- **Arguments**: Each `block_args` value is compared literally against every command token, including expanded short options. The command is blocked if **any** item matches.\n- **Short options**: Expanded (`-Ap` matches `-A`).\n- **Long options**: Exact match (`--all-files` does not match `--all`).\n- **Execution order**: Built-in rules first, then custom rulebooks. Custom rules only add restrictions.\n- **Transparent wrappers**: A configured wrapper such as `rtk` lets `rtk git commit` be analyzed as `git commit` only when `git` is protected by built-in analyzers or active custom rules. `rtk -- git commit` is also supported.\n\n## Workflow\n\n1. Run `cc-safety-net rule init` or create `rule.json` manually.\n2. Optionally run `cc-safety-net rule init --example` to create an inactive example rulebook.\n3. Use `cc-safety-net rule wrapper add rtk` for trusted transparent wrappers.\n4. Run `cc-safety-net rule add <source>` after creating or choosing a rulebook source; add `--only <rulebook...>` or `--ref <ref>` for repository selection. The command adds the selected sources and syncs them.\n5. Edit a local rulebook whenever you like: the edit is enforced on the next command, so there is nothing to run afterwards.\n6. Run `cc-safety-net rule update [source]` to re-fetch remote sources and rewrite the vendored copies; the command prints what changed. A source with an ordinary update failure keeps its vendored copy while the other selected sources still update. Resource-limit failures remain fatal for the whole update.\n7. Run `cc-safety-net rule verify` to validate config, local rulebooks, and shareable GitHub-source rulebook directories in the current repository (it does not fetch remote content).\n8. Run `cc-safety-net rule list` to inspect active rulebooks and transparent wrappers.\n\nA missing or invalid rulebook file makes that source inactive, and an unreadable or invalid `rule.json` makes every source in its scope inactive. Inactive sources stop applying their rules while other custom rules and all built-in protections stay active. Fix the file named in the diagnostic, or run `cc-safety-net rule update` when a remote source has not been vendored yet. Run `cc-safety-net status` to see degraded sources.\n";function Go(O,j){if(!O.ok){an(O.errors);return}tp(O,j)}function np(O,j,q){if(O.ok)console.log(q);if(!O.add){Go(O,`Added rulebook source: ${j}`);return}if(!O.ok){an(O.errors);return}if(O.add.added.length>0)console.log(`Added ${O.add.added.length} ${O.add.added.length===1?"rulebook":"rulebooks"} from ${O.add.source} at ${O.add.ref}:`),O.add.added.forEach((X)=>{console.log(`  - ${X}`)});if(O.add.alreadyConfigured.length>0)console.log(`Rulebooks already configured from ${O.add.source} at ${O.add.ref}: ${O.add.alreadyConfigured.join(", ")}`);if(O.add.commits.length>0)console.log(`Vendored at ${O.add.commits.map((X)=>X.slice(0,7)).join(", ")}.`);tp(O,"Rule config updated.")}function tp(O,j){for(let q of O.changes??[])console.log(q);console.log(j),console.log(""),pb(O.entries)}function pb(O){if(O.length===0){console.log("Active rulebooks: (none)");return}console.log(`Active rulebooks (${O.length}):`);for(let j of O)console.log(`  - ${j.name} ${j.version} (${mb(j.ruleCount)})`),console.log(`    Source: ${j.spec}`)}function mb(O){return`${O} ${O===1?"rule":"rules"}`}function rp(O){Wn("Active sources",O.rulebooks,(j)=>[`[${j.source}] ${j.name} ${j.version}`,`  Source: ${j.spec}`]),Wn("Active rules",O.rules,(j)=>[`[${gb(O,j.name)}] ${j.name}`,...fb(j),`  Reason: ${j.reason}`]),Wn("Disabled rules",ep(O,"off"),(j)=>[j.key]),Wn("Reason overrides",ep(O,"reason"),(j)=>[j.key,`  Reason: ${j.value.reason}`]),Wn("Transparent wrappers",O.transparent_wrappers,(j)=>[j]),Wn("Issues",O.errors,(j)=>[j]),Wn("Warnings",O.warnings,(j)=>[j])}function op(O){Wn("Command tools",O,(j)=>typeof j.tool==="string"?[`[${j.scope}] ${j.tool}`]:[`[${j.scope}] ${j.tool.name}`,...j.tool.cwd===void 0?[]:[`  Cwd argument: ${j.tool.cwd===!1?"none":j.tool.cwd}`],...j.tool.command===void 0?[]:[`  Command argument: ${j.tool.command}`]])}function Wn(O,j,q){if(j.length===0){console.log(`${O}: (none)`);return}console.log(`${O} (${j.length}):`);for(let X of j){let[ne,...te]=q(X);console.log(`  - ${ne}`);for(let le of te)console.log(`    ${le}`)}}function fb(O){if(!O.match)return[`  Command: ${O.subcommand?`${O.command} ${O.subcommand}`:O.command}`,`  Block args: ${O.block_args.join(", ")}`];return[`  Command: ${[O.command,...O.match.command_path].join(" ")}`,...O.match.any_args?[`  Any args: ${O.match.any_args.join(", ")}`]:[],...O.match.exclude_args?[`  Exclude args: ${O.match.exclude_args.join(", ")}`]:[]]}function gb(O,j){return O.rulebooks.find((q)=>q.rules.includes(j))?.source??"project"}function ep(O,j){return Object.entries({...O.userConfig?.overrides,...O.projectConfig?.overrides}).filter((q)=>{if(j==="off")return q[1]==="off";return!!q[1]&&typeof q[1]==="object"}).map(([q,X])=>({key:q,value:X}))}import{dirname as Ep,join as Zo}from"node:path";import{join as Mi,resolve as Eb}from"node:path";function Nr(O){let j=m(O);if(j.errors.length>0)return{ok:!1,result:{ok:!1,errors:j.errors,entries:[]}};return{ok:!0,config:j.config??he}}function sp(O){bn(O,he)}function ip(O){bn(O,{rulebook_version:1,name:"example-rules",version:"1.0.0",description:"Project-specific CC Safety Net rules.",author:"project",allowed_commands:["docker"],rules:[{name:"block-docker-system-prune",command:"docker",subcommand:"system",block_args:["prune"],reason:"Use targeted cleanup instead."}],tests:[{command:"docker system prune",expect:"blocked",rule:"block-docker-system-prune"}]})}import{dirname as zo}from"node:path";var ap="custom.";function qo(O){if(O.rulebook_version!==2)return[];let j={effectiveCapabilities:k({},new Map).capabilities,environment:_t(),protectedGitMetadata:null,policySnapshot:we({rules:O.rules.map((q)=>({name:q.name,command:q.command,block_args:[],match:q.match,options_with_values:Ye(O,q.command),reason:q.reason,intent:q.intent})),transparentWrappers:[],heredocDataWrappers:[],commandTools:[],safety:{level:"standard"},worktreeMode:!1,destructiveCommandProtectionEnabled:!1,destructiveCommandRuleOverrides:{},destructiveCommandAllowPaths:[],secretProtection:{enabled:!1,disabledRules:[],denyPaths:[],allowPaths:[]}})};return(O.tests??[]).flatMap((q,X)=>{let ne=it(()=>ot(q.command,j),q.command).decision?.ruleId,te=ne?.startsWith(ap)?ne.slice(ap.length):void 0;if(q.expect==="blocked"){if(te===q.rule)return[];let le=ne?`"${te??ne}" matched first`:"no rule matched";return[`tests[${X}]: expected "${q.rule}" to block "${q.command}" but ${le}`]}return te?[`tests[${X}]: expected "${q.command}" to be allowed but "${te}" matched`]:[]})}var Vo=Object.freeze({concurrency:4,maxRequests:131,maxResponseBytes:67108864});function Wo(O={}){return{requests:0,responseBytes:0,maxRequests:O.maxRequests??Vo.maxRequests,maxResponseBytes:O.maxResponseBytes??Vo.maxResponseBytes}}function jn(O){return{controller:new AbortController,budget:Wo(),resolveUrl:O}}function lp(O){return O instanceof Error&&O.message==="Rule synchronization exceeds CC Safety Net's safe resource limits."}function cp(O){if(O.requests>=O.maxRequests)throw Error("Rule synchronization exceeds CC Safety Net's safe resource limits.");O.requests++}function dp(O,j){if(j>O.maxResponseBytes-O.responseBytes)throw O.responseBytes+=j,Error("Rule synchronization exceeds CC Safety Net's safe resource limits.");O.responseBytes+=j}var pp=Object.freeze({timeoutMs:15000,metadataBytes:524288,commitBytes:262144,treeBytes:16777216,rawBytes:4194304});async function hb(O,j,q=T(zo(zo(j)),"rules policy"),X=jn()){if(P(O))return wb(O,X);return bb(O,j,q)}async function mp(O,j,q,X,ne,te){if(P(O)&&!ne){let le=yb(O,j,q);if(le)return le;if(!te)throw Error(`${O} is not vendored; run rule update ${O} to vendor it`)}return hb(O,j,q,X)}function yb(O,j,q=T(zo(zo(j)),"rules policy")){let X=H(O),ne=W(j,X.name),te=s(i(q,ne));if(te===null)return null;let le=ve(Fi(te,`Invalid rulebook ${ne}.`));if(le.name!==X.name)throw Error(`rulebook name "${le.name}" in ${ne} must match "${X.name}"`);return{spec:O,rulebook:le,content:te}}async function fp(O,j={}){if(!re(O))throw Error(`Invalid GitHub repository source: ${O}`);let[q,X]=O.split("/");if(!q||!X)throw Error(`Invalid GitHub repository source: ${O}`);if(j.ref!==void 0&&!fe(j.ref))throw Error(`GitHub rulebook refs must use valid path segments: ${j.ref}`);let ne=j.operation??jn(),te=j.ref??await vb(q,X,O,ne),le=await hp(q,X,te,O,ne),ce=await Jo(`https://api.github.com/repos/${q}/${X}/git/trees/${le}?recursive=1`,"tree",ne),de=ce.response;if(!de.ok)throw Error(`Failed to inspect ${O}: GitHub tree returned ${de.status}`);let ke=JSON.parse(ce.content);if(!Array.isArray(ke?.tree))throw Error(`Failed to inspect ${O}: unexpected GitHub tree response`);let xe=ke.tree,Re=[...new Set(xe.flatMap((Ee)=>{if(!Ee||typeof Ee!=="object")return[];let $e=Ee;if($e.type!=="blob"||typeof $e.path!=="string")return[];let Le=$e.path.match(Ot);return Le?.[1]?[Le[1]]:[]}))].sort();if(Re.length===0)throw Error(`No rulebooks found in ${O} under ${Ie}/`);return{source:O,owner:q,repo:X,ref:te,commit:le,names:Re}}async function vb(O,j,q,X){let ne=await Jo(`https://api.github.com/repos/${O}/${j}`,"metadata",X),te=ne.response;if(!te.ok)throw Error(`Failed to inspect ${q}: GitHub returned ${te.status}`);let ce=JSON.parse(ne.content)?.default_branch;if(typeof ce!=="string"||ce==="")throw Error(`Failed to inspect ${q}: missing default branch`);if(!fe(ce))throw Error(`GitHub returned an invalid default branch: ${ce}`);return ce}function bb(O,j,q){Dt(O);let X=W(j,O),ne=s(i(q,X));if(ne===null)throw Error(`Rulebook source not found: ${O}`);let te=gp(Fi(ne,"Invalid local rulebook source."));if(te.name!==O)throw Error(`rulebook name "${te.name}" must match local source "${O}"`);return{spec:O,rulebook:te,content:ne}}async function wb(O,j){let q=H(O),X=await hp(q.owner,q.repo,q.ref,O,j),ne=await Jo(`https://raw.githubusercontent.com/${q.owner}/${q.repo}/${X}/${q.path}`,"raw",j),te=ne.response;if(!te.ok)throw Error(`Failed to fetch ${O}: GitHub raw returned ${te.status}`);let le=ne.content,ce=gp(Fi(le,"Invalid GitHub rulebook response."));if(ce.name!==q.name)throw Error(`rulebook name "${ce.name}" must match GitHub source "${q.name}"`);return{spec:O,rulebook:ce,content:le}}function gp(O){let j=ve(O),q=qo(j);if(q.length>0)throw Error(q.join("; "));return j}function Fi(O,j){try{return JSON.parse(O)}catch{throw Error(j)}}async function hp(O,j,q,X,ne){let te=await Jo(`https://api.github.com/repos/${O}/${j}/commits/${encodeURIComponent(q)}`,"commit",ne),le=te.response;if(!le.ok)throw Error(`Failed to resolve ${X}: GitHub returned ${le.status}`);let ce=JSON.parse(te.content);if(typeof ce?.sha!=="string"||ce.sha==="")throw Error(`Failed to resolve commit for ${X}`);return ce.sha}async function kb(O,j,q={}){if(q.signal?.aborted)throw q.signal.reason;let X=q.budget??Wo(),ne=new AbortController,te=()=>ne.abort(q.signal?.reason);q.signal?.addEventListener("abort",te,{once:!0});let le=!1,ce=setTimeout(()=>{if(ne.signal.aborted)return;le=!0,ne.abort()},q.timeoutMs??pp.timeoutMs);try{if(q.signal?.aborted)throw q.signal.reason;cp(X);let de=await fetch(O,{signal:ne.signal,redirect:"error"});if(!de.ok)return yp(de),{response:de,content:""};return{response:de,content:await Cb(de,j,X,()=>ne.abort())}}catch(de){if(le)throw Error("GitHub request timed out",{cause:de});if(q.signal?.aborted)throw q.signal.reason;throw de}finally{clearTimeout(ce),q.signal?.removeEventListener("abort",te)}}function Jo(O,j,q){return kb(q.resolveUrl?.(O)??O,j,{budget:q.budget,signal:q.controller.signal})}async function Cb(O,j,q=Wo(),X){let ne=pp[`${j}Bytes`],te=Number(O.headers.get("content-length"));if(Number.isFinite(te)&&te>ne)throw yp(O),Error(`GitHub ${j} response exceeds ${ne} bytes`);if(!O.body)return"";let le=O.body.getReader(),ce=[],de=0;while(!0){let ke=await le.read();if(ke.done)break;try{dp(q,ke.value.byteLength)}catch(xe){throw X?.(),up(le),xe}if(de+=ke.value.byteLength,de>ne)throw X?.(),up(le),Error(`GitHub ${j} response exceeds ${ne} bytes`);ce.push(Buffer.from(ke.value))}return Buffer.concat(ce,de).toString("utf-8")}function yp(O){if(!O.body)return;vp(()=>O.body?.cancel())}function up(O){vp(()=>O.cancel())}function vp(O){try{Promise.resolve(O()).catch(()=>{})}catch{}}var xb=/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)#(.+)$/;function bp(O,j){let q=Cp(O.rules,j);if(q.length>0)return{ok:!0,specs:q};return kp(O.rules,j)}function wp(O,j){let q=Cp(O,j);if(q.length>0)return{ok:!0,specs:q};let X=Pb(O,j);if(X.length>0)return{ok:!0,specs:X};let ne=Rb(O,j);if(!ne.ok)return ne;if(ne.specs.length>0)return{ok:!0,specs:ne.specs};return kp(O,j)}function kp(O,j){let q=O.filter((X)=>Hi(X)?.name===j);if(q.length===1)return{ok:!0,specs:q};return Sb(j,q)}function Sb(O,j){return{ok:!1,result:{ok:!1,errors:j.length===0?[`No configured rulebook matches ${O}`]:[`Ambiguous rulebook match ${O}: ${j.join(", ")}`],entries:[]}}}function Cp(O,j){return O.filter((q)=>q===j)}function Pb(O,j){let q=j.match(xb),X=q?.[1],ne=q?.[2],te=q?.[3];if(!X||!ne||!te||!fe(te))return[];return xp(O,(le)=>le.owner===X&&le.repo===ne&&le.ref===te)}function Rb(O,j){if(!re(j))return{ok:!0,specs:[]};let[q,X]=j.split("/"),ne=xp(O,(le)=>le.owner===q&&le.repo===X);if(new Set(ne.map((le)=>Hi(le)?.ref).filter((le)=>!!le)).size<2)return{ok:!0,specs:ne};return{ok:!1,result:{ok:!1,errors:[`Multiple refs are configured for ${j}. Use an explicit ref:`,`  cc-safety-net rule remove ${j}#<ref>`],entries:[]}}}function Hi(O){try{return H(O)}catch{return null}}function xp(O,j){return O.filter((q)=>{let X=Hi(q);return X?j(X):!1})}async function Yo(O,j={}){return Ib(O,j,await Ko(O,j,jn()))}function Ib(O,j,q){if(!q.ok)return q;let X=vn(O,j),ne=[...new Set(ie(X.configPath,X.filesystemScope))];if(ne.length===0)return q;return{ok:!1,errors:ne,entries:q.entries}}async function Ko(O,j,q,X={},ne=new Set,te=new Set){try{let le=vn(O,j),ce=Nr(le.configTarget);if(!ce.ok)return ce.result;let de=ce.config,ke=j.only?bp(de,j.only):{ok:!0,specs:de.rules};if(!ke.ok)return ke.result;let xe=new Set([...j.refresh?ke.specs:[],...ne]),Re=(en)=>mp(en,le.configDir,le.filesystemScope,q,xe.has(en),!j.refresh||xe.has(en)),Ee=await Fb(de.rules,j.refresh?(en)=>Re(en).then((on)=>({ok:!0,item:on})).catch((on)=>{if(lp(on))throw on;return{ok:!1,spec:en,message:on instanceof Error?on.message:String(on)}}):async(en)=>({ok:!0,item:await Re(en)}),q),$e=Ee.filter((en)=>!en.ok),Le=Ee.filter((en)=>en.ok).map((en)=>en.item),Ne=Le.flatMap((en)=>Ab(en,de.rules)),je=Le.flatMap((en)=>_b(en,te,le)),Ve=new Set([...Ne,...je].map((en)=>en.spec)),Fe=[...$e,...Ne,...je],nn=[],tn=$b(nn,()=>Le.flatMap((en)=>Ve.has(en.spec)||Fe.length>0&&te.has(en.spec)?[]:Tb(en,le,X,nn)));return{ok:Fe.length===0,errors:Fe.map((en)=>`Failed to update ${en.spec}: ${en.message}`),entries:Le.map(Db),changes:tn}}catch(le){return jr(le)}}function Ab(O,j){if(!P(O.spec))return[];let q=Xe(O.spec),X=j.filter((ne)=>ne!==O.spec&&Xe(ne).toLowerCase()===q.toLowerCase());if(X.length===0)return[];return[{ok:!1,spec:O.spec,message:`rulebook name "${q}" is also claimed by ${X.join(", ")}; rename one of them`}]}function _b(O,j,q){if(!j.has(O.spec)||!P(O.spec))return[];let X=W(q.configDir,O.rulebook.name),ne=s(i(q.filesystemScope,X));if(ne===null||ne===O.content)return[];return[{ok:!1,spec:O.spec,message:`${X} already exists and no configured source claims it; remove or rename the file, then re-run rule add`}]}function Tb(O,j,q,X){if(!P(O.spec))return[];let ne=W(j.configDir,O.rulebook.name),te=i(j.filesystemScope,ne),le=s(te);if(le===O.content)return[];return X?.push({target:te,previous:le}),S(te,O.content,void 0,q._testAfterPolicyRename),Ob(O,le)}function $b(O,j){try{return j()}catch(q){for(let X of[...O].reverse()){if(X.previous===null){K(X.target);continue}S(X.target,X.previous)}throw q}}function Ob(O,j){if(j===null)return[`Vendored ${O.spec} (${O.rulebook.version})`];let q=De(j),X="problem"in q?null:q.rulebook,ne=new Map(X?.rules.map((le)=>[le.name,JSON.stringify(le)])??[]),te=new Set(O.rulebook.rules.map((le)=>le.name));return[`Updated ${O.spec} (${X?.version??"unreadable"} -> ${O.rulebook.version})`,...[...te].filter((le)=>!ne.has(le)).map((le)=>`  + ${le}`),...[...ne.keys()].filter((le)=>!te.has(le)).map((le)=>`  - ${le}`),...O.rulebook.rules.filter((le)=>{let ce=ne.get(le.name);return ce!==void 0&&ce!==JSON.stringify(le)}).map((le)=>`  ~ ${le.name}`)]}function Db(O){return{spec:O.spec,name:O.rulebook.name,version:O.rulebook.version,ruleCount:O.rulebook.rules.length}}async function Sp(O,j,q={}){return Nb(O,j,q,jn())}async function Nb(O,j,q,X,ne={}){let te=null,le=!1;try{let ce=vn(O,q),de=s(ce.configTarget);te={target:ce.configTarget,content:de};let ke=Nr(ce.configTarget);if(!ke.ok)return ke.result;let xe=ke.config,Re=re(j)?await fp(j,{ref:q.ref,operation:X}):null,Ee=Re?Lb(Re,q.rulebooks):[],$e=Re?Ee.map((Fe)=>jb(xe.rules,Re,Fe)??`${j}#${Re.ref}/${Fe}`):[j],Le=$e.filter((Fe)=>!xe.rules.includes(Fe)),Ne=[...xe.rules,...Le];if(Ne.length>Ae)return Hb();if(Ne.length!==xe.rules.length)le=!0,bn(ce.configTarget,{...xe,rules:Ne},void 0,ne._testAfterPolicyRename);let je=await Ko(O,q,X,ne,new Set(Le),new Set(Le));if(!je.ok)Lr(ce.configTarget,de);if(!je.ok||!Re)return je;let Ve=Ee.filter((Fe,nn)=>Le.includes($e[nn]??""));return{...je,add:{source:j,ref:Re.ref,selected:Ee,added:Ve,alreadyConfigured:Ee.filter((Fe)=>!Ve.includes(Fe)),commits:Le.length>0?[Re.commit]:[]}}}catch(ce){if(le&&te)try{Lr(te.target,te.content)}catch(de){return jr(de)}return jr(ce)}}function Lb(O,j){let q=j?[...new Set(j)]:O.names,X=q.filter((ne)=>!O.names.includes(ne));if(X.length>0)throw Error(`Rulebooks not found in ${O.source} at ${O.ref}: ${X.join(", ")}
Available rulebooks: ${O.names.join(", ")}`);return q}function jb(O,j,q){let X=`${j.source}#${j.ref}/${q}`;if(O.includes(X))return X;let ne=`${j.source}#${j.commit}/${q}`;return O.find((te)=>te===ne)}async function Fb(O,j,q=jn()){if(O.length>Ae)throw Error(Oe);let X=[],ne=0,te,le=Array.from({length:Math.min(O.length,Vo.concurrency)},async()=>{while(!te){let ce=ne;if(ce>=O.length)return;ne++;try{X[ce]=await j(O[ce],ce,q.controller.signal)}catch(de){if(!te)te={value:de},ne=O.length,q.controller.abort(de);return}}});if(await Promise.all(le),te)throw te.value;return X}function Hb(){return{ok:!1,errors:[Oe],entries:[]}}async function Pp(O,j,q={}){try{return await Mb(O,j,q,{})}catch(X){return jr(X)}}async function Mb(O,j,q,X){let ne=vn(O,q),te=m(ne.configTarget);if(te.errors.length>0)return{ok:!1,errors:te.errors,entries:[]};if(!te.config)return{ok:!1,errors:[`No config found at ${ne.configPath}`],entries:[]};let le=wp(te.config.rules,j);if(!le.ok)return le.result;let ce=q.deleteSource?Ub(ne.configDir,le.specs,ne.filesystemScope):{ok:!0,dirs:[]};if(!ce.ok)return ce.result;let de=s(ne.configTarget);if(de===null)return jr(Error("Rules config is unavailable."));try{bn(ne.configTarget,{...te.config,rules:te.config.rules.filter((Re)=>!le.specs.includes(Re))},void 0,X._testAfterPolicyRename)}catch(Re){throw Lr(ne.configTarget,de),Re}let ke=await Ko(O,q,jn(),X);if(!ke.ok)return Lr(ne.configTarget,de),ke;let xe=Bb(ce.dirs,X,ne.filesystemScope);if(!xe.ok){Lr(ne.configTarget,de);let Re=await Ko(O,q,jn(),X);if(!Re.ok)return{ok:!1,errors:[...xe.result.errors,...Re.errors],entries:Re.entries};return xe.result}return ke}function Ub(O,j,q){let X=j.flatMap((ce)=>g.test(ce)?[]:["--delete-source can only delete local rulebook sources"]),ne=j.map((ce)=>Mi(O,ce)),te=X.length>0?[]:ne.flatMap((ce)=>Rp(ce,q)),le=[...X,...te];return le.length>0?{ok:!1,result:{ok:!1,errors:le,entries:[]}}:{ok:!0,dirs:ne}}function Rp(O,j){let q=Eb(O),X=i(j,q),ne=Pe(X);if(!ne)return[`Local rulebook source directory not found: ${O}`];let te=ne.find((le)=>le.name==="rulebook.json");if(!te)return[`Local rulebook source directory is missing rulebook.json: ${O}`];if(te.kind!=="file")throw new o(j.label);if(s(i(j,Mi(q,"rulebook.json"))),ne.length>1)return[`Local rulebook source directory contains extra files: ${O}. delete manually if you really want to remove the directory.`];return[]}function Bb(O,j,q){let X=O.flatMap((ne)=>{try{if(!Pe(i(q,ne)))return[];let te=Rp(ne,q);if(te.length>0)return te;return Gb(ne,j,q),[]}catch(te){return[`Failed to delete local rulebook source ${ne}: ${te instanceof Error?te.message:String(te)}`]}});return X.length>0?{ok:!1,result:{ok:!1,errors:X,entries:[]}}:{ok:!0}}function Gb(O,j,q){if(j._testDeleteLocalSourceDir){j._testDeleteLocalSourceDir(O);return}K(i(q,Mi(O,_e))),At(i(q,O))}function Lr(O,j){if(j===null){K(O);return}S(O,j)}function jr(O){return{ok:!1,errors:[O instanceof Error?O.message:String(O)],entries:[]}}var qb=".safety-net.json",Vb="~/.cc-safety-net/config.json";async function _p(O,j){let q=M(O,{cwd:j.cwd});if(q)console.log(`Skipped the project scope: ${G(j.cwd)} is the user rule config, not a project rule config`);return[q||await Ip(O,{legacyPath:Bt(j.cwd),configPath:G(j.cwd),defaultRulebookName:"project-rules",migratedFrom:qb,cleanup:j.cleanup,syncOptions:{cwd:j.cwd}}),await Ip(O,{legacyPath:qt(O),configPath:ge(O),defaultRulebookName:"user-rules",migratedFrom:Vb,cleanup:j.cleanup,syncOptions:{cwd:j.cwd,global:!0}})].every((ne)=>ne)?0:1}async function Ip(O,j){let q=vn(O,j.syncOptions),X=i(q.filesystemScope,j.legacyPath),ne=s(X);if(ne===null)return console.log(`No legacy config found at ${j.legacyPath}`),!0;let te=zb(ne);if(!te.ok)return an(te.errors),!1;let le=m(q.configTarget);if(an(le.errors))return!1;let ce=le.config??he,de=Jb(Ep(j.configPath),ce.rules,j.defaultRulebookName,j.migratedFrom,q.filesystemScope),ke=Zo(Ep(j.configPath),de,"rulebook.json"),xe=i(q.filesystemScope,ke),Re=[Ap(q.configTarget),Ap(xe)],Ee=await Wb(O,j,q.configTarget,xe,de,te.config.rules,{...ce,rules:ce.rules.includes(de)?ce.rules:[...ce.rules,de]});if(!Ee.ok)return Zb(Re),an(Ee.errors),!1;if(!j.cleanup)return console.log(`Migrated legacy config at ${j.legacyPath}. Legacy file is no longer used.`),!0;if(!Yb(q.configTarget,xe,de,j.migratedFrom,te.config.rules))return console.error(`Migration cleanup verification failed for ${j.legacyPath}`),!1;return K(X),console.log(`Deleted legacy config at ${j.legacyPath}`),!0}async function Wb(O,j,q,X,ne,te,le){try{return bn(q,le),bn(X,Kb(ne,j.migratedFrom,te)),await Yo(O,j.syncOptions)}catch(ce){return{ok:!1,errors:[ce instanceof Error?ce.message:String(ce)]}}}function zb(O){try{let j=JSON.parse(O),q=ls(j);if(q.errors.length>0)return{ok:!1,errors:q.errors};return{ok:!0,config:{version:1,rules:j.rules??[]}}}catch{return{ok:!1,errors:["Invalid JSON"]}}}function Jb(O,j,q,X,ne){let te=j.find((le)=>Qb(i(ne,Zo(O,le,"rulebook.json")))===X);if(te)return te;if(s(i(ne,Zo(O,q,"rulebook.json")))===null)return q;for(let le=2;;le++){let ce=`${q}-${le}`;if(s(i(ne,Zo(O,ce,"rulebook.json")))===null)return ce}}function Kb(O,j,q){return{rulebook_version:1,name:O,version:"1.0.0",description:"Migrated CC Safety Net rules.",author:"project",migrated_from:j,allowed_commands:[...new Set(q.map((X)=>X.command))],rules:q,tests:q.map((X)=>({command:[X.command,X.subcommand,X.block_args[0]].filter(Boolean).join(" "),expect:"blocked",rule:X.name}))}}function Yb(O,j,q,X,ne){if(!m(O).config?.rules.includes(q))return!1;try{let le=s(j);if(le===null)return!1;let ce=JSON.parse(le);return ce.migrated_from===X&&JSON.stringify(ce.rules)===JSON.stringify(ne)}catch{return!1}}function Ap(O){return{target:O,content:s(O)}}function Zb(O){for(let j of O){if(j.content===null){K(j.target);continue}S(j.target,j.content)}}function Qb(O){let j=s(O);if(j===null)return null;try{let q=JSON.parse(j);return typeof q.migrated_from==="string"?q.migrated_from:null}catch{return null}}import{mkdir as Xb,readFile as ew,writeFile as nw}from"node:fs/promises";import{dirname as tw,join as rw}from"node:path";var ow=86400000,sw=604800000;async function $p(O,j=Date.now()){if(O.env.get("CC_SAFETY_NET_NO_UPDATE_CHECK"))return null;let q=ut(O);if(!q)return null;let X=rw(q,".cc-safety-net","update-check.json"),ne=await iw(X,j);if(!ne.lastCheck||j-ne.lastCheck>ow){let ce=await Fn();if(ne.lastCheck=j,ce.latestVersion)ne.latestVersion=ce.latestVersion;if(!await Tp(X,ne))return null;if(ce.error)return null}let te=ne.latestVersion,le=dn();if(!te||!ms(te,le))return null;if(ne.notifiedVersion===te&&ne.notifiedAt!==void 0&&j-ne.notifiedAt<sw)return null;if(ne.notifiedVersion=te,ne.notifiedAt=j,!await Tp(X,ne))return null;return`UPDATE_AVAILABLE: cc-safety-net v${te} is available (running v${le}). Ask the user once whether to run \`npx -y cc-safety-net@latest update\`; continue the current task either way and do not raise this again.`}async function iw(O,j){let q=await ew(O,"utf8").then((ne)=>JSON.parse(ne)).catch(()=>{return});if(!e(q))return{};let X=(ne)=>typeof ne==="number"&&Number.isFinite(ne)&&ne<=j?ne:void 0;return{lastCheck:X(q.lastCheck),latestVersion:typeof q.latestVersion==="string"?q.latestVersion:void 0,notifiedVersion:typeof q.notifiedVersion==="string"?q.notifiedVersion:void 0,notifiedAt:X(q.notifiedAt)}}async function Tp(O,j){return Xb(tw(O),{recursive:!0,mode:448}).then(()=>nw(O,JSON.stringify(j),{mode:384})).then(()=>!0).catch(()=>!1)}import{join as aw,resolve as lw}from"node:path";function Qo(O){if(E(O)!=="unknown")return`"${O}" is a built-in file tool, and is already analyzed. Built-in tools cannot be declared.`;return}var Np="CC Safety Net Config",cw="═".repeat(Np.length),dw="https://raw.githubusercontent.com/kenryu42/cc-safety-net/main/assets/cc-safety-net.schema.json",uw=new Set(["rule.json","rule.lock","cache"]);function Lp(O,j={}){try{return pw(O,j)}catch(q){if(q instanceof o)return console.error(q.message),1;throw q}}function pw(O,j){let q=j.cwd??process.cwd(),X=oe(O,{cwd:q}),ne=qt(O),te=Bt(q),le=lw(q,Ie),ce=i(X.userScope,ne),de=i(X.projectScope,te),ke=[],xe=[],Re=fw(i(X.projectScope,le));hw();for(let Ee of["user","project"]){let $e=X[`${Ee}ConfigTarget`],Le=X[`${Ee}ConfigPath`],Ne=s($e)!==null;if(Ne){let Fe=Gt($e);Fe.errors.push(...ie(Le,$e.scope),...mw($e)),ke.push({scope:Ee,path:Le,result:Fe,target:$e,legacy:!1})}let je=Ee==="user"?ce:de;if(s(je)===null)continue;if(Ne){xe.push(Op(Ee,"cleanup"));continue}let Ve=wa(je);ke.push({scope:Ee,path:Ee==="user"?ne:te,result:Ve,target:je,legacy:!0}),xe.push(Op(Ee,Ve.errors.length>0?"fix-or-delete":"migrate"))}if(ke.length===0&&!Re)return console.log(`
No config files found. Using built-in rules only.`),0;for(let Ee of ke){let $e=Ee.scope==="user"?"User":"Project";if(Ee.legacy)vw($e,Ee.path,Ee.result);else if(Ee.result.errors.length>0)Dp(`${$e} config`,Ee.path,Ee.result.errors);else{if(ww(Ee.target))console.log(`
Added $schema to ${Ee.scope} config.`);yw($e,Ee.path,Ee.result)}}for(let Ee of xe)console.error(`
${Ue.red(Ee)}`);if(Re)if(Re.result.errors.length>0)Dp("GitHub source rules",Re.path,Re.result.errors);else bw(Re.path,Re.result);if(Re?.result.errors.length||ke.some((Ee)=>Ee.result.errors.length>0||Ee.legacy&&Ee.scope==="project"))return console.error(`
Config validation failed.`),1;return console.log(xe.length>0?`
Configs valid with warnings.`:`
All configs valid.`),0}function mw(O){return(m(O).config?.command_tools??[]).flatMap((j)=>Qo(typeof j==="string"?j:j.name)??[])}function Op(O,j){let q=`legacy ${O} config`;if(j==="cleanup")return`Warning: Legacy ${O} config is no longer needed. Run \`npx -y cc-safety-net rule migrate --cleanup\` to clean it up safely.`;if(j==="migrate")return`Warning: Legacy ${O} config is ignored by CC Safety Net. Run \`npx -y cc-safety-net rule migrate\`.`;return`Warning: Legacy ${O} config is no longer supported. Fix or delete the ${q}, then run \`npx -y cc-safety-net rule migrate\`.`}function fw(O){if(Pe(O)===null)return null;let j=gw(O);if(j.ruleNames.size===0&&j.errors.length===0)return null;return{path:O.path,result:j}}function gw(O){let j=[],q=new Set,X=(Pe(O)??[]).filter((ne)=>!uw.has(ne.name)).sort((ne,te)=>ne.name.localeCompare(te.name));if(X.length===0)return{errors:j,ruleNames:q};for(let ne of X){if(!g.test(ne.name)){j.push(`rulebook directory names must match ${g}: ${ne.name}`);continue}if(ne.kind!=="directory"){j.push(`${ne.name} must be a rulebook directory`);continue}let te=i(O.scope,aw(O.path,ne.name,"rulebook.json")),le=s(te);if(le===null){j.push(`${ne.name}/rulebook.json is required`);continue}try{let ce;try{ce=JSON.parse(le)}catch{j.push(`${ne.name}/rulebook.json: invalid JSON`);continue}let de=ve(ce);if(de.name!==ne.name){j.push(`rulebook name "${de.name}" must match folder "${ne.name}"`);continue}let ke=qo(de);if(ke.length>0){j.push(...ke.map((xe)=>`${ne.name}/rulebook.json: ${xe}`));continue}q.add(ne.name)}catch(ce){j.push(ce instanceof Error?`${ne.name}/rulebook.json: ${ce.message}`:`${ne.name}/rulebook.json: ${String(ce)}`)}}return{errors:j,ruleNames:q}}function hw(){console.log(Np),console.log(cw)}function yw(O,j,q){console.log(`
✓ ${O} config: ${j}`),console.log("  Schema: rulebook sources"),jp("Sources",q.ruleNames,console.log)}function jp(O,j,q){q(`  ${O}:${j.size===0?" (none)":""}`),Ui(j,q)}function Ui(O,j){let q=1;for(let X of O)j(`    ${q++}. ${X}`)}function vw(O,j,q){if(console.error(`
✗ Legacy ${O.toLowerCase()} config: ${j}`),console.error("  Schema: legacy inline rules"),console.error("  Status: ignored by CC Safety Net"),q.errors.length>0)return Fp(q.errors);jp("Rules",q.ruleNames,console.error)}function bw(O,j){console.log(`
✓ GitHub source rules: ${O}`),console.log("  Rulebooks:"),Ui(j.ruleNames,console.log)}function Dp(O,j,q){console.error(`
✗ ${O}: ${j}`),Fp(q)}function Fp(O){console.error("  Errors:"),Ui(O.flatMap((j)=>j.split("; ")),console.error)}function ww(O){try{let j=s(O);if(j===null)return!1;let q=JSON.parse(j);if(q.$schema)return!1;return S(O,JSON.stringify({$schema:dw,...q},null,2)),!0}catch(j){if(j instanceof o)throw j;return!1}}var Hp=new Set(["init","add","remove","update","sync","list","wrapper","tool","migrate","doc","verify"]),Cw=new Set(["init","add","remove","update","sync","wrapper"]),Up=new Set(["add","remove","list"]),xw="cc-safety-net/rulebooks";async function Bp(O,j){try{return await Sw(O,j)}catch(q){if(q instanceof o)return console.error(q.message),1;throw q}}async function Sw(O,j){let q=Rw(j),X=q.help?Pw(q.positionals):null;if(X)return tr(X),0;if(an(q.errors))return 1;let ne=q.positionals[0];if(!ne)return tr(Ut,console.error),1;let te=q.positionals[1],le={global:q.global},ce=process.cwd();if((ne==="tool"?q.project:!q.global&&Cw.has(ne)&&!(ne==="wrapper"&&te==="list"))&&M(O,{cwd:ce}))return console.error(`${G(ce)} is the user rule config, not a project rule config; ${ne==="tool"?"drop --project":"use --global"} for the user scope, or run from a project directory`),1;if(ne==="init"){let ke=vn(O,le);Aw(ke.configTarget);let xe=kw(ke.configDir,"example-rules","rulebook.json"),Re=i(ke.filesystemScope,xe);if(q.example&&s(Re)===null)ip(Re);let Ee=ie(ke.configPath,ke.filesystemScope);if(an(Ee))return 1;return console.log("Rule config initialized."),0}if(ne==="add"){let ke=Gp(q);if(!ke)return console.error("rule add requires a source (pass --only <rulebook...> to select from cc-safety-net/rulebooks)"),1;let xe=vn(O,le),Re=await Sp(O,ke,{...le,ref:q.ref,rulebooks:q.only.length>0?q.only:void 0});return np(Re,ke,`Scope: ${q.global?"user":"project"} (${xe.configDir})`),Re.ok?0:1}if(ne==="remove"){if(!te)return console.error("rule remove requires a source"),1;let ke=await Pp(O,te,{...le,deleteSource:q.deleteSource});return Go(ke,`Removed rulebook source: ${te}`),ke.ok?0:1}if(ne==="update"){let ke=await Yo(O,{...le,only:te,refresh:!0});return Go(ke,"Rule config updated."),ke.ok?0:1}if(ne==="sync")return sl(O,{global:q.global});if(ne==="list"){let ke=J(O,{cwd:ce});return rp(ke),ke.errors.length>0?1:0}if(ne==="wrapper")return _w(O,q);if(ne==="tool")return $w(O,q,ce);if(ne==="migrate")return _p(O,{cleanup:q.cleanup,cwd:ce});if(ne==="doc"){console.log(Xu);let ke=await $p(O);if(ke)console.error(ke);return 0}if(ne==="verify")return Lp(O);return 1}function Pw(O){if(O.length===0)return Ut;let j=Ut.subcommands.filter((X)=>X.usage.split(" ")[0]===O[0]);if(j.length===0)return null;if(O.length===1&&j.length>1)return{name:`rule ${O[0]}`,description:`Subcommands of rule ${O[0]}`,usage:`rule ${O[0]} <subcommand>`,subcommands:j,options:[]};let q=O.length===1?j[0]:j.find((X)=>X.usage.split(" ")[1]===O[1]);if(!q)return null;return{name:`rule ${O[0]}`,description:q.description,usage:`rule ${q.usage}`,options:O[0]==="add"?os:[],examples:O[0]==="add"?ss:void 0}}function Rw(O){let j=mn({label:"rule",booleans:{global:["-g","--global"],project:["--project"],cleanup:["--cleanup"],deleteSource:["--delete-source"],example:["--example"],noCwdArg:["--no-cwd-arg"]},values:{ref:["--ref"],cwdArg:["--cwd-arg"],commandArg:["--command-arg"]},lists:{only:["--only"]},positionals:"list"},O),q={...j.flags,ref:j.values.ref,cwdArg:j.values.cwdArg,commandArg:j.values.commandArg,only:j.lists.only??[],help:j.help,positionals:j.positionals,errors:j.errors};return Ew(q),q}function Ew(O){let[j]=O.positionals;if(j&&!Hp.has(j))O.errors.push(`Unknown rule subcommand: ${j}`);if(O.deleteSource&&j!=="remove")if(j&&Hp.has(j))O.errors.push(`Unknown option for rule ${j}: --delete-source`);else O.errors.push("--delete-source is only valid with 'rule remove'");if(O.cleanup&&j!=="migrate")O.errors.push(An(j,"--cleanup"));if(O.example&&j!=="init")O.errors.push(An(j,"--example"));if(O.ref&&j!=="add")O.errors.push(An(j,"--ref"));if(O.only.length>0&&j!=="add")O.errors.push(An(j,"--only"));let q=j==="tool"?O.positionals[1]:void 0,X=q&&Up.has(q)?`tool ${q}`:j;if(O.project&&q!=="add"&&q!=="remove")O.errors.push(An(X,"--project"));if(O.cwdArg!==void 0&&q!=="add")O.errors.push(An(X,"--cwd-arg"));if(O.commandArg!==void 0&&q!=="add")O.errors.push(An(X,"--command-arg"));if(O.noCwdArg&&q!=="add")O.errors.push(An(X,"--no-cwd-arg"));if(O.noCwdArg&&O.cwdArg!==void 0&&q==="add")O.errors.push("rule tool add takes --cwd-arg or --no-cwd-arg, not both");if(j==="tool"&&O.global)O.errors.push(An(j,"--global"));if(j==="add")Iw(O);if(j==="migrate"){if(O.global)O.errors.push(An(j,"--global"));if(O.positionals.length>1)O.errors.push(`Unexpected rule migrate argument: ${O.positionals[1]}`)}else if(j==="wrapper")Mp(O,"a command");else if(j==="tool")Mp(O,"a tool name");else if(O.positionals.length>2)O.errors.push(`Unexpected rule argument: ${O.positionals[2]}`);if(j==="list"&&O.global)O.errors.push("Unknown option for rule list: --global")}function Gp(O){if(O.positionals[1])return O.positionals[1];if(O.ref||O.only.length>0)return xw;return}function Iw(O){let j=Gp(O);if(!j)return;if((O.ref||O.only.length>0)&&!re(j)){if(O.ref)O.errors.push(`--ref can only select a ref for an owner/repo source: ${j}`);if(O.only.length>0)O.errors.push("--only can only select rulebooks from an owner/repo source");return}if(O.ref&&!fe(O.ref))O.errors.push(`--ref must use valid path segments: ${O.ref}`);let q=O.only.filter((X)=>!g.test(X));if(q.length>0)O.errors.push(`Invalid rulebook names: ${q.join(", ")}`)}function An(O,j){return O?`Unknown option for rule ${O}: ${j}`:`Unknown option for rule: ${j}`}function Mp(O,j){let q=O.positionals[0],X=O.positionals[1],ne=O.positionals[2];if(!X){O.errors.push(`rule ${q} requires add, remove, or list`);return}if(!Up.has(X)){O.errors.push(`Unknown rule ${q} action: ${X}`);return}if(X==="list"){if(ne)O.errors.push(`Unexpected rule ${q} argument: ${ne}`);return}if(!ne){O.errors.push(`rule ${q} ${X} requires ${j}`);return}if(q!=="tool"&&O.positionals.length>3)O.errors.push(`Unexpected rule ${q} argument: ${O.positionals[3]}`)}function Aw(O){if(s(O)===null){sp(O);return}let j=m(O);if(!j.config)return;bn(O,j.config)}async function _w(O,j){let q=j.positionals[1],X=j.positionals[2],ne=vn(O,{global:j.global}).configTarget;if(q==="list"){let de=m(ne);if(an(de.errors))return 1;return Tw(de.config?.transparent_wrappers??[]),0}if(!X||!_.test(X))return console.error("transparent wrapper must match command pattern"),1;if(qe(X))return console.error(`reserved command "${X}" cannot be a wrapper`),1;let te=m(ne);if(an(te.errors))return 1;let le=te.config??he,ce=q==="add"?[...new Set([...le.transparent_wrappers??[],X])]:(le.transparent_wrappers??[]).filter((de)=>de!==X);return bn(ne,{...le,transparent_wrappers:ce}),console.log(q==="add"?`Added transparent wrapper: ${X}`:`Removed transparent wrapper: ${X}`),0}function Tw(O){if(O.length===0){console.log("Transparent wrappers: (none)");return}console.log(`Transparent wrappers (${O.length}):`);for(let j of O)console.log(`  - ${j}`)}function $w(O,j,q){let X=j.positionals[1],ne=[...new Set(j.positionals.slice(2))];if(X==="list")return Ow(O,q);let te=[...ne.flatMap((Re)=>{if(!Je.test(Re))return[`"${Re}" is not a tool name: ${ye}.`];let Ee=X==="add"?Qo(Re):void 0;return Ee?[Ee]:[]}),...[j.cwdArg,j.commandArg].flatMap((Re)=>Re!==void 0&&!Je.test(Re)?[`"${Re}" is not an argument name: ${ye}.`]:[])];if(te.length>0){for(let Re of te)console.error(Ue.red(`Error: ${Re}`));return 1}let le=vn(O,{global:!j.project}),ce=Nr(le.configTarget);if(!ce.ok)return an(ce.result.errors),1;let de=j.noCwdArg?!1:j.cwdArg,ke=ne.reduce((Re,Ee)=>{let $e=de===void 0&&j.commandArg===void 0?Ee:{name:Ee,...de===void 0?{}:{cwd:de},...j.commandArg===void 0?{}:{command:j.commandArg}},Le=(Ne)=>(typeof Ne==="string"?Ne:Ne.name)===Ee;if(X==="remove")return Re.filter((Ne)=>!Le(Ne));return Re.some(Le)?Re.map((Ne)=>Le(Ne)?$e:Ne):[...Re,$e]},ce.config.command_tools??[]);bn(le.configTarget,{...ce.config,command_tools:ke});let xe=[...de===void 0?[]:[de===!1?"no cwd argument":`cwd argument: ${de}`],...j.commandArg===void 0?[]:[`command argument: ${j.commandArg}`]].join(", ");for(let Re of ne)console.log(X==="add"?`Added command tool: ${Re}${xe?` (${xe})`:""}`:`Removed command tool: ${Re}`);return console.log(`Scope: ${j.project?"project":"user"} (${le.configPath})`),0}function Ow(O,j){let q=(M(O,{cwd:j})?["user"]:["user","project"]).map((ne)=>{let te=vn(O,{global:ne==="user"});return{scope:ne,path:te.configPath,...m(te.configTarget)}}),X=q.flatMap((ne)=>ne.errors.map((te)=>`${ne.path}: ${te}`));if(an(X))return 1;return op(q.flatMap((ne)=>(ne.config?.command_tools??[]).map((te)=>({scope:ne.scope,tool:te})))),0}import{sep as Hw}from"node:path";import{existsSync as Dw,readFileSync as Nw}from"node:fs";import{join as Lw}from"node:path";async function jw(O){if(O.isTTY)return null;return(await vt(O).catch(()=>null))?.trim()||null}function Fw(O){let j=O.env.get("CLAUDE_SETTINGS_PATH");if(j)return j;return Lw(Qr(O),"settings.json")}function Bi(O){let j=Fw(O);if(!Dw(j))return!1;try{let q=Nw(j,"utf-8"),X=JSON.parse(q);if(!X.enabledPlugins)return!1;let ne="cc-safety-net@cc-marketplace";if(!(ne in X.enabledPlugins))return!1;return X.enabledPlugins[ne]===!0}catch(q){if(x(r.debug,O.env))console.error(`CC Safety Net debug: failed to read Claude settings: ${j}: ${q instanceof Error?q.message:String(q)}`);return!1}}async function Gi(O,j=process.stdin){let q=Bi(O),X;if(!q)X="\uD83D\uDEE1️ CC Safety Net ❌";else{let te=w(O,{cwd:process.cwd()}),le=te.policy,ce=k(le,O.env),de=Object.values(Z(le,ce.capabilities)).some((Re)=>Re.changesInherited),ke={standard:"✅",strict:"\uD83D\uDD12",paranoid:"\uD83D\uDC41️",custom:"\uD83D\uDD27"}[de?"custom":ce.effectiveLevel],xe=te.policyScopes&&!te.policyScopes.weakeningsIgnored&&te.policyScopes.weakenings.length>0?"\uD83D\uDD3B":"";X=`\uD83D\uDEE1️ CC Safety Net ${ke}${ce.worktreeMode?"\uD83C\uDF33":""}${xe}${te.state==="degraded"?"⚠️":""}`}let ne=await jw(j);if(ne&&!ne.startsWith("{"))console.log(`${ne} | ${X}`);else console.log(X)}function qp(O){let j=w(O,{cwd:process.cwd()}),q=j.policy,X=k(q,O.env),ne=!!process.env.NO_COLOR||!process.stdout.isTTY,te=Math.min(process.stdout.columns||80,100),le=ne?"ok":"✔",ce=ne?"OFF":"✘",de=(Ne,je)=>{let Ve=`  ${Ne.padEnd(13)}${je}`;return(Ve.length>te?`${Ve.slice(0,te-1)}…`:Ve).replaceAll(ce,Ue.red(ce))},ke=Object.values(Z(q,X.capabilities)).some((Ne)=>Ne.changesInherited),xe=(Ne)=>Ne===O.home||Ne.startsWith(`${O.home}${Hw}`)?`~${Ne.slice(O.home.length)}`:Ne,Re={ready:Ue.green,degraded:Ue.yellow}[j.state],Ee=j.policyScopes?.weakenings??[],$e=[...Bi(O)?[]:["plugin cc-safety-net@cc-marketplace is disabled in Claude Code; nothing is enforced in Claude Code until it is re-enabled. Other integrations are not affected."],...j.diagnostics],Le=ne?"-":"·";console.log([`${ne?"":"\uD83D\uDEE1️  "}CC Safety Net — ${Re(j.state)}`,"",de("Protection",`destructive ${q.destructiveCommandProtectionEnabled?le:ce}   secrets ${q.secretProtection.enabled?le:ce}`),de("Level",ke?`${X.effectiveLevel} (customised)`:X.effectiveLevel),de("Rules",q.rules.length===0?"none active":`${q.rules.length} active`),de("Policy",xe(f(O))),...j.policyScopes?[de("Project",xe(y(process.cwd())))]:[],...X.worktreeMode?[de("Worktree","relaxations active")]:[],"",...Ee.length===0?[]:[j.policyScopes?.weakeningsIgnored?"  Project policy (ignored)":"  Project policy",...Ee.flatMap((Ne)=>Rr(Ne,"      ",te-6).map((je,Ve)=>Ve===0?`    ${je}`:je)),""],...$e.length===0?["  Everything configured is active."]:["  Not active",...$e.flatMap((Ne)=>Rr(Ne,"      ",te-6).map((je,Ve)=>Ve===0?`    ${Le} ${je}`:je)),"","  Full report: cc-safety-net doctor"]].join(`
`))}import{spawn as im}from"node:child_process";import{randomBytes as Jw}from"node:crypto";import{existsSync as am,mkdirSync as Kw,readFileSync as Yw}from"node:fs";import{createServer as Zw}from"node:http";import{dirname as lm,join as Qw}from"node:path";import{Writable as Xw}from"node:stream";var Xo=500;function Mw(O){let j=O.filter((ne)=>ne.decision!=="allow"),q=O.filter((ne)=>ne.decision==="allow"),X=Math.min(j.length,Math.max(Xo-q.length,Math.ceil(Xo/2)));return[...j.slice(0,X),...q.slice(0,Xo-X)]}function Vp(O,j,q=z(O)){if(q)Q(O,q);let X=(je)=>new Date(je.getFullYear(),je.getMonth(),je.getDate()).getTime(),ne=X(new Date),te=new Date(ne);te.setDate(te.getDate()-(j-1));let le=te.getTime(),ce=[],de={count:0};for(let je of q?Jn(q,de):[])for(let Ve of Mt(je,de)){let Fe=new Date(Ve.ts).getTime();if(!Number.isFinite(Fe))continue;if(Fe>=le)ce.push(Ve)}ce.sort((je,Ve)=>new Date(Ve.ts).getTime()-new Date(je.ts).getTime());let ke=Array.from({length:j},()=>0),xe=Array.from({length:j},()=>0),Re={},Ee={},$e={},Le=0,Ne=0;for(let je of ce){let Ve=je.agent||"unknown";Re[Ve]=(Re[Ve]??0)+1;let Fe=Math.round((ne-X(new Date(je.ts)))/86400000),nn=j-1-Fe,tn=Fe>=0&&Fe<j;if(tn)xe[nn]=(xe[nn]??0)+1;if(je.decision!=="allow"){if(Le++,je.ruleId)Ee[je.ruleId]=(Ee[je.ruleId]??0)+1;let en=ts(je.segment||je.command);if(en)$e[en]=($e[en]??0)+1;if(je.failureStage)Ne++;if(tn)ke[nn]=(ke[nn]??0)+1}}return{days:j,logsDir:q,homeDir:O.home,totalInWindow:ce.length,truncated:ce.length>Xo,unreadable:de.count,counts:{blocked:Le,allowed:ce.length-Le,agents:Re,blockedByDay:ke,analyzedByDay:xe,rules:Ee,commands:$e,errors:Ne},entries:Mw(ce).sort((je,Ve)=>new Date(Ve.ts).getTime()-new Date(je.ts).getTime())}}import{spawn as Uw}from"node:child_process";import{existsSync as Bw,statSync as Gw}from"node:fs";var qw=120000,es="Choose the project folder",Vw=`try
  return POSIX path of (choose folder with prompt "${es}")
on error number -128
  return ""
end try`,Ww=`Add-Type -AssemblyName System.Windows.Forms
$dialog = New-Object System.Windows.Forms.FolderBrowserDialog
$dialog.Description = '${es}'
if ($dialog.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { [Console]::Out.Write($dialog.SelectedPath) }`,Wp=[{binary:"zenity",args:["--file-selection","--directory",`--title=${es}`]},{binary:"kdialog",args:["--getexistingdirectory",".","--title",es]}];function qi(O,j){if(O==="darwin"||O==="win32")return!0;if(O!=="linux")return!1;if(!j.DISPLAY&&!j.WAYLAND_DISPLAY)return!1;return Wp.some((q)=>Gr(q.binary,j))}function zw(O,j){if(O==="darwin")return{cmd:"osascript",args:["-e",Vw]};if(O==="win32")return{cmd:"powershell.exe",args:["-NoProfile","-STA","-Command",Ww]};let q=Wp.find((X)=>Gr(X.binary,j));return q?{cmd:q.binary,args:q.args}:null}function Vi(O=process.platform,j=process.env){let q=zw(O,j);if(!q)return Promise.resolve({error:"No folder dialog is available on this system"});return new Promise((X)=>{let ne=Uw(q.cmd,q.args,{env:j,stdio:["ignore","pipe","pipe"]}),te="",le=!1,ce=(ke)=>{if(le)return;le=!0,clearTimeout(de),X(ke)},de=setTimeout(()=>{ne.kill(),ce({error:"The folder dialog timed out"})},qw);ne.stdout.on("data",(ke)=>{te+=ke.toString()}),ne.on("error",()=>ce({error:`Could not open the folder dialog (${q.cmd})`})),ne.on("close",()=>{let ke=te.trim().replace(/\/+$/,"");if(!ke)return ce({cancelled:!0});if(!Bw(ke)||!Gw(ke).isDirectory())return ce({error:"That selection is not a folder on disk"});ce({path:ke})})})}var zp=["en","ja","zh-CN"],Jp=["light","dark"],ns=(O,j)=>O.includes(j),Kp=(O)=>{let j=e(O)?O:{};return{...ns(zp,j.language)?{language:j.language}:{},...ns(Jp,j.theme)?{theme:j.theme}:{}}},Yp=(O)=>{if(!e(O))return null;let j=Object.keys(O).every((ne)=>ne==="language"||ne==="theme"),q=O.language===void 0||ns(zp,O.language),X=O.theme===void 0||ns([...Jp,"auto"],O.theme);return j&&q&&X?O:null},Zp=(O,j)=>{let q=j.language??O.language,X=j.theme==="auto"?void 0:j.theme??O.theme;return{...q?{language:q}:{},...X?{theme:X}:{}}};var Qp=`<!doctype html>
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

.card.list,
.panel-list {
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

.page-head .link-button {
  white-space: normal;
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

input.mono,
textarea {
  font-family: var(--font-mono);
  font-size: 13px;
}

textarea {
  min-height: 96px;
  padding: 8px 10px;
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

button:disabled,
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

.feed-agent,
.feed-command,
.feed-rule {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.feed-agent {
  color: var(--muted);
  font-size: 13px;
}

.feed-rule {
  max-width: 30ch;
  color: var(--faint);
  font-family: var(--font-mono);
  font-size: 12.5px;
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
  white-space: normal;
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

  .rule-count-row,
  .agent-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .agent-status:empty,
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

  .panel-head,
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

@media (max-width: 344px) {
  .sidenav a {
    padding-inline: 6px;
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
              <a class="link-button" href="https://ccsafetynet.com/docs/configuration/policy" target="_blank" rel="noopener" data-i18n="policyGuide"></a>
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
              <a class="link-button" href="https://ccsafetynet.com/docs/guides/troubleshooting" target="_blank" rel="noopener" data-i18n="troubleshootAgents"></a>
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
  policyGuide: "Policy configuration guide",
  troubleshootAgents: "Troubleshoot an agent",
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
  policyGuide: "ポリシー設定ガイド",
  troubleshootAgents: "エージェントのトラブルシューティング",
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
  policyGuide: "策略配置指南",
  troubleshootAgents: "排查智能体接入问题",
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

// src/core/is-record.ts
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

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
function installWithVersionProbe(flag, artifactKind, executable) {
  return { flag, artifactKind, probeCommand: [executable, "--version"] };
}
var catalog = [
  {
    id: "antigravity-cli",
    displayName: "Antigravity CLI",
    runtime: {
      flags: ["-ac", "--agy-cli"],
      description: "Run as Antigravity CLI PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--agy-cli", "plugin", "agy")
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
    install: installWithVersionProbe("--claude-code", "plugin", "claude")
  },
  {
    id: "codex",
    displayName: "Codex",
    runtime: {
      flags: ["-cx", "--codex"],
      description: "Run as a Codex PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--codex", "plugin", "codex")
  },
  {
    id: "copilot-cli",
    displayName: "GitHub Copilot CLI",
    runtime: {
      flags: ["-cp", "--copilot-cli"],
      description: "Run as GitHub Copilot CLI PreToolUse hook",
      legacyTopLevelFlags: ["-cp", "--copilot-cli"]
    },
    install: installWithVersionProbe("--copilot-cli", "plugin", "copilot")
  },
  {
    id: "gemini-cli",
    displayName: "Gemini CLI",
    runtime: {
      flags: ["-gc", "--gemini-cli"],
      description: "Run as Gemini CLI BeforeTool hook",
      legacyTopLevelFlags: ["-gc", "--gemini-cli"]
    },
    install: installWithVersionProbe("--gemini-cli", "extension", "gemini")
  },
  {
    id: "grok-build",
    displayName: "Grok Build",
    runtime: {
      flags: ["-gb", "--grok-build"],
      description: "Run as Grok Build PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--grok-build", "hook config", "grok")
  },
  {
    id: "hermes-agent",
    displayName: "Hermes Agent",
    runtime: {
      flags: ["-ha", "--hermes-agent"],
      description: "Run as Hermes Agent pre_tool_call hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--hermes-agent", "plugin", "hermes")
  },
  {
    id: "kimi-code",
    displayName: "Kimi Code",
    runtime: {
      flags: ["-kc", "--kimi-code"],
      description: "Run as Kimi Code PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--kimi-code", "hook config", "kimi")
  },
  {
    id: "mistral-vibe",
    displayName: "Mistral Vibe",
    runtime: {
      flags: ["-mv", "--mistral-vibe"],
      description: "Run as Mistral Vibe pre_tool hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--mistral-vibe", "hook config", "vibe")
  },
  {
    id: "openclaw",
    displayName: "OpenClaw",
    install: installWithVersionProbe("--openclaw", "plugin", "openclaw")
  },
  {
    id: "opencode",
    displayName: "OpenCode",
    install: installWithVersionProbe("--opencode", "plugin", "opencode")
  },
  {
    id: "pi",
    displayName: "Pi",
    install: installWithVersionProbe("--pi", "package", "pi")
  },
  {
    id: "oh-my-pi",
    displayName: "Oh My Pi",
    install: installWithVersionProbe("--omp", "package", "omp")
  },
  {
    id: "cursor",
    displayName: "Cursor",
    runtime: {
      flags: ["-cu", "--cursor"],
      description: "Run as Cursor preToolUse hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--cursor", "hook config", "cursor")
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
    install: installWithVersionProbe("--devin", "hook config", "devin")
  },
  {
    id: "droid",
    displayName: "Factory Droid",
    runtime: {
      flags: ["-fd", "--droid"],
      description: "Run as Factory Droid PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--droid", "hook config", "droid")
  },
  {
    id: "qwen-code",
    displayName: "Qwen Code",
    runtime: {
      flags: ["-qc", "--qwen-code"],
      description: "Run as Qwen Code PreToolUse hook",
      legacyTopLevelFlags: []
    },
    install: installWithVersionProbe("--qwen-code", "hook config", "qwen")
  },
  {
    id: "vscode",
    displayName: "VS Code",
    install: installWithVersionProbe("--vscode", "plugin", "code")
  },
  {
    id: "amp",
    displayName: "Amp Code",
    install: installWithVersionProbe("--amp", "plugin", "amp")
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
var collectProjectProposal = (marked, policy) => {
  const markedOverrides = (section) => {
    const overrides = Object.fromEntries(Object.entries(policy[section].overrides).filter(([key, value]) => value !== undefined && marked.has(\`\${section}.overrides.\${key}\`)));
    return Object.keys(overrides).length > 0 ? { overrides } : {};
  };
  const sections = {
    safety: {
      ...marked.has("safety.level") ? { level: policy.safety.level } : {},
      ...markedOverrides("safety")
    },
    workflow: marked.has("workflow.worktree_mode") ? { worktree_mode: policy.workflow.worktree_mode } : {},
    destructive_command_protection: {
      ...marked.has("destructive_command_protection.enabled") ? { enabled: policy.destructive_command_protection.enabled } : {},
      ...markedOverrides("destructive_command_protection"),
      ...marked.has("destructive_command_protection.allow_paths") ? { allow_paths: policy.destructive_command_protection.allow_paths } : {}
    },
    secret_protection: {
      ...marked.has("secret_protection.enabled") ? { enabled: policy.secret_protection.enabled } : {},
      ...markedOverrides("secret_protection"),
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
var refreshProjectProposal = (draft) => {
  draftPolicy = overlayProjectProposal(draft.baseline, collectProjectProposal(markedFields, draftPolicy));
  renderPolicySections();
  refreshPolicyPreview();
};
var unmarkProjectField = (field) => {
  if (projectDraft && markedFields.delete(field))
    refreshProjectProposal(projectDraft);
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
var createPathList = (prefix) => {
  const section = prefix === "allow-paths" ? "destructive_command_protection" : "secret_protection";
  const field = \`\${section}.\${prefix === "deny-paths" ? "deny_paths" : "allow_paths"}\`;
  const getPaths = () => prefix === "deny-paths" ? draftPolicy.secret_protection.deny_paths : draftPolicy[section].allow_paths;
  const setPaths = (paths, policy = draftPolicy) => {
    if (prefix === "deny-paths") {
      policy.secret_protection.deny_paths = paths;
      return;
    }
    policy[section].allow_paths = paths;
  };
  const validateAdditions = async (additions) => {
    const candidate = collectFormPolicy();
    setPaths([...getPaths(), ...additions], candidate);
    const result = await requestPolicyPreview(withoutOverlongMessages(candidate));
    return result.ok && result.data?.preview ? null : errorText(result);
  };
  const setHint = (text) => {
    qs(\`\${prefix}-hint\`).textContent = text;
    qs(\`\${prefix}-hint\`).hidden = !text;
  };
  const render = () => {
    const paths = getPaths();
    const disabled = !draftPolicy[section].enabled;
    qs(\`\${prefix}-count\`).textContent = paths.length > 0 ? String(paths.length) : "";
    qs(\`\${prefix}-input\`).disabled = disabled;
    qs(\`\${prefix}-add-button\`).disabled = disabled;
    qs(\`\${prefix}-list\`).innerHTML = paths.map((path, index) => \`<li class="path-item\${disabled ? " row-disabled" : ""}">
          <code>\${escapeHtml(path)}</code>
          <button type="button" class="quiet icon-only" data-path-list="\${prefix}" data-path-remove="\${index}" \${disabled ? "disabled" : ""} aria-label="\${escapeHtml(t.removePath(path))}">\${icons.remove}</button>
        </li>\`).join("");
  };
  const claimForProject = () => {
    if (!projectDraft || markedFields.has(field))
      return;
    markedFields.add(field);
    setPaths([]);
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
    const claimed = projectDraft !== null && !markedFields.has(field);
    const previousPaths = getPaths();
    claimForProject();
    const submitted = qs(\`\${prefix}-input\`).value;
    const additions = entries.filter((entry) => !getPaths().includes(entry));
    if (additions.length) {
      adding = true;
      const error = await validateAdditions(additions).finally(() => {
        adding = false;
      });
      if (projectDraft !== scope)
        return;
      if (error) {
        setHint(t.notAdded(additions.join(", "), error));
        if (claimed) {
          markedFields.delete(field);
          setPaths(previousPaths);
          syncProjectChips();
        }
        return;
      }
    }
    const current = getPaths();
    const duplicates = entries.filter((entry) => current.includes(entry));
    setPaths([...current, ...additions.filter((entry) => !current.includes(entry))]);
    if (qs(\`\${prefix}-input\`).value === submitted)
      qs(\`\${prefix}-input\`).value = "";
    setHint(duplicates.length ? t.alreadyListed(duplicates.join(", ")) : "");
    render();
    afterEdit(false);
    qs(\`\${prefix}-input\`).focus();
  };
  const remove = (index) => {
    claimForProject();
    setPaths(getPaths().filter((_, position) => position !== index));
    setHint("");
    render();
    afterEdit(false);
  };
  return { render, add, remove };
};
var pathLists = {
  "allow-paths": createPathList("allow-paths"),
  "deny-paths": createPathList("deny-paths"),
  "secret-allow-paths": createPathList("secret-allow-paths")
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
  const isOptionalPathList = (value) => value === undefined || Array.isArray(value) && value.every((item) => typeof item === "string");
  const isPolicyShape = isRecord(parsed) && isRecord(parsed.safety) && typeof parsed.safety.level === "string" && Object.hasOwn(presets, parsed.safety.level) && isRecord(parsed.safety.overrides) && isRecord(parsed.workflow) && isRecord(parsed.destructive_command_protection) && isRecord(parsed.destructive_command_protection.overrides) && isOptionalPathList(parsed.destructive_command_protection.allow_paths) && isRecord(parsed.secret_protection) && isRecord(parsed.secret_protection.overrides) && isOptionalPathList(parsed.secret_protection.deny_paths) && isOptionalPathList(parsed.secret_protection.allow_paths) && isRecord(parsed.audit);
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
  if (projectDraft)
    return refreshProjectProposal(projectDraft);
  draftPolicy[section].overrides = {};
  renderRules();
  afterEdit();
};
var setRuleOverride = (section, ruleId, active, inherited) => {
  const overrides = draftPolicy[section].overrides;
  if (!projectDraft && active === inherited) {
    delete overrides[ruleId];
    return;
  }
  overrides[ruleId] = active ? "on" : "off";
  if (projectDraft)
    markedFields.add(\`\${section}.overrides.\${ruleId}\`);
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
  const section = secret ? "secret_protection" : "destructive_command_protection";
  draftPolicy[section].enabled = input.checked;
  markProjectField(\`\${section}.enabled\`);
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
    setRuleOverride("destructive_command_protection", destructiveId, control.checked, preview?.rules[destructiveId]?.inheritedEnabled);
    afterEdit();
    return;
  }
  const setSecretOverride = (rule) => setRuleOverride("secret_protection", rule.id, control.checked, !rule.defaultOff);
  const secretGroup = control.dataset.secretGroupActive;
  if (secretGroup) {
    state?.secretPatterns.filter((rule) => rule.category === secretGroup).forEach(setSecretOverride);
    renderRules();
    afterEdit(false);
    return;
  }
  const secretRule = state?.secretPatterns.find((rule) => rule.id === control.dataset.secretActive);
  if (secretRule) {
    setSecretOverride(secretRule);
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
  const docs = { en: "/docs", ja: "/docs/ja", "zh-CN": "/docs/zh-Hans" }[locale];
  document.querySelectorAll('a[href^="https://ccsafetynet.com/docs"]').forEach((link) => {
    link.pathname = link.pathname.replace("/docs", docs);
  });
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
`;var Xp='<script id="ccsn-data" type="application/json">';function em(O,j=Qp){return j.replace(Xp,()=>Xp+JSON.stringify(O).replaceAll("<","\\u003c"))}var zi="kenryu42/cc-safety-net",ek=`https://github.com/${zi}`,cm=1e4,nk=7,tk="The project draft directory changed; reload the draft before applying.",rk="audit settings are user scope only; remove the audit section from a project proposal";async function dm(O,j={}){let q=mn({label:"gui",booleans:{noOpen:["--no-open"]}},O),X=j.log??console.log,ne=j.error??console.error;if(q.errors.length>0){for(let le of q.errors)ne(le);return ne("Usage: cc-safety-net gui [--no-open]"),1}let te=await ok(l,j);if(X(`CC Safety Net policy GUI: ${te.url}`),!q.flags.noOpen)try{await(j.openBrowser??hk)(te.url)}catch(le){ne(`Failed to open browser: ${le instanceof Error?le.message:String(le)}`),ne(`Open this URL manually: ${te.url}`)}if(j.keepAlive===!1)return await te.close(),0;return await gk(te),0}async function ok(O,j={}){let q=Jw(24).toString("base64url"),X={dir:null,revision:0},ne=Zw((ce,de)=>{sk(O,ce,de,q,j,X)});await new Promise((ce,de)=>{ne.once("error",de),ne.listen(0,"127.0.0.1",()=>{ne.off("error",de),ce()})});let le=`http://127.0.0.1:${ne.address().port}`;return{origin:le,token:q,url:`${le}/?token=${encodeURIComponent(q)}`,close:()=>fk(ne)}}async function sk(O,j,q,X,ne,te){let le=O(),ce=new URL(j.url??"/","http://127.0.0.1");if(j.method==="GET"&&ce.pathname==="/favicon.ico"){q.writeHead(204,{"cache-control":"no-store"}),q.end();return}if(!uk(j,ce,X)){rn(q,403,{error:"Forbidden"});return}if(j.method==="GET"&&ce.pathname==="/"){let de=tm(nm(le,ne));await Promise.resolve(ne.buildDocument?.()).then((ke)=>mk(q,em({token:X,preferences:de},ke)),(ke)=>rn(q,500,{error:ke instanceof Error?ke.message:String(ke)}));return}if(j.method==="POST"&&ce.pathname==="/api/preferences"){let de=await ar(j,q);if(!de)return;let ke=Yp(de.value);if(!ke){rn(q,400,{errors:["preferences accept only language (en, ja, zh-CN) and theme (auto, light, dark)"]});return}let xe=nm(le,ne),Re=Zp(tm(xe),ke),Ee=ik(xe,Re);rn(q,Ee?500:200,Ee?{errors:[Ee]}:{preferences:Re});return}if(j.method==="GET"&&ce.pathname==="/api/policy"){let de=Wu(le,ne),ke=w(le,Wi(ne));rn(q,200,{...de,configState:rt(ke),...ke.policyScopes?{projectPolicy:{path:y(ne.cwd??process.cwd()),weakenings:ke.policyScopes.weakeningsIgnored?[]:ke.policyScopes.weakenings}}:{},destructiveCommandRules:Y,secretPatterns:xt,secretDenial:{reason:lt,intent:ct},version:dn(),preview:de.errors.length>0?null:et(de.policy,le.env)});return}if(j.method==="POST"&&ce.pathname==="/api/policy/preview"){let de=await ar(j,q);if(!de)return;let ke=zu(le,de.value);rn(q,ke.errors.length>0?400:200,ke);return}if(j.method==="POST"&&ce.pathname==="/api/policy/explain"){let de=await ar(j,q);if(!de)return;let ke=de.value;if(ke===null||typeof ke.command!=="string"){rn(q,400,{errors:["command must be a string"]});return}let xe=Or(ke.policy,le.home);if(xe.length>0){rn(q,400,{errors:xe});return}rn(q,200,ck(le,ke.command,ke.policy,ne));return}if(j.method==="POST"&&ce.pathname==="/api/policy"){let de=await ar(j,q);if(!de)return;let ke=Ln(le,de.value,ne);rn(q,ke.errors.length>0?400:200,ke);return}if(j.method==="POST"&&ce.pathname==="/api/reset"){rn(q,200,Ln(le,ae,ne));return}if(j.method==="POST"&&ce.pathname==="/api/repair"){rn(q,200,Ju(le,ne));return}if(j.method==="POST"&&ce.pathname==="/api/policy/project/choose-directory"){let de=await(ne.chooseDirectory??Vi)();if("path"in de)te.dir=de.path,te.revision+=1;rn(q,200,{cancelled:"cancelled"in de,..."error"in de?{error:de.error}:{}});return}if(j.method==="GET"&&ce.pathname==="/api/policy/project"){let de=um(te,ne),ke=pm(le,de,ne),xe=ke?{projection:{},diagnostics:[ke]}:rm(de,le.home),Re=Dr(le,ne);rn(q,200,{path:y(de),revision:te.revision,baseline:Re.baseline,userPolicyDiagnostics:Re.diagnostics,projection:xe.projection,projectionDiagnostics:xe.diagnostics,canPickDirectory:qi(process.platform,process.env)});return}if(j.method==="POST"&&ce.pathname==="/api/policy/project/diff"){let de=await om(le,j,q,te,ne);if(!de)return;let ke=rm(de.dir,le.home),xe=Dr(le,ne).baseline,Re=se(xe,Se(de.proposal,le.home).policy);rn(q,200,{rows:Uo(se(xe,ke.projection).policy,Re.policy,!1),weakenings:Re.weakenings,existingFileDiagnostics:ke.diagnostics});return}if(j.method==="POST"&&ce.pathname==="/api/policy/project/apply"){let de=await om(le,j,q,te,ne);if(!de)return;let ke=lk(de.dir,de.proposal,le.home);rn(q,ke.errors.length>0?500:200,ke);return}if(j.method==="GET"&&ce.pathname==="/api/activity"){let de=ue(le,ne),ke=dk(ce.searchParams.get("days"),de);if(ke===null){rn(q,400,{error:`days must be an integer between 1 and ${de}`});return}rn(q,200,Vp(le,ke,ne.activityLogsDir));return}if(j.method==="POST"&&ce.pathname==="/api/rules/choose-directory"){rn(q,200,await Vi());return}if(j.method==="GET"&&ce.pathname==="/api/rules"){let de=J(le,Wi(ne)),ke=new Map(de.rules.map((xe)=>[xe.name,xe]));rn(q,200,{projectPath:ne.cwd??process.cwd(),canPickDirectory:qi(process.platform,process.env),rulebooks:de.rulebooks.map((xe)=>({source:xe.source,spec:xe.spec,name:xe.name,version:xe.version,rules:xe.rules.flatMap((Re)=>{let Ee=ke.get(Re);if(!Ee)return[];return[{name:Ee.name,command:Ee.command,subcommand:Ee.subcommand,block_args:Ee.block_args,reason:Ee.reason}]})})),errors:de.errors,warnings:de.warnings});return}if(j.method==="GET"&&ce.pathname==="/api/star/context"){rn(q,200,await(ne.fetchStarContext??(()=>Ck(le,{logsDir:ne.activityLogsDir})))());return}if(j.method==="POST"&&ce.pathname==="/api/star"){let de=await(ne.starRepo??yk)();rn(q,200,de.ok?{ok:!0}:{ok:!1,fallbackUrl:ek});return}if(j.method==="GET"&&ce.pathname==="/api/integrations"){rn(q,200,await(ne.fetchIntegrations??(()=>vk(le)))());return}if(j.method==="GET"&&ce.pathname==="/api/health"){rn(q,200,await(ne.fetchHealth??wk)());return}if(j.method==="POST"&&(ce.pathname==="/api/install"||ce.pathname==="/api/uninstall")){let de=await ar(j,q);if(!de)return;let ke=de.value?.target;if(typeof ke!=="string"||!In.some((Re)=>Re.target===ke)){rn(q,400,{error:"unknown target"});return}let xe=ce.pathname==="/api/install"?"install":"uninstall";rn(q,200,await(ne.runIntegration??kk)(xe,ke));return}rn(q,404,{error:"Not found"})}function nm(O,j){return Qw(lm(me(O,j)),"gui.json")}function tm(O){if(!am(O))return{};try{return Kp(JSON.parse(Yw(O,"utf-8")))}catch{return{}}}function ik(O,j){try{return Kw(lm(O),{recursive:!0}),sn(O,`${JSON.stringify(j,null,2)}
`),null}catch(q){return q instanceof Error?q.message:String(q)}}function Wi(O){return{...O,cwd:O.cwd??process.cwd()}}function um(O,j){return O.dir??j.cwd??process.cwd()}function pm(O,j,q){if(!M(O,{...q,cwd:j}))return null;return`${y(j)} is the user policy, not a project policy; choose a project directory, or run the GUI from one`}function rm(O,j){let q=y(O),X=am(q)?Ht(q):{value:void 0,errors:[]},ne=Se(X.value,j);return{projection:ne.policy,diagnostics:[...X.errors,...ne.diagnostics]}}async function om(O,j,q,X,ne){let te=um(X,ne),le=X.revision,ce=await ar(j,q);if(!ce)return null;let de=ce.value;if(typeof de?.revision!=="number")return rn(q,400,{errors:["revision must be a number"]}),null;if(de.revision!==le)return rn(q,409,{errors:[tk]}),null;let ke=pm(O,te,ne);if(ke)return rn(q,400,{errors:[ke]}),null;let xe=ak(de.proposal,O.home);if(xe.length>0)return rn(q,400,{errors:xe}),null;return{dir:te,proposal:de.proposal}}function ak(O,j){let q=Or(O,j);if(q.length>0)return q;return[...O?.audit===void 0?[]:[rk],...Qe(O)]}function lk(O,j,q){let X=y(O),ne=Bo(j,I(j,q));try{return S(i(T(O,"project policy"),X),`${JSON.stringify(ne,null,2)}
`),{path:X,errors:[]}}catch(te){return{path:X,errors:[te instanceof Error?te.message:String(te)]}}}function ck(O,j,q,X){let ne=I(q,O.home),te=w(O,Wi(X)),le=we({rules:te.policy.rules,transparentWrappers:te.policy.transparentWrappers,heredocDataWrappers:te.policy.heredocDataWrappers,commandTools:te.policy.commandTools,safety:nt(ne.safety),worktreeMode:ne.workflow.worktree_mode,destructiveCommandProtectionEnabled:ne.destructive_command_protection.enabled,destructiveCommandRuleOverrides:ne.destructive_command_protection.overrides,destructiveCommandAllowPaths:ne.destructive_command_protection.allow_paths,secretProtection:{enabled:ne.secret_protection.enabled,disabledRules:Et(ne.secret_protection.overrides),denyPaths:ne.secret_protection.deny_paths,allowPaths:ne.secret_protection.allow_paths},ruleMessages:St(ne)});return Er(j,{policySnapshot:le,cwd:X.cwd,userConfigDir:X.userConfigDir},O)}function dk(O,j){if(O===null)return Math.min(nk,j);let q=Number(O);if(!Number.isInteger(q)||q<1||q>j)return null;return q}function uk(O,j,q){if(j.searchParams.get("token")!==q)return!1;if(O.method!=="POST")return!0;return O.headers["x-cc-safety-net-token"]===q}var pk=1048576;async function ar(O,j){let q=[],X=0;for await(let ne of O){let te=ne;if(X+=te.byteLength,X>pk){rn(j,413,{errors:["Request body is too large"]});return}q.push(te)}try{return{value:JSON.parse(Buffer.concat(q).toString("utf-8")||"{}")}}catch(ne){rn(j,400,{errors:[`Invalid JSON: ${ne instanceof Error?ne.message:String(ne)}`]});return}}function mk(O,j){O.writeHead(200,{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}),O.end(j)}function rn(O,j,q){O.writeHead(j,{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}),O.end(JSON.stringify(q))}function fk(O){return new Promise((j,q)=>{O.close((X)=>X?q(X):j())})}function gk(O){return new Promise((j)=>{let q=()=>{process.off("SIGINT",X),process.off("SIGTERM",X)},X=()=>{q(),O.close().then(j)};process.once("SIGINT",X),process.once("SIGTERM",X)})}function hk(O){let j=process.platform==="darwin"?"open":process.platform==="win32"?"cmd":"xdg-open",q=process.platform==="win32"?["/c","start","",O]:[O];return new Promise((X,ne)=>{let te=im(j,q,{detached:!0,stdio:"ignore"}),le=(de)=>{te.off("spawn",ce),ne(de)},ce=()=>{te.off("error",le),te.unref(),X()};te.once("error",le),te.once("spawn",ce)})}async function yk(O="gh",j=cm){return{ok:await xk(O,["api","-X","PUT",`/user/starred/${zi}`],j)===0}}async function vk(O,j={}){let q=await qr((ne)=>Xt({environment:O,cwd:process.cwd(),openCodeVersion:ne}).status!=="n/a",j.fetcher),X=bk(O,q);return{targets:Tn.map((ne)=>{let te=X.find((le)=>le.platform===ne.id);return{target:ne.id,label:un(ne.id),version:q.versions[ne.id]??null,status:te?.configured?"active":te?.detected?"disabled":te?.inspectionStatus==="not-inspected"?"not-inspected":"not-installed"}}),system:{version:q.version,nodeVersion:q.nodeVersion,platform:q.platform}}}function bk(O,j){return er(O,process.cwd(),{ampPluginListOutput:j.ampPluginListOutput,codexPluginListOutput:j.codexPluginListOutput,copilotCliVersion:j.versions["copilot-cli"],vscodeVersion:j.versions.vscode,openCodeVersion:j.versions.opencode,openCodePluginListOutput:j.openCodePluginListOutput})}async function wk(O={}){let j=await(O.checkUpdates??Fn)();return{update:{latestVersion:j.latestVersion??null,updateAvailable:j.updateAvailable}}}var sm=Promise.resolve();function kk(O,j,q={}){let X=async()=>{let te=[],{log:le,error:ce}=console;console.log=(...de)=>te.push(de.map(String).join(" ")),console.error=console.log;try{return{ok:await $r(O,[],{selectTargets:async()=>[j],output:new Xw({write(ke,xe,Re){te.push(String(ke).replace(/\n$/,"")),Re()}}),...q})===0&&j!=="vscode",output:te.join(`
`)}}finally{console.log=le,console.error=ce}},ne=sm.then(X);return sm=ne.then(()=>{return},()=>{return}),ne}async function Ck(O,j={}){let[q,X]=await Promise.all([Sk(j.fetchRepo),Promise.resolve(Ur(O,ue(O),j.logsDir).totalBlocked)]);return{starCount:q,blockedTotal:X}}function xk(O,j,q){return new Promise((X)=>{let ne=im(O,j,{stdio:"ignore",windowsHide:!0}),te=!1,le=setTimeout(()=>{ne.kill(),ce(null)},q),ce=(de)=>{if(te)return;te=!0,clearTimeout(le),X(de)};ne.once("error",()=>ce(null)),ne.once("close",ce)})}async function Sk(O=fetch){try{let j=await O(`https://api.github.com/repos/${zi}`,{headers:{accept:"application/vnd.github+json"},signal:AbortSignal.timeout(cm)});if(!j.ok)return null;let q=await j.json();return typeof q.stargazers_count==="number"?q.stargazers_count:null}catch{return null}}function Pk(O){if(O[0]!=="help")return!1;let j=O[1];if(!j)ki(),process.exit(0);if(Ir(j))process.exit(0);console.error(`Unknown command: ${j}`),console.error("Run 'cc-safety-net --help' for available commands."),process.exit(1)}var Rk={hook:async()=>{console.error("hook requires exactly one integration flag. Try: cc-safety-net hook --kimi-code"),Ir("hook",console.error),process.exit(1)},install:async(O)=>{process.exit(await $r("install",O))},update:async(O)=>{process.exit(await Li(O))},uninstall:async(O)=>{process.exit(await $r("uninstall",O))},rule:async(O)=>{process.exit(await Bp(l(),O))},policy:async(O)=>{process.exit(await Qu(l(),O))},status:async(O)=>{if(an(mn({label:"status"},O).errors))process.exit(1);qp(l())},statusline:async(O)=>{let j=mn({label:"statusline",booleans:{claudeCode:["-cc","--claude-code"]}},O);if(j.errors.length===0&&j.flags.claudeCode){await Gi(l());return}if(an(j.errors),!j.flags.claudeCode)console.error("statusline requires --claude-code (-cc)");Ir("statusline",console.error),process.exit(1)},doctor:async(O)=>{let j=ui(O);if(!j)process.exit(1);let q=await fd(l(),{json:j.json,skipUpdateCheck:j.skipUpdateCheck});process.exit(q)},logs:async(O)=>{process.exit(await na(l(),O))},gui:async(O)=>{process.exit(await dm(O))},explain:async(O)=>{process.exit(await Sd(l(),O))}};async function Ek(O){let j=mn({label:"cc-safety-net",booleans:{version:["-V","--version"]},positionals:"list"},O);if(Pk(O))return;let q=O[0],X=q?Mr(q):void 0;if(j.help&&X&&X.name!=="rule")Ir(X.name),process.exit(0);if(!q||j.help&&!X)ki(),process.exit(0);if(j.flags.version)Rd(),process.exit(0);if(X){await Rk[X.name](O.slice(1));return}if(q==="--statusline"){await Gi(l());return}console.error(q.startsWith("-")?`Unknown option: ${q}`:`Unknown command: ${q}`),console.error("Run 'cc-safety-net --help' for usage."),process.exit(1)}export{Ek as runCli};
