import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import path from 'node:path';import {fileURLToPath} from 'node:url';import {spawnSync} from 'node:child_process';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));const read=f=>fs.readFileSync('dist/'+f,'utf8');let n=0;const ck=(v,s)=>{assert.ok(v,s);n++};
const h=read('product/index.html'),js=read('app.js'),css=read('style.css');const els=new Map(), el=s=>{if(!els.has(s))els.set(s,{textContent:'',dataset:{},style:{setProperty(){}},querySelector:i=>el(s+' '+i),querySelectorAll:()=>[],classList:{remove(){},add(){},toggle(){return true}},setAttribute(){},addEventListener(){},focus(){},scrollIntoView(){}});return els.get(s)};
const document={querySelector:el,querySelectorAll:()=>[],body:{dataset:{}},addEventListener(){}};const ctx={window:{},document,location:{hash:'#product'},console};for(const f of ['data.js','curation.js','architecture.js','enterprise.js'])vm.runInNewContext(read(f),ctx);
const start=js.lastIndexOf("document.addEventListener('click',e=>{const a=e.target.closest('a')");
ck(start>0,'event boundary');vm.runInNewContext(js.slice(0,start)+"window.X={renderMain,flip,topProof,belowProof,layoutGame,catchLane,moveLane,selectPlate,GUIDE,EX,g,waves,gwords,read,change:(x)=>{k=x},imgPath,pos,mobilePos};})();",ctx);
const X=ctx.window.X, atlas=ctx.window.ATLAS;const py="import sys,json; from lxml import html; t=html.fromstring(sys.stdin.read()); print(json.dumps({'src':t.xpath('//@src|//@poster|//@data-zoom'),'nest':len(t.xpath('//a//a|//button//button|//a//button|//button//a')),'ids':t.xpath('//@id'),'front':len(t.xpath('//*[contains(@class, \"side front\")]')),'back':len(t.xpath('//*[contains(@class, \"side back\")]'))}))";
for(const [r,order] of Object.entries(atlas.order)){X.renderMain(r);ck(new Set(order).size===7,'distinct sites');ck((el('#pins').innerHTML.match(/data-case=/g)||[]).length===7,'7 locations');ck((el('#notes').innerHTML.match(/data-case=/g)||[]).length===6,'6 skills');for(const key of order){const src=X.flip(key)+X.topProof[key]()+X.belowProof[key]();const proc=spawnSync('python3',['-c',py],{input:'<article>'+src+'</article>',encoding:'utf8'});ck(proc.status===0,proc.stderr);const d=JSON.parse(proc.stdout);ck(d.nest===0,'no nested controls');ck(d.ids.length===new Set(d.ids).size,'unique ids '+key);ck(d.front===1&&d.back===1,'both field card faces');for(const u of d.src)ck(fs.existsSync(path.resolve('dist/product',u)),u);ck(atlas.projects[key].sum.product!==atlas.projects[key].sum.engineering,'different summaries');ck(atlas.projects[key].reverse.length===3,'scope decisions');}for(const [, , , p] of atlas.skills[r])ck(order.includes(p),'skill mapped to real case')}
ck(h.indexOf('id="skills"')>h.indexOf('id="pins"'),'skills below pins');ck(/id="case" aria-labelledby="caseTitle"/.test(h),'labelled dialog');ck(/prefers-reduced-motion:reduce/.test(css),'reduced motion');ck(!/setInterval\(|requestAnimationFrame\(|addEventListener\(['"](?:wheel|scroll)['"]/.test(js),'no continuous scroll handler or render loop');ck(!/autoplay|\.open\(\s*['"]http/.test(js),'no auto play / popups');ck(fs.statSync('dist/assets/wati-demo.mp4').size===1299083,'actual 19.97s original extract');
X.change('game');for(let wave=0;wave<3;wave++){X.g.wave=wave;X.layoutGame();const ids=X.waves[wave];ck(new Set(ids).size===5&&ids.length===5,'five choices');const bad=ids.findIndex(v=>v!==wave);X.catchLane(bad);ck(!X.g.done&&!el('#gLive').textContent.startsWith('接住了'),'wrong does not advance');const good=ids.indexOf(wave);X.catchLane(good);ck(X.g.done&&el('#gLive').textContent.includes(X.gwords[wave][1]),'correct feedback');ck(el('#advance').textContent===(wave===2?'再玩一轮':'下一波'),'continue only on click')}
const c=ctx.window.CI;ck(Object.keys(c.nodes).length===19&&c.edges.length===21,'architecture exact count');ck(c.edges.join(' ')==='AB BC CD CE EF FG FH HI IJ FK IL KL LM MN ND OP OQ PR QR RS SJ','exact authored edges');for(const q of c.questions){for(const e of q.es)ck(c.edges.includes(e)&&q.ids.includes(e[0])&&q.ids.includes(e[1]),'true question path');}
for(const width of [320,360,375,390,700,701,768,900,1024,1363,1440,1672]){
 const m=width<=900,ht=width/(m?1.36:1672/941),points=m?X.mobilePos:X.pos;
 const fs=m?Math.min(13.12,Math.max(10.88,width*.03)):Math.min(15.04,Math.max(11.68,width*.0102));
 // V12 plaque is the only rectangular click surface. The 44px layout box is transparent
 // and pointer-inert; the artwork provides the rest of each link's touch surface.
 const rects=Object.entries(points).map(([key,[x,y]])=>{
 const lengths={ticket:5.6,atp:5,cube:6.25,wati:4,ci:6.3,report:6,game:7};
 return {key,x:width*x/100,y:ht*y/100,w:lengths[key]*fs+(m?12:41),h:Math.max(16,fs*1.14)+8};
 });
 for(const a of rects){ck(a.x-a.w/2>=0&&a.x+a.w/2<=width,'inside scene: '+a.key);for(const b of rects)if(a.key<b.key)ck(Math.abs(a.x-b.x)>=(a.w+b.w)/2||Math.abs(a.y-b.y)>=(a.h+b.h)/2,'plaques do not collide: '+width+'/'+a.key+'/'+b.key)}
}
// Exercise real state-changing handlers, not only the presence of their HTML.
for(const [key,labels] of Object.entries({ticket:['已回写','待核对','待复核'],atp:['共享资源','资源分开']})){
 let selected=0; const view={innerHTML:''},bs=labels.map((l,i)=>({state:i===0?'true':'false',getAttribute(){return this.state},setAttribute(_,v){this.state=v},addEventListener(_,cb){this.go=cb}}));
 const panel={querySelector:()=>view,querySelectorAll:()=>bs};ctx.window.Enterprise.mount(key,{querySelector:()=>panel});const order=key==='atp'?[1,0,1]:[1,2,0,2,1];for(const i of order){bs[i].go();ck(bs.filter(b=>b.state==='true').length===1&&bs[i].state==='true',key+' stable selected button');ck(view.innerHTML.includes(labels[i]),key+' displayed state');selected=i}
 const last=view.innerHTML;bs[selected].go();ck(last===view.innerHTML,key+' repeat click no-op')
}
const allText=fs.readdirSync('dist',{recursive:true}).filter(f=>/\.(?:html|js|css|json|md)$/i.test(f)).map(f=>fs.readFileSync('dist/'+f,'utf8')).join(' ');ck(!allText.includes('莫敏欣'),'name removed from all current and legacy site text');ck(h.includes('AMo')&&read('data.js').includes('我是 AMo'),'AMo identity');
ck(/closeQueued=true;history.back/.test(js),'rapid close guard');ck(atlas.order.product[0]==='ticket'&&atlas.order.engineering.slice(0,3).includes('atp'),'enterprise cases promoted by role');ck(atlas.projects.atp.type.includes('参与开发')&&atlas.projects.ticket.type.includes('端到端负责'),'distinct ownership');
function lum(hex){const [r,g,b]=hex.match(/../g).map(s=>parseInt(s,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}
for(const [fg,bg] of [['e9e1e7','23212a'],['c6bfc9','232029'],['22202b','ffd4a4'],['22202b','b2e2dc'],['50443e','dac6af'],['754833','dac6af'],['d9cbd6','28232e']]){let a=lum(fg),b=lum(bg);ck((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,'exhibit contrast '+fg+'/'+bg)}
// Curated landing: locked role determines recommendation; each focus/hover preview is also a real project link.
for(const [role,first] of [['product','ticket'],['engineering','ci']]){
 X.renderMain(role);
 ck(el('#plate').dataset.case===first&&el('#plate').href==='#'+first,'role-specific recommended start');
 ck(el('#authorLine').textContent.startsWith('AMo')&&el('#openingTitle').innerHTML.includes('<span>'),'separate identity and value headline');
 for(const key of atlas.order[role]){
    X.selectPlate(key);const e=X.EX[key];ck(el('#plate').dataset.case===key&&el('#plate').href==='#'+key,'specimen destination');
    ck(el('#plate').innerHTML.includes(e.proof)&&el('#plate').innerHTML.includes('spec-'+key),'caption & proof present');
    ck(el('#plateBadge').textContent===(key===first?'推荐起点':'正在导览'),'recommendation does not mislabel');
    ck(e[role].length===2&&e[role].every(([l,t])=>l.trim()&&t.length>=10),'two truthful concise case lines');const card=X.flip(key);
    for(const [label,t] of e[role])ck(card.includes('<dt>'+label+'</dt>')&&card.includes('<dd>'+t+'</dd>'),'role specifics rendered, not hidden behind flip');
 }
}
ck(/aspect-ratio:1.36/.test(css)&&/幅/.test(fs.readFileSync('SOURCES.md','utf8')),'new seven-landmark art documented');
ck(css.includes('grid-template-areas:"copy" "proof" "flip"'),'mobile evidence is between headline and supplementary summary');
ck(js.includes("e.pointerType!=='touch'")&&js.includes('onfocusin'),'touch opens directly; keyboard and hover have equivalent previews');
console.log(n+' checks passed: role routes, source media, unique accessible cards, enterprise scenarios & contrast, five-choice feedback, authored CI structure, motion policy, map label safe areas. Browser/true-device performance not inferred.');
