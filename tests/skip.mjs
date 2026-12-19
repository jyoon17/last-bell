import fs from 'fs';import vm from 'vm';import assert from 'node:assert/strict';
let code=fs.readFileSync('web/art.js','utf8')+'\n'+fs.readFileSync('web/game.js','utf8').replace('render();\n})();','globalThis.test={get S(){return S},get overlay(){return overlay},get screen(){return screen},get focus(){return focus},get settings(){return settings},checkWin,render,nightStart,cast,resolveVerdict,nightResolve,dawn};render();\n})();');
function run(seed,role){
 let root={contains:()=>true,addEventListener:(t,f)=>{if(t==='click')root.click=f},querySelector:()=>null},el={innerHTML:'',prepend:()=>{throw Error('UI reported error')}},save={},errors=[];
 let math=Object.create(Math);math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 let ctx={Math:math,document:{getElementById:i=>i==='lastbell52'?root:el,createElement:()=>({setAttribute(){}})},window:{},localStorage:{getItem:k=>save[k]||null,setItem:(k,v)=>save[k]=v},setTimeout:()=>0,console:{error:(...e)=>errors.push(e)}};vm.createContext(ctx);vm.runInContext(code,ctx);
 const click=(a,x='')=>{let re=new RegExp('data-a="'+a+'" data-x="'+String(x).replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')+'"'); // HTML availability is tested for all primary controls
 if(!re.test(el.innerHTML))throw Error('Missing button '+a+' '+x+' phase '+ctx.test.S?.phase+' overlay '+ctx.test.overlay);
 root.click({target:{closest:()=>({dataset:{a,x:String(x)},disabled:false})}});if(errors.length)throw errors[0][1];};
 const first=(a)=>{let re=new RegExp('data-a="'+a+'" data-x="([^"]*)"');let m=el.innerHTML.match(re);if(!m)throw Error('Missing action '+a);click(a,m[1])};
 click('picker');click('select',18);click('start');let s=ctx.test.S;assert.equal(s.p.length,24);assert.equal(s.p.filter(p=>p.role==='mafia').length,3);
 // swap roles exclusively in test to exercise all paths; production random assignment untouched.
 if(s.p[s.me].role!==role){let j=s.p.findIndex(p=>p.role===role);[s.p[j].role,s.p[s.me].role]=[s.p[s.me].role,s.p[j].role];}
 click('morning');click('introStart');const names=new Set();for(let k=0;k<24;k++){assert.equal(s.phase,'intro');names.add(s.speaker);click('introNext')}assert.equal(names.size,24);assert(s.introDone);click('beginTalk','am');click('openPresent');assert.equal([...el.innerHTML.matchAll(/data-a="presentStudent"/g)].length,24);let amc=s.clues.find(c=>c.public);click('presentStudent',amc.j);click('presentEvidence',amc.id);assert.equal(s.phase,'am');click('returnPresentation');assert.equal(s.opts[0].a,'nextTopic');
 let ac=s.clues.filter(c=>c.public).length;click('skipDebate');assert(s.clues.filter(c=>c.public).length>=ac);assert(s.line.includes('자동 진행'));
 assert.equal(s.phase,'investIntro');click('invest');click('move',1);{let m=[...el.innerHTML.matchAll(/<button[^>]*data-a="collect" data-x="([^"]+)"[^>]*>/g)].find(m=>!m[0].includes('disabled'));if(!m){click('move',1);m=[...el.innerHTML.matchAll(/<button[^>]*data-a="collect" data-x="([^"]+)"[^>]*>/g)].find(m=>!m[0].includes('disabled'))}click('collect',m[1])}assert.equal(s.energy,5);
 click('interviewPick');first('studentPick');click('confirm','studentPick');click('question','share');let pv=s.clues.find(c=>!c.public&&c.found.includes(s.me));assert(pv);let respondent=s.interview,previous=s.opts[0].a;click('openPresent');click('presentStudent',pv.j);click('presentEvidence',pv.id);assert(!pv.public);assert(pv.found.includes(respondent));click('returnPresentation');assert.equal(s.opts[0].a,previous);click('returnInvest');assert.equal(s.energy,4);
 click('notebook');assert.equal([...el.innerHTML.matchAll(/data-a="noteStudent"/g)].length,24);let v=s.clues.filter(c=>c.found.includes(s.me)||c.public);assert(v.length>0);click('noteStudent',v[0].j);click('pair',v[0].id);if(v.length>1){click('notebook');click('noteStudent',v[1].j);click('pair',v[1].id);click('compare');click('saveLink');}click('close');click('finishInvest');click('openPresent');click('presentStudent',pv.j);click('presentEvidence',pv.id);assert(pv.public);click('returnPresentation');
 let pc=s.clues.filter(c=>c.public).length;click('skipDebate');assert(s.clues.filter(c=>c.public).length>=pc);assert(s.line.includes('자동 진행'));
 assert.equal(s.phase,'vote');click('openVote');first('votePick');click('confirm','votePick');assert.equal(s.lastVotes.length,24);assert.equal(s.phase,'tally');click('defense');
 if(s.phase==='defense'){if(s.nominee===s.me)first('defendSelf');click('verdict');first('resolveVerdict');assert.equal(s.phase,'verdictResult');click('nightStart')}
 assert.equal(s.phase,'nightIntro');click('nightEyes');click('openNight');
 if(ctx.test.overlay==='night'){first('nightPick');click('confirm','nightPick')}
 assert.equal(s.phase,'nightResult');assert(s.night.done);assert(s.night.actions.filter(x=>x.role==='detective').length>=1);assert(s.night.actions.filter(x=>x.role==='doctor').length>=1);let out=s.night.out;click('dawn');assert.equal(s.day,2);assert.equal(s.phase,'morning');if(out!==null)assert.equal(s.p[out].alive,false);
 assert.equal(s.clues.filter(c=>c.day===2).length,15);assert.equal(s.p.filter(p=>p.alive).length,24-(s.verdict?.pass?1:0)-(out===null?0:1));
 click('menu');click('home');click('resume');assert.equal(ctx.test.S.day,2);assert.equal(ctx.test.S.phase,'morning');
 return {role,day:s.day,alive:s.p.filter(p=>p.alive).length,votes:s.lastVotes.length,nightActions:s.night.actions.length};
}
for(let r of ['mafia','detective','doctor','citizen'])console.log(run(100+r.length,r));
