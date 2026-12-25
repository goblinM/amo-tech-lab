/* V13 independent-entry contract tests. These execute route/locale-facing source code
   and resolve static assets against entry URLs; they do not claim real browser QA. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));
let count=0;
const ck=(cond,msg)=>{assert.ok(cond,msg);count++};
const eq=(a,b,msg)=>{assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)),msg);count++};
const read=f=>fs.readFileSync('dist/'+f,'utf8');
const roleEntries=['product','engineering'];
const roleCN={product:'AI 产品经理',engineering:'AI 应用工程师'};
const caseKeys=['ticket','report','cube','game','wati','ci','atp'];
const caseOrder={product:caseKeys,engineering:['ci','ticket','atp','wati','report','game','cube']};
const domain='https://portfolio.example.invalid';
const js=read('app.js');
const cut=js.lastIndexOf("document.addEventListener('click',e=>{const a=e.target.closest('a')");
ck(cut>0,'app test boundary');
function runtime(role,url,state=null){
 const elements=new Map();
 const loc=new URL(url);
 const doc={body:{dataset:{entryRole:role}},querySelector:el,querySelectorAll:()=>[],addEventListener(){}};
 function el(name){if(!elements.has(name))elements.set(name,{textContent:'',innerHTML:'',dataset:{},style:{setProperty(){}},querySelector:()=>null,querySelectorAll:()=>[],classList:{add(){},remove(){},toggle(){}},setAttribute(){},addEventListener(){},focus(){},scrollIntoView(){}});return elements.get(name)}
 const hist={state,writes:[],replaceState(st,unused,dest){loc.href=new URL(dest,loc.href).href;hist.state=st;hist.writes.push(loc.href)}};
 const window={};
 const ctx={window,document:doc,location:loc,history:hist,console};
 for(const f of ['data.js','curation.js','architecture.js','enterprise.js'])vm.runInNewContext(read(f),ctx);
 vm.runInNewContext(js.slice(0,cut)+'window.T={read,route,normalizeLegacy,renderMain,flip,topProof,belowProof,GUIDE};})();',ctx);
 return {T:window.T,data:window.ATLAS,doc,el,loc,hist};
}
function assetExists(value,source){
 // Fragment and external URLs intentionally do not represent deploy assets.
 const u=new URL(value,source);
 if(u.origin!==domain||u.pathname===new URL(source).pathname)return true;
 let local=path.join('dist',decodeURIComponent(u.pathname.slice(1)));
 if(fs.existsSync(local)&&fs.statSync(local).isDirectory())local=path.join(local,'index.html');
 return fs.existsSync(local)&&fs.statSync(local).isFile();
}
const linkAttrs=html=>[...html.matchAll(/\b(?:src|href|poster|data-zoom)="([^"]+)"/g)].map(m=>m[1]);
const htmlByRole={};
for(const role of roleEntries){
 const html=read(role+'/index.html');
 htmlByRole[role]=html;
 const other=roleEntries.find(r=>r!==role);
 ck(html.includes(`data-entry-role="${role}"`),'entry role in own HTML');
 ck(html.includes('<title>AmoLabs · AMo | '+roleCN[role]+'作品集</title>'),'independent static title '+role);
 ck(html.includes('name="description" content="AMo 的 '+roleCN[role]+'作品集'),'independent static meta');
 ck(html.includes('id="authorLine">AMo · '+roleCN[role]+'作品集'),'own byline');
 ck(html.includes('AMo · '+roleCN[role]+'作品集</span>'),'own footer');
 ck(!html.includes(roleCN[other])&&!/<select|data-entry="|v5\//.test(html),'no competing role or previous version');
 ck(html.includes('id="pins"')&&html.includes('id="article"'),'full experience independent of neutral directory');
 for(const suffix of ['','/','/index.html']){
   for(const lang of ['zh','en']){
    const source=domain+'/'+role+suffix+'?lang='+lang+'&campaign=resume';
    for(const value of linkAttrs(html))ck(assetExists(value,source),`${source} unresolved ${value}`);
    const R=runtime(role,source);
    eq(R.T.read(),{r:role,k:null},'locked role on direct entry');
    R.T.renderMain(R.T.read().r);
    eq(R.doc.body.dataset.role,role,'direct entry renders correct role');
    eq(R.el('#plate').dataset.case,caseOrder[role][0],'role-specific recommended project');
    ck(!R.el('#quickList').innerHTML.includes('v5/'),'role-exclusive catalog');
    eq([...R.el('#pins').innerHTML.matchAll(/data-case="(\w+)"/g)].map(m=>m[1]),caseOrder[role],'independent ordered stations');
    eq([...R.el('#notes').innerHTML.matchAll(/data-case="(\w+)"/g)].map(m=>m[1]),caseOrder[role].filter(k=>R.data.skills[role].some(s=>s[3]===k)),'independently prioritized skills');
    for(const key of caseKeys){
      const hash=R.T.route(role,key);
      eq(hash,'#'+key,'short project URL');
      const caseURL=new URL(hash,source).href;
      const C=runtime(role,caseURL);
      eq(C.T.read(),{r:role,k:key},'direct case entry and refresh');
      eq(C.loc.pathname,new URL(source).pathname,'role path preserved');
      eq(C.loc.searchParams.get('lang'),lang,'language retained');
      eq(C.loc.searchParams.get('campaign'),'resume','unrelated query retained');
      C.T.renderMain(role);
      const contents=C.T.topProof[key]()+C.T.belowProof[key]()+C.T.flip(key)+C.el('#plate').innerHTML;
      for(const value of linkAttrs(contents))ck(assetExists(value,caseURL),`${caseURL} unresolved case asset ${value}`);
      // Same-role old fragments and a copied other-role fragment both honor this page.
      for(const legacyRole of roleEntries){
        const legacy=new URL('#'+legacyRole+'/'+key,source);
        const L=runtime(role,legacy.href,{atlasDetail:true,tag:'preserved'});
        const state=L.T.read();
        eq(state,{r:role,k:key},'legacy hash cannot change recruiter role');
        L.T.normalizeLegacy(state);
        eq(L.loc.hash,'#'+key,'legacy normalized');
        eq(L.loc.pathname,new URL(source).pathname,'legacy stays on fixed role path');
        eq(L.loc.searchParams.get('lang'),lang,'legacy locale retained');
        eq(L.hist.state,{atlasDetail:true,tag:'preserved'},'history state retained');
      }
    }
   }
 }
}
// Root dispatcher: it is the only page which is allowed to choose between both roles.
const directory=read('index.html');
ck(!directory.includes('id="pins"')&&!directory.includes('app.js'),'neutral directory does not instantiate competing portfolio');
for(const role of roleEntries)ck(directory.includes('data-entry="'+role+'" href="'+role+'/"'),'static no-JS directory link '+role);
function runDirectory(url){
 const location=new URL(url);
 let replacement=null;
 location.replace=x=>replacement=x;
 const make=(dataset={})=>({dataset,textContent:'',attrs:{},setAttribute(k,v){this.attrs[k]=v}});
 const entries=roleEntries.map(r=>make({entry:r}));
 const controls=['zh','en'].map(l=>make({language:l}));
 const translated=[make({zh:'中',en:'EN'})];const label=make();const meta=make();
 const document={title:'',documentElement:{},querySelector:s=>s.includes('meta')?meta:label,querySelectorAll:s=>s==='[data-entry]'?entries:s==='[data-language]'?controls:translated};
 const history={state:{source:'fixture'},replaceState(st,_,url){this.state=st;location.href=new URL(url,location.href).href}};
 const window={ATLAS:{roles:roleCN,projects:Object.fromEntries(caseKeys.map(k=>[k,{}]))},addEventListener(){}};
 vm.runInNewContext(read('directory.js'),{location,document,history,window,URL,console});
 return {replacement,document,location,entries,controls,translated};
}
for(const role of roleEntries){
 for(const key of ['',...caseKeys,'not-a-case']){
  for(const lang of ['zh','en']){
   const root=domain+'/?lang='+lang+'&campaign=resume#'+role+(key?'/'+key:'');
   const D=runDirectory(root);
   ck(D.replacement,'old root URL dispatches without asking role');
   const u=new URL(D.replacement);
   eq(u.pathname,'/'+role+'/','legacy correct independent route');
   eq(u.hash,caseKeys.includes(key)?'#'+key:'','legacy project retained or unknown project safely ignored');
   eq(u.searchParams.get('lang'),lang,'legacy keeps chosen language');
   eq(u.searchParams.get('campaign'),'resume','legacy keeps unrelated query');
  }
 }
}
for(const lang of ['zh','en']){
 const D=runDirectory(domain+'/?lang='+lang);
 eq(D.replacement,null,'neutral root remains neutral');
 eq(D.document.documentElement.lang,lang==='en'?'en':'zh-CN','root direct language');
 for(const el of D.entries){
  const u=new URL(el.href);eq(u.pathname,'/'+el.dataset.entry+'/','root link target');eq(u.searchParams.get('lang'),lang,'root passes language to entry');
 }
 const next=lang==='en'?'zh':'en';
 D.controls.find(c=>c.dataset.language===next).onclick();
 eq(D.location.searchParams.get('lang'),next,'root language toggles query');
 for(const el of D.entries)eq(new URL(el.href).searchParams.get('lang'),next,'new language follows role link');
}
eq(new URL(runDirectory(domain+'/#skills').replacement).pathname,'/product/','old skills shortcut');
for(const role of roleEntries)eq(new URL(runDirectory('file:///home/portfolio/dist/index.html#'+role).replacement).pathname,'/home/portfolio/dist/'+role+'/index.html','offline old root compatibility');
const hash=s=>createHash('sha256').update(s).digest('hex');
const before=Object.fromEntries(['index.html',...roleEntries.map(r=>r+'/index.html')].map(f=>[f,hash(read(f))]));
eq(spawnSync('python3',['build-entrypoints.py']).status,0,'repeatable static entry generation');
for(const [f,digest] of Object.entries(before))eq(hash(read(f)),digest,'generated entry identical '+f);
console.log(count+' independent-entry checks passed: fixed roles, actual route parser, legacy root migration, direct case refresh, locale and query retention, all resolved static assets with slash/no-slash/index.html, deterministic generation. No browser/device claim.');
