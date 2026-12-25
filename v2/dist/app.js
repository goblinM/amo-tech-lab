'use strict';
(() => {
const DATA=window.ATLAS, P=DATA.projects, $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
const d=$('#case'), sheet=$('.sheet'), article=$('#article'), quick=$('#quick'), roles=DATA.roles;
// These are independent HTML entrypoints, not role tabs. An old hash can
// select only a known case; it cannot change the role supplied by this page.
const entryRole=Object.hasOwn(roles,document.body.dataset.entryRole)?document.body.dataset.entryRole:'product';
const route=(_r,key)=>key?'#'+key:'#';
const read=()=>{const [first,second]=location.hash.slice(1).split('/');const key=Object.hasOwn(roles,first)?second:first;return {r:entryRole,k:Object.hasOwn(P,key)?key:null}};
function normalizeLegacy(rr){const first=location.hash.slice(1).split('/')[0];if(Object.hasOwn(roles,first))history.replaceState(history.state,'',route(rr.r,rr.k))}

const escape=s=>s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
ticket:'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM15 7v2m0 2v2m0 2v2M6 9h5m-5 5h5"/>',
test:'<path d="M8 3h8m-7 0v6L3.8 18a1.5 1.5 0 0 0 1.3 2h13.8a1.5 1.5 0 0 0 1.3-2L15 9V3M7.5 14h9m-7 2 1.7 1.7 3-3"/>',
bowl:'<path d="M3 10h18a9 9 0 0 1-18 0Zm5 9h8M8 7c-2-2 2-3 0-5m6 5c-2-2 2-3 0-5"/>',
cube:'<path d="M3 6c4-2 7-1 9 1 3-2 6-3 9-1v13c-3-2-6-1-9 1-3-2-6-3-9-1Zm9 1v13"/>',
branch:'<rect x="2" y="3" width="12" height="9" rx="3"/><path d="m6 12-2 3v-3m7 3v2h6l3 3v-3h1V9h-4"/>',
report:'<path d="M5 3h10l4 4v14H5ZM15 3v5h4M8 12h8m-8 4h6"/>',
trace:'<path d="M10 4H4v12h6m-2-8-2 2 2 2"/><circle cx="15" cy="10" r="5"/><path d="m19 14 4 5"/>'};
const svg=(name)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45" aria-hidden="true">'+icons[name]+'</svg>';
// The plaques sit along their own front fascia; mobile centers allow room for compact text.
const pos={ticket:[59.809,50.691],atp:[85.586,65.462],cube:[41.866,36.769],wati:[75.179,34.006],ci:[88.636,49.309],report:[39.115,69.075],game:[66.089,89.373]};
const mobilePos={ticket:[47.462,49.628],atp:[81.471,63.337],cube:[20.489,35.813],wati:[67.398,33.156],ci:[85.302,47.396],report:[19.707,68.013],game:[55.827,88.417]};
// Source-art coordinates. The transparent interior receives pointer input; roofs,
// curved glazing and facades follow their illustrated silhouette, not bounding boxes.
// One native project link owns both the silhouette and its caption.
const silhouettes={
 cube:'M537 215 L602 193 L916 216 L919 326 Q779 347 538 333 Z',
 wati:'M1097 158 Q1111 144 1171 158 Q1382 206 1478 175 Q1480 181 1460 191 L1459 303 Q1314 318 1117 310 L1118 176 Q1094 169 1097 158 Z',
 ticket:'M829 372 L993 309 L1177 373 L1177 462 Q1002 477 829 464 Z',
 ci:'M1324 453 C1329 374 1383 307 1474 304 C1557 300 1613 362 1627 455 Q1482 474 1324 456 Z',
 report:'M492 478 C513 459 803 458 827 479 L829 492 L821 499 L821 629 Q668 653 495 633 L497 496 L491 494 Z',
 atp:'M1170 526 Q1171 494 1205 492 Q1380 486 1554 495 Q1582 495 1583 525 L1584 620 Q1396 641 1170 619 Z',
 game:'M860 663 L942 635 L1374 645 L1375 812 Q1164 844 947 830 L859 810 Z'
};
function buildingShape(key,x,y,mx,my){
 const origin='--ox:'+(-x)+'cqw;--oy:'+(-y)+'cqh;--omx:'+(-mx-30.72)+'cqw;--omy:'+(-my)+'cqh';
 return '<svg class="buildingTrace" style="'+origin+'" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="'+silhouettes[key]+'" vector-effect="non-scaling-stroke" /></svg>';
}
const GUIDE=window.CURATION, EX=GUIDE.exhibits;
const specimen={
 ticket:'<svg viewBox="0 0 88 58"><g transform="rotate(-6 44 29)"><path fill="#eddbc5" d="M10 9h65v39H10z"/><path fill="none" stroke="#a8907e" d="M16 18h25m-25 6h18m-18 5h22m-22 6h16"/><g transform="rotate(-9 57 32)"><rect x="45" y="25" width="23" height="14" rx="1" stroke="#955c4e" fill="none"/><path d="m49 32 3 3 7-7m2 3h4" fill="none" stroke="#955c4e" stroke-width="2"/></g></g></svg>',
 atp:'<svg viewBox="0 0 88 58" fill="none"><g stroke="#a9caba"><path d="M20 17h49M20 41h49"/><rect x="9" y="10" width="18" height="14" rx="2" fill="#263d3d"/><rect x="62" y="10" width="18" height="14" rx="2" fill="#263d3d"/></g><g stroke="#d7b59d"><path d="M27 41h34" stroke-dasharray="4 3"/><rect x="9" y="34" width="18" height="14" rx="2" fill="#40352f"/><rect x="62" y="34" width="18" height="14" rx="2" fill="#40352f"/></g></svg>',
 ci:'<svg viewBox="0 0 88 58" fill="none"><path d="M10 31h15l11-14h17l12 14h13M25 31l12 12h17l11-12" stroke="#b1dfd7" stroke-width="1.4"/><g fill="#2b4d50" stroke="#a7d6cb"><rect x="6" y="27" width="12" height="8" rx="2"/><rect x="32" y="12" width="24" height="10" rx="2"/><rect x="53" y="26" width="25" height="10" rx="2"/></g><rect x="35" y="39" width="17" height="8" rx="2" fill="#453348" stroke="#d5b7d6"/></svg>',
 report:'<span class="specMetric">2<span>天</span><i>/</i>½<span>天</span></span>',
 cube:'<img src="../assets/ck-web-lesson.webp" alt="" width="104" height="68" decoding="async">',
 wati:'<img src="../assets/wati-poster.webp" alt="" width="104" height="68" decoding="async">',
 game:'<img src="../assets/ck-game-gameplay.webp" alt="" width="104" height="68" decoding="async">'
};
let shownPlate='';
function selectPlate(key){
 if(!EX[key]||shownPlate===r+'/'+key)return; shownPlate=r+'/'+key;
 const e=EX[key],p=P[key],a=$('#plate');
 $('#plateBadge').textContent=key===GUIDE.openings[r].first?'推荐起点':'正在导览';
 a.href=route(r,key);a.dataset.case=key;a.setAttribute('aria-label','打开 '+p.title+'：'+e.proof);
 a.innerHTML='<span class="spec spec-'+key+'" aria-hidden="true">'+specimen[key]+'</span><span class="plateText"><strong>'+e.label+'</strong><span>'+e.proof+'</span></span><i class="plateOpen" aria-hidden="true">＋</i>';
 $$('#pins [data-case]').forEach(pin=>pin.dataset.lit=String(pin.dataset.case===key));
}
let r='',k=null,opener=null,savedY=0,drawerSource=false,loadNonce=0,photoOpener=null;
function renderMain(role){
 r=role;document.body.dataset.role=r;const opening=GUIDE.openings[r];$('#authorLine').textContent=opening.identity;$('#openingTitle').innerHTML=opening.title.map(t=>'<span>'+escape(t)+'</span>').join('');$('#intro').textContent=opening.body;$('#home').href=route(r);$('#footHome').href=route(r);
 const compact={ticket:'工单协同',atp:'测试自动化',cube:'韩语网站',game:'接词游戏',report:'研发报表',ci:'CI 诊断',wati:'Wati'};const order=DATA.order[r], nlink=(key)=>'<a href="'+route(r,key)+'" data-case="'+key+'">'+svg(P[key].icon)+'<span>'+P[key].title+'</span></a>';
 $('#quickList').innerHTML=order.map(nlink).join('')+'<a href="#skills" data-skills>查看技能手记</a>';
 $('#pins').innerHTML=order.map((key,i)=>{const p=P[key],[x,y]=pos[key],[mx,my]=mobilePos[key];return '<a class="pin p-'+key+'" data-case="'+key+'" style="--x:'+x+'%;--y:'+y+'%;--mx:'+mx+'%;--my:'+my+'%;--tone:'+p.tone+'" href="'+route(r,key)+'" aria-label="打开 '+p.title+'">'+buildingShape(key,x,y,mx,my)+'<span class="pinPlaque"><i class="pincrest">'+svg(p.icon)+'</i><span class="pinFull">'+EX[key].label+'</span><span class="pinSmall" aria-hidden="true">'+compact[key]+'</span></span></a>'}).join('');
 shownPlate='';selectPlate(GUIDE.openings[r].first);
 $('#pins').onfocusin=e=>{const pin=e.target.closest('[data-case]');if(pin)selectPlate(pin.dataset.case)};
 $('#pins').onpointerover=e=>{const pin=e.target.closest('[data-case]');if(pin&&e.pointerType!=='touch')selectPlate(pin.dataset.case)};
 $('#skillIntro').textContent=r==='product'?'不列熟练度。每项能力，都指向一个我实际做过的产品取舍。':'从数据进入系统，到输出可以复核的结果。点开案例看实现，而不是看一排技术名词。';
 $('#notes').innerHTML=DATA.skills[r].slice().sort((a,b)=>order.indexOf(a[3])-order.indexOf(b[3])).map((s,i)=>'<a class="note" data-case="'+s[3]+'" href="'+route(r,s[3])+'"><div class="skillicon">'+svg(P[s[3]].icon)+'</div><div><span class="skillcode">'+s[2]+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div><span class="noteproof">'+P[s[3]].nick+'<i aria-hidden="true">↗</i></span></a>').join('');
}
function flip(key){
 const p=P[key];return '<section class="flip" aria-label="可翻转的项目摘要"><div class="flipinner"><div class="side front"><span class="kicker">项目速览</span><dl class="briefRows">'+EX[key][r].map(([label,value])=>'<div><dt>'+escape(label)+'</dt><dd>'+escape(value)+'</dd></div>').join('')+'</dl></div><div class="side back" aria-hidden="true"><span class="kicker">设计判断</span><div>'+p.reverse.slice(0,2).map(row=>'<p><b>'+row[0]+'</b>'+row[1]+'</p>').join('')+'</div></div></div><button class="flipToggle" aria-pressed="false" type="button"><span aria-hidden="true">⤾</span><b>翻面看我的判断</b></button></section>'
}
const mediaFrames={game:[['map','百关地图','选一条雨夜街区，进入对应的课程小节。'],['gameplay','五卡词雨','看到中文提示后，拖动举碗火柴人接住正确的韩文。'],['inside','印章收藏','每章三枚站点章与一枚章末纪念章。'],['replay','分镜回看','已收集印章可以回看相应的分镜。'],['mine','游客与存档','不强制注册；本地记录与账号同步状态分开。']],cube:[['home','选场景','从第一章的咖啡店与饮品开始。'],['course','看本组','20 个词分为四组，每组 5 个，附逐词试听入口。'],['lesson','练拼写','用键位提示，自己输入第一个韩语词 커피。']]};
const imgPath=(t,id)=>'../assets/'+(t==='game'?'ck-game-':'ck-web-')+id+'.webp';
function filmstrip(type){
 const a=mediaFrames[type];return '<div class="filmstrip '+type+'">'+a.map(([id,note,desc],i)=>'<button class="frame" data-zoom="'+imgPath(type,id)+'" data-caption="'+note+'：'+desc+'" aria-label="放大：'+note+'"><span class="paper"><img loading="lazy" decoding="async" src="'+imgPath(type,id)+'" alt="'+desc+'"></span><span class="frameTitle">'+note+'<i aria-hidden="true">⌕</i></span><span class="frameCap">'+desc+'</span></button>').join('')+'</div>'
}
const gwords=[['咖啡','커피'],['水','물'],['牛奶','우유'],['果汁','주스'],['茶','차']];
const waves=[[2,4,0,3,1],[1,3,2,0,4],[4,0,1,2,3]]; // 001 A 实际词库，三波缩短试演
let g={wave:0,lane:2,done:false,busy:false,drag:false,id:null},branch=0,video=null;
const gameDemo=()=>'<div class="gameDemo"><div class="stage" id="stage"><div class="stagehud"><span>SEOUL AFTER DARK</span><span id="gCounter">1 / 3</span></div><div class="prompt">接住 <strong id="target"></strong></div><div class="lanes" id="lanes"></div><div class="runway" id="runway"><div class="runner" id="runner"><img src="../assets/mascot.webp" alt="举碗的火柴人"></div></div><div class="ground" aria-hidden="true"></div></div><div class="gameFoot"><div><span class="kicker">MICROPLAY / 三波示范</span><p id="gLive" aria-live="polite">点一张韩文卡试试，也可拖动角色到对应位置后松开。</p></div><button id="advance" type="button" hidden>下一波</button></div></div>';
function layoutGame(){
 const target=gwords[g.wave];$('#target').textContent=target[0];$('#gCounter').textContent=(g.wave+1)+' / 3';$('#lanes').innerHTML=waves[g.wave].map((w,i)=>'<button type="button" class="drop d'+i+'" data-lane="'+i+'" aria-label="接 '+gwords[w][1]+'"><b lang="ko">'+gwords[w][1]+'</b></button>').join('');$('#advance').hidden=true;g.lane=2;moveLane(2);g.done=false;g.busy=false;$('#gLive').textContent='点韩文卡，或拖动举碗人到词卡下方，松开接词。';$('#stage').classList.remove('win','miss')
}
function moveLane(i){g.lane=Math.max(0,Math.min(4,i));$('#runner')?.style.setProperty('--lane',g.lane);$$('.drop').forEach((b,i)=>b.dataset.aim=String(g.lane===i))}
function catchLane(i){
 if(g.done||g.busy||k!=='game')return;moveLane(i);const won=waves[g.wave][i]===g.wave,st=$('#stage');st.classList.remove('win','miss');const b=$('[data-lane="'+i+'"]');b.dataset.result=won?'right':'wrong';st.classList.add(won?'win':'miss');
 if(won){g.done=true;$('#gLive').textContent='接住了！'+gwords[g.wave][1]+' 是“'+gwords[g.wave][0]+'”。'+(g.wave===2?' 三波示范完成，不记入微信账号。':'');const a=$('#advance');a.hidden=false;a.textContent=g.wave===2?'再玩一轮':'下一波';$$('.drop').forEach(x=>x.disabled=true)}
 else{$('#gLive').textContent=gwords[waves[g.wave][i]][1]+' 是“'+gwords[waves[g.wave][i]][0]+'”。再选一张，目标是“'+gwords[g.wave][0]+'”。'}
}
function startGame(){
 g={wave:0,lane:2,done:false,busy:false,drag:false,id:null};layoutGame();const track=$('#runway');
 $('#lanes').onclick=e=>{const b=e.target.closest('[data-lane]');if(b)catchLane(+b.dataset.lane)};
 $('#advance').onclick=()=>{g.wave=(g.wave+1)%waves.length;layoutGame();$('.drop').focus({preventScroll:true})};
 const fromX=x=>{const box=track.getBoundingClientRect();return Math.max(0,Math.min(4,Math.floor((x-box.left)*5/box.width)))};
 track.onpointerdown=e=>{if(g.done||!e.isPrimary||e.button!==0)return;g.drag=true;g.id=e.pointerId;track.setPointerCapture(e.pointerId);moveLane(fromX(e.clientX))};
 track.onpointermove=e=>{if(g.drag&&e.pointerId===g.id)moveLane(fromX(e.clientX))};
 track.onpointerup=e=>{if(!g.drag||e.pointerId!==g.id)return;g.drag=false;catchLane(fromX(e.clientX))};
 track.onpointercancel=()=>{g.drag=false};
 $('#lanes').onkeydown=e=>{if(g.done)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const i=+e.target.closest('[data-lane]').dataset.lane;moveLane((i+(e.key==='ArrowRight'?1:4))%5);$('[data-lane="'+g.lane+'"]').focus()}}
}
function reportProof(){return '<div class="reportProof"><img src="../assets/report.webp" alt="三类资料经统一口径汇成周期报表的概念示意"><div class="reportBand"><div><small>一份周报</small><strong><span>2 天</span> → 半天</strong></div><div><small>一份月报</small><strong><span>3 天</span> → 1 天</strong></div></div><p class="proofLabel">流程示意，不含企业内部截图</p></div>'}
function siteProof(){return '<div class="webproof"><div class="windowbar"><i></i><i></i><i></i><span>cubekorean.top / zh</span></div><button class="webimage" data-zoom="../assets/ck-web-lesson.webp" data-caption="网站游客态 · 咖啡店与饮品，拼写首题 커피" aria-label="放大网页实际拼写首题"><img src="../assets/ck-web-lesson.webp" alt="字体及韩语键盘辅助下的拼写首题 커피"></button><div class="proofLabel">中文站真实界面 · 点击放大</div></div>'}
function watiFilm(){return '<div class="cinema"><div class="windowbar"><span>DIRECTOR’S MONITOR</span><small>原型录像 · 静音</small></div><video id="film" controls playsinline preload="none" poster="../assets/wati-poster.webp" src="../assets/wati-demo.mp4" aria-label="Wati 工作流沙盒实录，约 20 秒"></video><div class="marks" aria-label="录像书签">'+[[0,'需求'],[4.2,'分支'],[11.8,'转人工']].map(([t,n])=>'<button data-time="'+t+'"><small>00:'+String(Math.floor(t)).padStart(2,'0')+'</small> '+n+'</button>').join('')+'</div><p class="proofLabel" id="vidState" aria-live="polite">剪自原型实录，不调用真实 WhatsApp。</p></div>'}
const questions=[['接入','HTTP 接收请求后，任务交给后台处理。'],['证据','在租户范围内检索，同时检查代码平台的只读上下文。'],['入库','知识文件分支解析、切片入库，更新版本化索引。']];
function ciTop(){return '<div class="ciTeaser"><div class="kicker">LIVE SCHEMATIC <span>/</span> 原型</div><div class="ciFlow"><b>CI 请求</b><i></i><b>异步诊断</b><i></i><b>结果</b></div><div class="sources"><span>租户内检索</span><span>只读上下文</span></div><p>诊断结果带什么依据？</p><button type="button" id="toGraph">查看交互架构图</button></div>'}
function gameBelow(){return '<section class="proofSection"><div class="sectionHead"><div><span class="kicker">FROM THE BUILD / 完整项目</span><h3>一波词雨之外，<br>还有一整趟首尔夜行。</h3></div><p>下图是 v1.0.13 游戏代码在模拟运行时绘制的画面，不是微信真机截图。点任意一帧可放大。</p></div>'+filmstrip('game')+'<div class="gameStats">'+[['10','主题街区'],['100','关，共 400 组'],['2,000','课程词位，非去重词数'],['40','枚护照章']].map(([n,t])=>'<div><strong>'+n+'</strong><span>'+t+'</span></div>').join('')+'</div><div class="passportRule"><span class="sealmark">'+svg('bowl')+'</span><div><b>为什么通关一次，不一定就盖章？</b><p>每个分镜站点有 A–D 四组，每组五波；四组全通才获得这站的印章。每章 3 枚站点章，加第 10 关的章末纪念章。未集齐也可以回到未完成的组继续。</p></div></div></section>'}
function cubeBelow(){return '<section class="proofSection"><div class="sectionHead"><div><span class="kicker">LIVE PRODUCT / 网站实拍</span><h3>把一次练习拆开看。</h3></div><a class="ext" href="https://cubekorean.top/zh" target="_blank" rel="noopener noreferrer">访问真实学习站 ↗</a></div>'+filmstrip('cube')+'</section>'}
const reportSteps=[['资料进来','ONES 的工作项、GitLab 的开发活动、SonarQube 的质量记录，来源不同，不能直接相加。'],['同一种算法','先对齐人员、项目、迭代的映射与统计口径，再由 Celery 汇总过程数据。'],['周期再用','按产品线和迭代生成研发与工单运营统计，周报和月报沿用可复核的结果。']];
function reportBelow(){return '<section class="proofSection"><div class="sectionHead"><div><span class="kicker">HOW IT WORKS / 统计链路</span><h3>省下来的不是核验，<br>是每次重新抄表。</h3></div></div><div class="method">'+reportSteps.map(([h,t])=>'<div><p>'+h+'</p><span>'+t+'</span></div>').join('')+'</div></section>'}
const branchSteps=[['卖家指南缺一个链接。','买家：产品页与销售转接保持不变。','只追问缺项'],['只询问卖家指南的地址，不改买家分支。','卖家：等待补充示例地址。','补充示例指南'],['沙盒已记录示例地址，仍不发送消息。','买家分支保持原样；卖家分支已具备输入。','回放两条分支'],['买家拿到产品页，卖家拿到补齐的示例指南。','本地示例回放完成，两个路径彼此不覆盖。','重新试一次']];
function watiBelow(){return '<section class="proofSection"><div class="sectionHead"><div><span class="kicker">LOCAL REPLAY / 与录像分开</span><h3>如果卖家忘了给链接？</h3></div><a class="ext" href="https://github.com/goblinM/wati-automation/tree/main" target="_blank" rel="noopener noreferrer">查看原型源码 ↗</a></div><div class="branchBox"><div aria-live="polite" id="bwords"></div><button id="bmove"></button></div></section>'}
function ciBelow(){return '<section class="proofSection" id="architecture"><div class="sectionHead"><div><span class="kicker">INSPECT THE SYSTEM / 架构实证</span><h3>选一个问题，检查这条路径。</h3></div></div><div id="ciHost"></div></section>'}
const topProof={ticket:()=>window.Enterprise.top('ticket'),atp:()=>window.Enterprise.top('atp'),game:gameDemo,report:reportProof,cube:siteProof,wati:watiFilm,ci:ciTop}, belowProof={ticket:()=>window.Enterprise.below('ticket'),atp:()=>window.Enterprise.below('atp'),game:gameBelow,report:reportBelow,cube:cubeBelow,wati:watiBelow,ci:ciBelow};
function renderCase(key){
 const p=P[key],token=++loadNonce;k=key;sheet.style.setProperty('--tone',p.tone);$('#sheetRole').textContent=roles[r];article.innerHTML='<div class="caseLead"><div class="leadwords"><div class="caseCredit"><span>'+escape(p.type)+'</span></div><h1 id="caseTitle">'+p.title+'</h1><h2>'+p.hero[r].split(/(?<=，)/).map(part=>'<span>'+escape(part)+'</span>').join('')+'</h2></div><div class="leadproof proof-'+key+'"><div class="exhibitCaption"><i aria-hidden="true">'+svg(p.icon)+'</i><span>'+EX[key].media+'</span><small lang="en">'+escape(p.en.toUpperCase())+'</small></div>'+topProof[key]()+'</div>'+flip(key)+'</div>' +belowProof[key]()+'<aside class="bound"><b>验证边界</b><p>'+p.reverse[2][1]+'</p></aside><div class="caseEnd"><span>AmoLabs / Field Notes</span><button data-return>返回原位置</button></div>';
 const f=$('.flip'), ft=$('.flipToggle');ft.onclick=()=>{const back=f.classList.toggle('flipped');ft.setAttribute('aria-pressed',String(back));$('b',ft).textContent=back?'翻回项目摘要':'翻面看我的判断';$('.front',f).setAttribute('aria-hidden',String(back));$('.back',f).setAttribute('aria-hidden',String(!back))};
 f.addEventListener('click',e=>{if(!e.target.closest('button')&&!String(window.getSelection?.()||'').trim())ft.click()});
 if(key==='ticket'||key==='atp')window.Enterprise.mount(key,article);
 if(key==='game')startGame();
 if(key==='ci'){window.CI.mount($('#ciHost'));$('#toGraph').onclick=()=>$('#architecture').scrollIntoView({block:'start',behavior:'instant'})}
 if(key==='wati'){video=$('#film');let latest=0;$$('[data-time]').forEach(btn=>btn.onclick=()=>{const t=+btn.dataset.time,seq=++latest,v=video;const seek=()=>{if(seq!==latest||token!==loadNonce)return;v.currentTime=t;$('#vidState').textContent='播放位置：'+'00:'+String(Math.floor(t)).padStart(2,'0')+' '+({0:'需求',4.2:'分支',11.8:'转人工'})[t]+' · 静音沙盒实录。'};if(v.readyState)seek();else v.addEventListener('loadedmetadata',seek,{once:true});v.play().catch(()=>{if(token===loadNonce)$('#vidState').textContent='请点播放器的播放键继续。'})});branch=0;const draw=()=>{const [a,b,c]=branchSteps[branch];$('#bwords').innerHTML='<b>'+a+'</b><p>'+b+'</p>';$('#bmove').textContent=c};$('#bmove').onclick=()=>{branch=(branch+1)%4;draw()};draw()}
 $$('[data-return]').forEach(b=>b.onclick=closeCase);$$('[data-zoom]').forEach(b=>b.onclick=()=>zoom(b));
}
function zoom(b){const z=$('#photo');photoOpener=b;$('#zimg').src=b.dataset.zoom;$('#zimg').alt=b.dataset.caption;$('#zcaption').textContent=b.dataset.caption;z.showModal();$('#zclose').focus({preventScroll:true})}
function addPhoto(){const z=document.createElement('dialog');z.id='photo';z.setAttribute('aria-labelledby','zcaption');z.innerHTML='<figure><button id="zclose" aria-label="关闭大图">×</button><img id="zimg" alt=""><figcaption id="zcaption"></figcaption></figure>';document.body.append(z);$('#zclose').onclick=()=>z.close();z.onclose=()=>photoOpener?.focus({preventScroll:true});z.onclick=e=>{if(e.target===z)z.close()}}
function clean(){loadNonce++;if(video){video.pause();video=null}}
function openFor(key,source=null){if(!d.open){opener=source||opener||null;savedY=window.scrollY;const b=source?.getBoundingClientRect();d.style.setProperty('--fromX',b?Math.round(Math.max(0,Math.min(1,(b.left+b.width/2)/window.innerWidth))*100)+'%':'50%');d.style.setProperty('--fromY',b?Math.round(Math.max(0,Math.min(1,(b.top+b.height/2)/window.innerHeight))*100)+'%':'55%')}clean();renderCase(key);if(!d.open){document.body.classList.add('modalOpen');d.showModal()}d.scrollTop=0;sheet.scrollTop=0;$('#close').focus({preventScroll:true});}
function hide(){if(!d.open)return;clean();if($('#photo').open)$('#photo').close();d.close();document.body.classList.remove('modalOpen');article.innerHTML='';k=null;window.scrollTo({top:savedY,behavior:'instant'});(opener&&opener.isConnected?opener:$('#pins a')).focus({preventScroll:true});opener=null}
let closeQueued=false;
function closeCase(){if(!d.open||closeQueued)return;if(history.state?.atlasDetail&&drawerSource){closeQueued=true;history.back()}else{history.replaceState({atlasHome:true},'',route(r));hide();drawerSource=false}}
function updateRoute(initial=false){closeQueued=false;const rr=read();normalizeLegacy(rr);quick.open=false;if(rr.r!==r)renderMain(rr.r);if(rr.k){drawerSource=!!history.state?.atlasDetail;if(!d.open||k!==rr.k)openFor(rr.k)}else{hide();drawerSource=false;if(location.hash==='#skills')$('#skills').scrollIntoView({behavior:'instant'})}}
function showSkills(){quick.open=false;$('#skills').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});$('#skills').focus({preventScroll:true})}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 if(a.dataset.case){e.preventDefault();const key=a.dataset.case;if(!Object.hasOwn(P,key))return;const fromQuick=a.closest('#quick');const target=fromQuick?$('#quick summary'):a;quick.open=false;history.pushState({atlasDetail:true},'',route(r,key));drawerSource=true;openFor(key,target)}
 else if(a.hasAttribute('data-skills')||a.classList.contains('skip')){e.preventDefault();showSkills()}
 else if(a.id==='home'||a.id==='footHome'){e.preventDefault();quick.open=false;window.scrollTo({top:0,behavior:'instant'});$('#pins a').focus({preventScroll:true})}
});
document.addEventListener('click',e=>{if(quick.open&&!quick.contains(e.target))quick.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&quick.open){quick.open=false;$('#quick summary').focus()}});
d.addEventListener('cancel',e=>{e.preventDefault();closeCase()});$('#close').onclick=closeCase;d.onclick=e=>{if(e.target===d)closeCase()};
$('#toTop').onclick=()=>{window.scrollTo({top:0,behavior:'instant'});$('#pins a').focus({preventScroll:true})};
window.addEventListener('popstate',()=>updateRoute());window.addEventListener('hashchange',()=>updateRoute());addPhoto();updateRoute(true);
})();
