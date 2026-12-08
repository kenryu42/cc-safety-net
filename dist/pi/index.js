import"../chunks/index-akqcj3ra.js";import{_t}from"../chunks/index-qemteab6.js";import{se}from"../chunks/index-znx5ctps.js";import"../chunks/index-8vfv7k1r.js";import"../chunks/index-z92ac5j3.js";var o="cc-safety-net",r="Operate CC Safety Net: explain blocks, rules, integrations, diagnostics",s="Help me with CC Safety Net.";function t(e){e.registerCommand(o,{description:r,handler:async(n,i)=>{e.sendUserMessage(a(n),i.isIdle()?void 0:{deliverAs:"followUp"})}})}function a(e){return`${se.slice(se.indexOf("# CC Safety Net")).trimEnd()}

## User request

${e.trim()||s}`}function m(e){_t(e),t(e)}export{m as default};
