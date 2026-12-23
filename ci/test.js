const assert = require('node:assert/strict');
const js = require('fs').readFileSync('luci-app-tpac-vantage-dashboard/htdocs/luci-static/resources/preload/tpacdash.js','utf8');
const load = new Function('L','baseclass','document','MutationObserver','requestAnimationFrame',js);
let count = 0, scan;
const tile = {isConnected:true,querySelector:()=>true};
const view = {querySelectorAll:()=>['other','tpac'].map(textContent=>({textContent,closest:()=>tile}))};
const L = {loaded:true, env:{dispatchpath:['admin','dashboard']},
    require: async name=>{assert.equal(name,'tpac_topology');return {attach:t=>{assert.equal(t,tile); count++}}}};
load(L,{extend:x=>x},{getElementById:()=>view},class{constructor(fn){scan=fn} observe(){}},fn=>fn());
scan();
setImmediate(()=>assert.equal(count,1));
