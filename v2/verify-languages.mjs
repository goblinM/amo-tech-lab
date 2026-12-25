import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import path from 'node:path';import {fileURLToPath} from 'node:url';import {spawnSync} from 'node:child_process';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const read=f=>fs.readFileSync('dist/'+f,'utf8'),Han=/[\u3400-\u9fff]/u;let count=0;
const check=(v,msg)=>{assert.ok(v,msg);count++};
const rawTexts=new Set(),markup=[],attrs=new Set(),elems=new Map();
const assets=fs.readdirSync('dist/assets');
const mock=sel=>{if(!elems.has(sel)){const a={style:{setProperty(){}},classList:{toggle(){return true},remove(){},add(){}},dataset:{},onclick:null,querySelector:q=>mock(sel+' '+q),querySelectorAll:()=>[],matches:()=>false,scrollIntoView(){},addEventListener(){},focus(){},setAttribute(k,v){if(['aria-label','alt','title','placeholder'].includes(k))attrs.add(v)},getBoundingClientRect:()=>({left:0,width:30})};for(const k of ['textContent','innerHTML']){let v='';Object.defineProperty(a,k,{get:()=>v,set:t=>{v=t;if(k==='innerHTML')markup.push('<section>'+t+'</section>');else rawTexts.add(t)}})}elems.set(sel,a)}return elems.get(sel)};
let slot;
const rootnode={nodeType:1,matches:()=>false,hasAttribute:()=>false,childNodes:[]};
const d={documentElement:rootnode,querySelector:mock,querySelectorAll:()=>[],addEventListener(){},body:{dataset:{entryRole:'engineering'}}};
const loc=new URL('https://example.invalid/engineering/?testID=42&lang=en#ci');
const history={state:{atlasDetail:true,tag:'original'},replaceState(state,unused,url){loc.href=url;this.state=state}};
const w={addEventListener(ev,fn){if(ev==='popstate')slot=fn}};
let observer;const ctx={window:w,document:d,location:loc,history,console,URL,Node:{TEXT_NODE:3,ELEMENT_NODE:1},MutationObserver:class{constructor(fn){observer=fn}observe(){}}};
for(const f of ['data.js','curation.js','architecture.js','enterprise.js','case-en.js','interactive-en.js','interface-en.js','locale.js'])vm.runInNewContext(read(f),ctx,{filename:f});
const js=read('app.js'),cut=js.lastIndexOf("document.addEventListener('click',e=>{const a=e.target.closest('a')");
vm.runInNewContext(js.slice(0,cut)+"window.X={renderMain,renderCase,flip,topProof,belowProof,layoutGame,catchLane,moveLane,selectPlate,GUIDE,EX,g,waves,gwords,read,change:(x)=>{k=x},imgPath,pos,mobilePos,branchSteps,mediaFrames};})();",ctx);
const X=w.X,L=w.AtlasLocale;const checkEn=s=>{if(typeof s!=='string'||!s.trim()||!Han.test(s))return;const e=L.translated(s);check(!Han.test(e),'untranslated: '+s+' => '+e);check(e.trim().length>0,'empty: '+s)};
function leaf(o){if(typeof o==='string'){checkEn(o);return}if(!o||typeof o!=='object')return;Object.values(o).forEach(leaf)}
leaf(w.ATLAS);leaf(w.CURATION);leaf(w.CI.nodes);leaf(w.CI.questions);leaf(X.branchSteps);leaf(X.mediaFrames);
markup.push(...['product','engineering'].map(r=>read(r+'/index.html').replace(/<!doctype html>/i,'')));
for(const role of ['product','engineering']){
 X.renderMain(role);
 for(const key of w.ATLAS.order[role]){
 X.selectPlate(key);const p=w.ATLAS.projects[key];p.hero[role].split(/(?<=，)/).forEach(checkEn);
 // Top and lower exhibits share their actual render functions with the shipped page.
 markup.push(X.topProof[key](),X.belowProof[key](),X.flip(key));checkEn(w.ATLAS.roles[role]+'视角');
 for(const [_,title,caption] of X.mediaFrames[key]||[]){checkEn('放大：'+title);checkEn(title+'：'+caption)}
 checkEn('打开 '+p.title);checkEn('打开 '+p.title+'：'+X.EX[key].proof);
 }
}
for(const key of ['ticket','atp']){
 const bs=Array.from({length:key==='ticket'?3:2},(_,i)=>({v:i?'false':'true',getAttribute(){return this.v},setAttribute(_,v){this.v=v},addEventListener(_,cb){this.go=cb}}));
 const panel={querySelector:()=>mock('scenario-output'),querySelectorAll:()=>bs};
 w.Enterprise.mount(key,{querySelector:()=>panel});bs.slice(1).forEach(b=>b.go());bs[0].go();
}
const ciQuestionButtons=[0,1,2].map(i=>({dataset:{q:i},setAttribute(){}}));
const ciRoot=mock('CI host');ciRoot.querySelectorAll=()=>ciQuestionButtons;
w.CI.mount(ciRoot);for(const b of ciQuestionButtons){b.onclick();mock('#fullDiagram').onclick();for(let i=0;i<19;i++)mock('#nextN').onclick();mock('#fullDiagram').onclick()}
X.change('game');
for(let wave=0;wave<3;wave++){
 X.g.wave=wave;X.layoutGame();for(const [i,choice] of X.waves[wave].entries())if(choice!==wave)X.catchLane(i);
 X.catchLane(X.waves[wave].indexOf(wave));check(L.translated(mock('#gLive').textContent).includes(X.gwords[wave][1]),'Korean preserved in live feedback')
}
for(const s of ['播放位置：00:11 转人工 · 静音沙盒实录。','请点播放器的播放键继续。','19 个节点 / 21 条有向连接','关闭大图','翻回项目摘要','再玩一轮'])checkEn(s);
const parser=`import json,sys
from lxml import html
out=set()
for s in json.load(sys.stdin):
 root=html.fromstring('<div>'+s+'</div>')
 for el in list(root.xpath('//script|//style|//noscript|//*[@data-language-switch]')):
  if el.getparent() is not None: el.getparent().remove(el)
 for t in root.xpath('//text()|//@aria-label|//@alt|//@title|//@placeholder|//meta[@name="description"]/@content'): out.add(str(t))
print(json.dumps(sorted(out),ensure_ascii=False))`;
const result=spawnSync('python3',['-c',parser],{input:JSON.stringify(markup),encoding:'utf8',maxBuffer:16*1024*1024});
check(result.status===0,'lxml rendering snapshot extraction: '+result.stderr);[...rawTexts,...attrs,...JSON.parse(result.stdout)].forEach(checkEn);
check(L.current==='en'&&rootnode.lang==='en','direct EN URL');
const tr={nodeType:3,data:'推荐起点',parentElement:{closest:()=>null}};
rootnode.childNodes.push(tr);L.setLanguage('en');check(tr.data==='Start here','first render in English');
L.setLanguage('zh');check(tr.data==='推荐起点'&&rootnode.childNodes[0]===tr,'exact source restored, same node');check(loc.pathname==='/engineering/'&&loc.hash==='#ci'&&loc.searchParams.get('testID')==='42','locale preserves role/case and unrelated query');check(history.state.atlasDetail&&history.state.tag==='original','original history state retained');
L.setLanguage('en');tr.data='正在导览';observer([{type:'characterData',target:tr}]);check(tr.data==='In focus','new game/diagram live update translated');L.setLanguage('zh');check(tr.data==='正在导览','latest interactive content returns to Chinese');L.setLanguage('en');loc.href='https://example.invalid/engineering/?lang=zh';slot();check(loc.searchParams.get('lang')==='en'&&loc.pathname==='/engineering/'&&loc.hash==='','case close/back retains chosen language');
const mockImg={nodeType:1,matches:()=>false,closest:()=>null,childNodes:[],a:{alt:'选场景'},hasAttribute(k){return Object.hasOwn(this.a,k)},getAttribute(k){return this.a[k]},setAttribute(k,v){this.a[k]=v}};
observer([{type:'attributes',attributeName:'alt',target:mockImg}]);check(mockImg.a.alt==='Choose a setting','accessible text translated without replacing its node');rootnode.childNodes.push(mockImg);L.setLanguage('zh');check(mockImg.a.alt==='选场景','alt restored on toggle');
check(assets.includes('wati-demo.mp4')&&fs.statSync('dist/assets/wati-demo.mp4').size===1299083,'unchanged Wati clip');
check(Object.keys(w.ATLAS.projects).length===7&&Object.keys(w.CI.nodes).length===19&&w.CI.edges.length===21,'seven cases and authored 19/21 CI graph');
for(const role of ['product','engineering']){const h=read(role+'/index.html');check((h.match(/class="language" data-language-switch/g)||[]).length===2,'switch available in map and case');check(/中文<\/button>/.test(h)&&/>EN<\/button>/.test(h),'clear language labels');}
check(js.includes('lang="ko"')&&L.translated('커피')==='커피','Korean spelling retained and marked');
console.log(count+' bilingual checks passed: exhaustive role copy, actual interactive states, generated text & labels, Korean vocabulary, English stubs, exact CN restoration, URL/history state. This suite does not claim device performance.');
