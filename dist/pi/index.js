import"../chunks/index-8eqh9cx2.js";import{Tt}from"../chunks/index-bs67he61.js";import{se}from"../chunks/index-znx5ctps.js";import"../chunks/index-34c66zey.js";import"../chunks/index-w08f0jw6.js";var o="cc-safety-net",r="Operate CC Safety Net: explain blocks, rules, integrations, diagnostics",s="Help me with CC Safety Net.";function t(e){e.registerCommand(o,{description:r,handler:async(n,i)=>{e.sendUserMessage(a(n),i.isIdle()?void 0:{deliverAs:"followUp"})}})}function a(e){return`${se.slice(se.indexOf("# CC Safety Net")).trimEnd()}

## User request

${e.trim()||s}`}function m(e){Tt(e),t(e)}export{m as default};
