import"../chunks/index-9dw8017x.js";import{Tt}from"../chunks/index-733tddgs.js";import{se}from"../chunks/index-znx5ctps.js";import"../chunks/index-ajktadgs.js";import"../chunks/index-k74826vd.js";var o="cc-safety-net",r="Operate CC Safety Net: explain blocks, rules, integrations, diagnostics",s="Help me with CC Safety Net.";function t(e){e.registerCommand(o,{description:r,handler:async(n,i)=>{e.sendUserMessage(a(n),i.isIdle()?void 0:{deliverAs:"followUp"})}})}function a(e){return`${se.slice(se.indexOf("# CC Safety Net")).trimEnd()}

## User request

${e.trim()||s}`}function m(e){Tt(e),t(e)}export{m as default};
