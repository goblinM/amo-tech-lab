"use strict";
(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const title={report:"研发报表工坊",cube:"CubeKorean 练习室",ci:"CI 诊断室",wati:"Wati 放映室"};
const roleNames={product:"AI 产品经理",engineering:"AI 应用工程师"};
const order={product:["report","cube","wati","ci"],engineering:["ci","report","wati","cube"]};
const caseInfo={
 report:{en:"Data Works",desc:"三条产品线的研发迭代与工单运营统计。",label:"企业项目",skill:"数据口径 · 跨部门交付",eskill:"Django / DRF · Celery · MySQL"},
 cube:{en:"The Language Room",desc:"从会读不会拼，到一组能做完的练习。",label:"个人产品",skill:"学习路径 · 游戏反馈",eskill:"FastAPI · 课程与进度模型"},
 ci:{en:"Evidence Chamber",desc:"从一条失败日志开始，逐站找到判断依据。",label:"个人原型",skill:"可信输出 · 失败边界",eskill:"FastAPI · RAG · Pydantic"},
 wati:{en:"Branch Cinema",desc:"一次业务描述，怎样变成可以回放的两条路径？",label:"面试作品",skill:"需求澄清 · 沙盒验收",eskill:"工作流编排 · 确定性回放"}
};
const reportBeats=[
 {tag:"GATHER / 收拢",p:"三条产品线，<br>每周都要重新核数？",e:"三个来源，<br>先别急着加总。",text:"工单状态、代码活动、质量记录散在不同系统里。把它们抄进一张表，仍不代表它们在说同一件事。",label:"收拢数据"},
 {tag:"NORMALIZE / 对齐",p:"同一个迭代，<br>先让大家算得一样。",e:"先对齐身份，<br>再聚合记录。",text:"以人员、项目和迭代为线索，统一字段和统计口径。Django / DRF 处理业务数据，Celery 异步汇总，结果落入 MySQL。",label:"对齐口径"},
 {tag:"DELIVER / 出报",p:"周报剩下半天，<br>月报剩下一天。",e:"让相同的口径，<br>能在下个周期复用。",text:"覆盖三条产品线的研发迭代与工单运营。我从需求到交付持续负责。下方是我确认的每份报表制作耗时，不是团队整体效率。",label:"交付结果"}
];
const frames=[
 {id:"home",name:"选场景",t:"从一杯咖啡开始。",text:"我能听懂日常韩语，却常常拼不准。与其给自己一整份生词表，不如先选一个真的会用到的情境。",caption:"中文网站实拍 · 日常饮食 / 咖啡店与饮品"},
 {id:"course",name:"分成五词",t:"把二十个词，拆成四组。",text:"同一个小节只做五词一组。先确认今天练什么、可以逐词试听，再进入书写。",caption:"中文网站实拍 · 第一组五词与试听入口"},
 {id:"lesson",name:"实际拼写",t:"认得 커피，还得拼出来。",text:"词形、释义与韩语两套式键位提示并列。这是有提示的拼写练习，不把它说成盲听测试。",caption:"中文网站实拍 · 第一题 커피 与键位提示"}
];
const marks=[[0,"提出需求","描述买家和卖家的分流需求。"],[4.2,"检查分支","对照业务输入，查看生成的买卖家路径。"],[11.8,"转给销售","用 Buyer 在沙盒回放，检查产品链接与转人工衔接。"]];
const opt={role:"",paused:false,beat:0,cubeFrame:0};
const motionQuery=matchMedia("(prefers-reduced-motion: reduce)");
const calm=()=>opt.paused||motionQuery.matches;
const href=k=>"#"+opt.role+(k?"/"+k:"");
const nextOf=k=>order[opt.role][(order[opt.role].indexOf(k)+1)%4];
const nextLink=k=>{const last=order[opt.role].indexOf(k)===3;return '<div class="exitline"><a class="return" data-lobby href="'+href()+'">返回展厅</a><a class="exit-link" href="'+href(last?null:nextOf(k))+'"><span class="tiny">'+(last?'FOYER':'NEXT EXHIBIT')+'</span><strong>'+(last?'结束参观':title[nextOf(k)])+'</strong></a></div>'};
const roomKicker=k=>'<p class="eyebrow">'+caseInfo[k].en.toUpperCase()+' <span>/</span> '+caseInfo[k].label+'</p>';
const facet=k=>opt.role==="product"?caseInfo[k].skill:caseInfo[k].eskill;
const roomNav=(k)=>'<span class="access-label">'+facet(k)+'</span>';
const roomTitle=(k,html,desc)=>'<div class="intro-copy">'+roomKicker(k)+'<h2 id="title-'+k+'">'+html+'</h2><p class="desc">'+desc+'</p>'+roomNav(k)+'<button class="room-action" data-enter="'+k+'">'+({cube:"查看学习实拍",ci:"沿问题追踪",wati:"播放沙盒实录"}[k]||"阅读案例")+'</button></div>' ;
function reportRoom(){return '<section class="exhibit report-room" id="room-report" aria-labelledby="title-report" tabindex="-1"><div id="reportTrack" class="report-track"><div class="report-sticky"><div class="report-art" aria-hidden="true"><div class="report-canvas"><img class="report-image" src="assets/report.webp" loading="lazy" decoding="async" width="1672" height="941" alt=""><div class="data-plate" aria-hidden="true"><b class="dp-one">ONES</b><b class="dp-git">GitLab</b><b class="dp-sonar">SonarQube</b><b class="dp-core">Align<br>&amp; Aggregate</b><i class="dp-a">研发迭代</i><i class="dp-b">工单运营</i><i class="dp-c">周期汇总</i><svg class="flow-light" viewBox="0 0 1672 941" preserveAspectRatio="none"><g class="incoming"><path pathLength="1" d="M460 393 C551 404 536 465 681 505"/><path pathLength="1" d="M471 493 C554 477 587 500 681 505"/><path pathLength="1" d="M470 592 C563 591 583 524 681 505"/></g><g class="outgoing"><path pathLength="1" d="M969 502 C1106 493 1077 341 1199 292"/><path pathLength="1" d="M969 503 C1087 490 1116 422 1233 447"/><path pathLength="1" d="M969 503 C1078 504 1135 608 1252 609"/></g></svg></div></div></div><div class="report-shading"></div><div class="report-copy">'+roomKicker("report")+'<span id="reportTag" class="report-tag"></span><h2 id="title-report">三条产品线，<br>每周都要重新核数？</h2><p id="reportText"></p></div><div class="machine-captions" aria-hidden="true"><span class="machine-lbl source">ONES · GitLab · SonarQube</span><span class="machine-lbl norm">口径对齐与异步聚合</span><span class="machine-lbl output">周报 / 月报</span></div><div class="report-bottom"><div class="results"><p class="tiny">CONFIRMED OUTCOMES <span>每份制作耗时</span></p><div><span>周报</span><s>2 天</s><i>→</i><strong>0.5 天</strong></div><div><span>月报</span><s>3 天</s><i>→</i><strong>1 天</strong></div></div><div class="story-seek"><span class="tiny">沿数据流向下滚动</span><nav aria-label="跳到报表叙事阶段">'+reportBeats.map((b,i)=>'<button data-rbeat="'+i+'"><i></i>'+b.label+'</button>').join("")+'</nav></div></div><small class="plate-note">机制示意，非内部报表画面</small></div></div>'+nextLink("report")+'</section>'}
function cubeRoom(){return '<section class="exhibit cube-room" id="room-cube" aria-labelledby="title-cube" tabindex="-1"><div class="cube-opening"><div class="optional-room-bg"></div>'+roomTitle("cube",opt.role==="product"?"听得懂的词，<br>为什么拼不出？":"从课程到存档，<br>分清两种练习。","CubeKorean 是我为自己的韩语拼写难题做的学习网站。走过三幕实拍，看看「能听懂」和「能写出」之间差了什么。")+'<div class="cube-mark" aria-hidden="true"><b lang="ko">커피</b><span>coffee <i>/</i> 咖啡</span></div></div><div class="cube-track"><div class="cube-grid"><div class="cube-screen"><div class="screen-title"><i></i> cubekorean.top/zh <span>实站截图</span></div><button id="zoomCube" aria-label="放大当前 CubeKorean 网站截图"><img id="cubeFrame" width="1363" height="936" loading="lazy" decoding="async" src="assets/ck-web-home.webp" alt="CubeKorean 实站首页"><span>放大画面</span></button><p id="frameCaption"></p></div><div class="cube-notes"><p class="tiny">LEARNING SEQUENCE</p>'+frames.map((v,i)=>'<div class="cube-beat" data-cue="'+i+'"><button data-frame="'+i+'" aria-label="查看'+v.name+'实拍"><span class="beat-num">0'+(i+1)+'</span><span>'+v.name+'</span></button><h3>'+v.t+'</h3><p>'+v.text+'</p></div>').join("")+'<a class="ink-link" href="https://cubekorean.top/zh" target="_blank" rel="noopener">访问 CubeKorean 中文站</a></div></div></div><div class="passport-scene"><div class="passport-copy"><p class="eyebrow">SEOUL AFTER DARK / 微信小游戏</p><h3>不是到过就盖章，<br>是学完再盖。</h3><p>网站练拼写，小游戏练认词。站点 A、B、C、D 四组全部完成才获得护照章。点下四组，试试这条规则。</p><div class="groups">'+["A","B","C","D"].map(s=>'<button data-g="'+s+'" aria-pressed="false" aria-label="完成 '+s+' 组">'+s+'</button>').join("")+'<button id="clearGroups" class="reset">重试</button></div><p id="stampState" class="stamp-state" aria-live="polite"></p><small>本地规则演示；正式微信登录与跨设备同步尚待真机验证。</small></div><div class="passport-plate"><img src="assets/regular-inside.webp" alt="小游戏旅行护照四格页面，来自运行预览" loading="lazy" decoding="async" width="416" height="900"><span id="stampBadge">站点<br>通关</span><small>游戏运行预览 · 非微信真机截图</small></div></div>'+nextLink("cube")+'</section>'}
function watiRoom(){return '<section class="exhibit wati-room" id="room-wati" aria-labelledby="title-wati" tabindex="-1"><div class="wati-cinema"><div class="optional-room-bg"></div>'+roomTitle("wati",opt.role==="product"?"对话写完了，<br>买家能走到底吗？":"生成是一回事，<br>跑通是另一回事。","我为 Wati 面试做了一个自动化工作流原型。让一段业务描述生成买卖家分支，再让模拟买家亲自走一遍。")+'<div class="room-engraving" aria-hidden="true">Branch<br><em>Cinema.</em></div></div><div class="film-housing"><div class="film-top"><span>WATI <i>/</i> SCREENING ROOM</span><span>00:20 · 无声</span></div><video id="watiFilm" controls playsinline muted preload="none" width="1600" height="900" poster="assets/wati-poster.webp" aria-label="作者原型沙盒实录：需求、买卖家分支及买家转人工"><source src="assets/wati-demo.mp4" type="video/mp4">当前浏览器不支持视频。</video><div class="film-footer"><div class="film-seek" aria-label="从选定情节播放">'+marks.map((m,i)=>'<button data-mark="'+i+'" aria-label="从'+m[1]+'播放"><small>00:'+String(Math.floor(m[0])).padStart(2,"0")+'</small>'+m[1]+'</button>').join("")+'</div><p id="filmCaption">作者沙盒实录 · 点击书签开始播放，不是真实客户会话。</p></div></div><div class="branch-room"><div><p class="eyebrow">AFTER THE FILM / 边界试验</p><h3>卖家的指南链接，<br>偏偏没给。</h3><p>这是录像之外的示意场景。缺一项资料时，你会让模型猜链接，还是只追问卖家分支缺少的那一步？</p><div id="branchBtns" class="branch-btns"></div><a class="ink-link" href="https://github.com/goblinM/wati-automation/tree/main" target="_blank" rel="noopener">查看原型源码</a></div><div class="switchboard"><span class="tiny">SANDBOX / 不发送真实消息</span><div class="request">一段业务需求</div><svg viewBox="0 0 300 50" preserveAspectRatio="none" aria-hidden="true"><path d="M150 2V10Q150 20 140 20H51Q39 20 39 38V49M150 2V10Q150 20 160 20H249Q261 20 261 38V49" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><div class="leaves"><div><span>BUYER</span><strong>买家路径</strong><small>已有信息保持不变</small></div><div class="seller"><span>SELLER</span><strong>卖家路径</strong><small id="sellerState"></small></div></div><p id="watiState" aria-live="polite"></p></div></div>'+nextLink("wati")+'</section>'}
function ciRoom(){return '<section class="exhibit ci-room" id="room-ci" aria-labelledby="title-ci" tabindex="-1"><div class="ci-opening"><div class="optional-room-bg"></div>'+roomTitle("ci",opt.role==="product"?"模型给了答案，<br>证据在哪里？":"追踪一次<br>构建失败。","CI 日志诊断是我的 AI 工程原型。把失败日志、租户内资料和代码平台只读上下文接起来，不让模型凭空补足缺失的证据。")+'<div class="trace-art" aria-hidden="true"><span class="tiny">EVIDENCE TRACE</span><svg viewBox="0 0 530 255"><defs><linearGradient id="beam"><stop stop-color="#8167d8"/><stop offset=".52" stop-color="#e7cbff"/><stop offset="1" stop-color="#ffbd89"/></linearGradient></defs><g fill="none" stroke="url(#beam)"><path d="M5 125H77C111 125 108 59 151 59H233C281 59 284 113 335 113H398"/><path d="M5 125H83C122 125 122 196 168 196H224C273 196 275 113 335 113H398"/><path d="M398 113H518"/></g><g fill="#d8c1ff"><circle cx="77" cy="125" r="5"/><circle cx="171" cy="59" r="5"/><circle cx="171" cy="196" r="5"/><circle cx="353" cy="113" r="5"/><circle cx="496" cy="113" r="5"/></g><g fill="#e5d8ee" font-size="14"><text x="10" y="112">Webhook</text><text x="149" y="43">Retriever</text><text x="146" y="225">Read-only tools</text><text x="309" y="98">Orchestrator</text><text x="437" y="145">Result</text></g></svg><p>示意路径 · 下方可检查完整架构</p></div></div><div class="diagnosis-body"><div class="margin-title"><p class="eyebrow">INSIDE THE SYSTEM</p><h3>沿一个问题，<br>检查它的依据。</h3><p>不必一次读懂全部组件。先选一个问题，再点亮相关节点；想看系统全貌时，展开完整架构。</p></div><div id="ciHost"></div></div>'+nextLink("ci")+'</section>'}
const renderRoom={report:reportRoom,cube:cubeRoom,ci:ciRoom,wati:watiRoom};
let restoreFocus=null,scrollFrame=0,geom={},activeCase="",lastSeek=-1,reportReady=false,lockedFrame=null,reportInView=false;
const reportTracks=[
 ["M460 393 C551 404 536 465 681 505","M471 493 C554 477 587 500 681 505","M470 592 C563 591 583 524 681 505"],
 ["M681 505 C732 505 755 449 829 449 C905 449 914 502 969 502"],
 ["M969 502 C1106 493 1077 341 1199 292","M969 503 C1087 490 1116 422 1233 447","M969 503 C1078 504 1135 608 1252 609"]
];
function illuminateReport(i){
 const svg=$(".flow-light");if(!svg)return;const old=svg.querySelector(".live-packets");if(old)old.remove();if(calm()||document.hidden)return;
 // Native one-shot SVG transforms and opacity only; paths are anchored to the same image coordinate plane.
 const ns="http://www.w3.org/2000/svg",group=document.createElementNS(ns,"g");group.setAttribute("class","live-packets");
 for(const [j,d] of reportTracks[i].entries()){
 const dot=document.createElementNS(ns,"circle");dot.setAttribute("r",i===1?"5.5":"4");dot.setAttribute("fill",["#f3d8ff","#fff5d9","#ffdfa8"][i]);dot.setAttribute("opacity","0");
 const move=document.createElementNS(ns,"animateMotion");move.setAttribute("path",d);move.setAttribute("dur","1.8s");move.setAttribute("begin","indefinite");move.setAttribute("repeatCount","2");
 const show=document.createElementNS(ns,"animate");for(const [k,v] of Object.entries({attributeName:"opacity",values:"0;.94;.94;0",keyTimes:"0;.12;.8;1",dur:"1.8s",begin:"indefinite",repeatCount:"2"}))show.setAttribute(k,v);
 dot.append(move,show);group.append(dot)}
 svg.append(group);group.querySelectorAll("circle").forEach((dot,j)=>dot.querySelectorAll("animateMotion,animate").forEach(a=>a.beginElementAt?.(j*.17)));
}
function releaseFrameOnScrollIntent(){if(!$("#photoDialog").open)lockedFrame=null;}
document.addEventListener("wheel",e=>{if(e.deltaY)releaseFrameOnScrollIntent()},{passive:true});
document.addEventListener("touchmove",releaseFrameOnScrollIntent,{passive:true});
document.addEventListener("keydown",e=>{if(["PageUp","PageDown","Home","End","ArrowUp","ArrowDown"].includes(e.key)||e.key===" "&&!e.target.closest("button,a,input,summary"))releaseFrameOnScrollIntent()});
document.addEventListener("pointerdown",e=>{if(e.clientX>=document.documentElement.clientWidth)releaseFrameOnScrollIntent()},{passive:true});
function moveTo(el,offset=0){if(!el)return;window.scrollTo({top:Math.max(0,window.scrollY+el.getBoundingClientRect().top-offset),behavior:"instant"})}
function paintReport(i,initial=false){
 const track=$("#reportTrack");if(!initial&&i===opt.beat&&reportReady)return;opt.beat=i;reportReady=true;track.dataset.beat=i;const core=$(".dp-core");if(core)core.innerHTML=["Align<br>&amp; Aggregate","人员 · 项目<br>迭代","统一口径<br>周期复用"][i];if(reportInView&&!initial)illuminateReport(i);const v=reportBeats[i];$("#reportTag").textContent=v.tag;$("#title-report").innerHTML=v[opt.role==="product"?"p":"e"];$("#reportText").textContent=v.text;
 $$("[data-rbeat]").forEach((b,j)=>{b.setAttribute("aria-current",i===j?"step":"false")});if(!calm()&&!initial&&$(".report-copy").animate)$(".report-copy").animate([{opacity:.7,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:250,easing:"ease-out"});
}
function paintFrame(i){if(i===opt.cubeFrame&&$("#cubeFrame").dataset.frame===String(i))return;opt.cubeFrame=i;const f=frames[i],img=$("#cubeFrame");img.src="assets/ck-web-"+f.id+".webp";img.alt=f.caption;img.dataset.frame=i;$("#frameCaption").textContent=f.caption;$$("[data-frame]").forEach((b,j)=>b.setAttribute("aria-current",i===j?"step":"false"));$$(".cube-beat").forEach((el,j)=>el.classList.toggle("current",i===j))}
function alignReport(){const host=$(".report-art"),canvas=$(".report-canvas");if(!host||!canvas)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;const phone=matchMedia("(max-width:700px)").matches;
 const scale=phone?Math.max(w/1672,h/941):Math.min(w/1672,h/941);const W=1672*scale,H=941*scale;Object.assign(canvas.style,{width:W+"px",height:H+"px",top:(h-H)/2+"px",left:(w-W)/2+"px"});}
function updateGeom(){
 if(!$("#reportTrack"))return;alignReport();const top=el=>el.getBoundingClientRect().top+window.scrollY;const tr=$("#reportTrack");
 geom={top:top(tr),range:Math.max(1,tr.offsetHeight-$(".report-sticky").offsetHeight),height:innerHeight,
 cues:$$("[data-cue]").map(el=>top(el)),rooms:order[opt.role].map(k=>[k,top($("#room-"+k))]),cubeEnd:top($(".passport-scene"))};scrollTick();
}
function scrollTick(){
 if(scrollFrame)return;
 scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;if(!geom.cues)return;const y=window.scrollY,probe=y+innerHeight*.46,p=Math.max(0,Math.min(1,(y-geom.top)/geom.range));
 const inRoom=y+innerHeight*.62>geom.top&&y<geom.top+geom.range+innerHeight*.55,newBeat=Math.min(2,Math.floor(p*2+.5));const entering=inRoom&&!reportInView;reportInView=inRoom;
 paintReport(newBeat);if(entering)illuminateReport(newBeat);
 if(lockedFrame===null&&!$("#photoDialog").open&&probe>=geom.cues[0]-100&&probe<geom.cubeEnd){let i=0;geom.cues.forEach((c,j)=>{if(probe>=c)i=j});paintFrame(i)}
 activeCase="";for(const [k,s] of geom.rooms)if(y+125>=s)activeCase=k;document.body.classList.toggle("below",y>60);
 });
}
let geomFrame=0;function scheduleGeom(){if(geomFrame)return;geomFrame=requestAnimationFrame(()=>{geomFrame=0;updateGeom()})}
function goReport(i){updateGeom();window.scrollTo({top:geom.top+geom.range*i/2,behavior:"instant"});paintReport(i)}
function openDialog(dialog,button){restoreFocus=button||document.activeElement;dialog.showModal();dialog.querySelector("[data-close]").focus({preventScroll:true})}
function indexOpen(button){const dlg=$("#indexDialog");$("#indexIntro").textContent=roleNames[opt.role]+"视角 · 按作品跳转";$("#indexList").innerHTML=order[opt.role].map((k,i)=>'<a href="'+href(k)+'" class="index-row"><span class="index-no">0'+(i+1)+'</span><div><b>'+title[k]+'</b><small>'+caseInfo[k].desc+'</small></div><em>'+caseInfo[k].label+'</em></a>').join("");openDialog(dlg,button)}
function closeDlg(d){if(d.open)d.close()}
$$("dialog").forEach(d=>{d.querySelector("[data-close]").onclick=()=>closeDlg(d);d.addEventListener("click",e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDlg(d)});d.addEventListener("close",()=>{if(restoreFocus?.isConnected){restoreFocus.focus({preventScroll:true})}restoreFocus=null})});
function updateMotion(){document.body.classList.toggle("calm",calm());const b=$("#motion");b.setAttribute("aria-pressed",String(calm()));b.firstElementChild.textContent=calm()?"▷":"Ⅱ";b.lastElementChild.textContent=motionQuery.matches?"已跟随系统减弱动效":(opt.paused?"恢复动效":"暂停动效");b.disabled=motionQuery.matches}
$("#motion").onclick=()=>{opt.paused=!opt.paused;updateMotion()};motionQuery.addEventListener?.("change",updateMotion);updateMotion();
$("#openIndex").onclick=e=>indexOpen(e.currentTarget);$("[data-index]").onclick=e=>indexOpen(e.currentTarget);
const gPos={cube:[58,16],ci:[70.5,15],wati:[84,15],report:[57,78]};
function alignGallery(){const el=$("#gallery"),pic=$(".gallery-plate"),im=pic.querySelector("img");const r=pic.getBoundingClientRect(),iw=im.naturalWidth||1672,ih=im.naturalHeight||941;if(!r.width||!r.height)return;const phone=matchMedia("(max-width:700px)").matches,sz=Math.max(r.width/iw,r.height/ih),W=iw*sz,H=ih*sz,px=phone?.65:.5,py=.5;const wall=$("#wallLabels");Object.assign(wall.style,{width:W+"px",height:H+"px",left:(r.width-W)*px+"px",top:(r.height-H)*py+"px"});Object.entries(gPos).forEach(([k,[x,y]])=>{let X=(r.width-W)*px+W*x/100,Y=(r.height-H)*py+H*y/100;const a=$(".object."+k);a.style.setProperty("--x",X+"px");a.style.setProperty("--y",(pic.offsetTop+Y)+"px")});}
let galleryAnimation=null,portalTimer=0;
function previewObject(b){if(calm()||!matchMedia("(pointer:fine)").matches)return;const key=b.dataset.exhibit;$("#gallery").dataset.preview=key;$(".gallery-camera").style.transformOrigin=gPos[key].join("% ")+"%";$(".gallery-camera").style.transform="scale(1.018)"}
function leaveObject(){delete $("#gallery").dataset.preview;$(".gallery-camera").style.transform=""}
$$("[data-exhibit]").forEach(b=>{b.addEventListener("pointerenter",()=>previewObject(b));b.addEventListener("pointerleave",leaveObject);b.addEventListener("focus",()=>previewObject(b));b.addEventListener("blur",leaveObject)});
let resizeObserver,ciObserver,selectedGroups=new Set(),branchState=0,watiVideo,watiError=false;
const branchData=[
 ["待补链接","已生成买家路径；卖家指南缺少真实链接。",[["guess","猜一个链接"],["ask","只追问缺项"]]],
 ["校验未通过","猜出的地址不能作为流程依据。原有的买家分支未变化。",[["ask","改为追问"]]],
 ["等待资料","只向流程设计者询问卖家指南地址，不重写已验收的买家分支。",[["supply","补充示例指南"]]],
 ["待回放","卖家所需资料已补齐；还需要对照两条分支进行测试。",[["replay","回放两条分支"]]],
 ["验证通过","买家仍可到达销售，卖家现在能获得指南。此为本地示例，不写入任何客户系统。",[["reset","重新测试"]]]
];
function showBranch(focus=false){const [label,desc,buttons]=branchData[branchState];$("#sellerState").textContent=label;$("#watiState").textContent=desc;$(".switchboard").dataset.s=String(branchState);$("#branchBtns").innerHTML=buttons.map(([id,l])=>'<button data-branch="'+id+'">'+l+'</button>').join("");if(focus)$("#branchBtns button").focus({preventScroll:true})}
function groups(){const n=selectedGroups.size;$$("[data-g]").forEach(b=>b.setAttribute("aria-pressed",String(selectedGroups.has(b.dataset.g))));$("#stampState").textContent=n===4?"4/4 · 站点章已盖，同一站只记一次。":n+"/4 · 四组全部通过才盖章。";$("#stampBadge").classList.toggle("earned",n===4)}
function showFilm(i){const cap=$("#filmCaption");if(!cap)return;
 $$("[data-mark]").forEach((b,j)=>b.setAttribute("aria-pressed",String(j===i)));if(i>=0)cap.textContent=marks[i][2]+"  画面为作者沙盒实录。";else cap.textContent="作者沙盒实录 · 点击书签开始播放，不是真实客户会话。"}
function book(i){const t=marks[i][0],v=watiVideo;if(!v||watiError)return;lastSeek=i;const seek=()=>{v.currentTime=Math.min(t,Number.isFinite(v.duration)?Math.max(0,v.duration-.05):t)};if(v.readyState)seek();else v.addEventListener("loadedmetadata",seek,{once:true});showFilm(i);const p=v.play();if(p?.catch)p.catch(()=>{if(v===watiVideo)$("#filmCaption").textContent="已选定播放位置。请点击播放器的播放按钮。"});}
function mountRooms(){
 const rooms=$("#rooms");ciObserver?.disconnect();resizeObserver?.disconnect();if(watiVideo)watiVideo.pause();const role=opt.role;document.body.dataset.role=role;reportReady=false;reportInView=false;lockedFrame=null;rooms.innerHTML=order[role].map(k=>renderRoom[k]()).join("");
 const ci=$("#ciHost");if("IntersectionObserver" in window){ci.innerHTML='<div class="trace-skeleton">诊断路径 · 三道问题</div>';ciObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){ciObserver.disconnect();window.CI.mount(ci);scheduleGeom()}},{rootMargin:"1000px 0px"});ciObserver.observe(ci)}else window.CI.mount(ci);
 document.querySelectorAll("[data-rolelink]").forEach(a=>{if(a.dataset.rolelink===role)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});$(".skip").href=href(order[role][0]);$("#brand").href=href();$("#galleryTitle").innerHTML=role==="product"?"Product<br><em>Atelier.</em>":"Engineering<br><em>Atelier.</em>";$("#galleryDesc").textContent=role==="product"?"我是AMo。这里展出四个我亲手做过的项目：遇到问题，怎样判断该做什么，又怎样知道它真的有用。":"我是AMo。沿着一条失败日志、一段业务请求和一份报表，看我怎样用 Python 把系统接起来，把结果验清楚。";
 $("#enterTour").href=href(order[role][0]);$("#enterTour span:last-child").textContent=role==="product"?"进入产品导览":"进入工程导览";$$("[data-exhibit]").forEach(a=>a.href=href(a.dataset.exhibit));$$("[data-lobby]").forEach(a=>a.href=href());$("[data-other]").href="#"+(role==="product"?"engineering":"product");$("#endline").textContent=role==="product"?"希望你不仅看到了结果，也看清了每次取舍。":"希望你不仅看到了技术名词，也看清了系统会怎么跑、哪里还要验证。";
 document.title="AmoLabs Atelier · AMo / "+roleNames[role];paintFrame(0);paintReport(0,true);groups();showBranch();watiVideo=$("#watiFilm");watiError=false;lastSeek=-1;
 watiVideo.addEventListener("timeupdate",()=>{if(!watiVideo||watiError)return;const t=watiVideo.currentTime;let idx=t>=11.8?2:t>=4.2?1:0;if(idx!==lastSeek){lastSeek=idx;showFilm(idx)}});watiVideo.addEventListener("error",()=>{watiError=true;$("#filmCaption").textContent="视频暂时无法播放，可先查看下方的分支演示或项目源码。"});
 if("ResizeObserver" in window){resizeObserver=new ResizeObserver(scheduleGeom);resizeObserver.observe(rooms);$$(".exhibit").forEach(el=>resizeObserver.observe(el));}scheduleGeom();
}
function route({initial=false}={}){const [raw,key]=location.hash.slice(1).split("/");const role=Object.hasOwn(order,raw)?raw:(opt.role||"product");const project=Object.hasOwn(caseInfo,key)?key:null;
 if(role!==opt.role){opt.role=role;mountRooms()}const el=project?$("#room-"+project):$("#gallery");updateGeom();if(project){moveTo(el);if(!initial)el.focus({preventScroll:true});if(!calm()&&!initial){const target=el.querySelector(".optional-room-bg")||el.querySelector(".report-art");target?.animate?.([{opacity:.62},{opacity:1}],{duration:280})}}else if(!initial||raw)moveTo(el);scheduleGeom();
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button,a");if(!b)return;
 if(b.dataset.enter){const k=b.dataset.enter,sel=({cube:".cube-track",ci:".diagnosis-body",wati:".film-housing"})[k],el=$(sel);if(el){el.setAttribute("tabindex","-1");el.focus({preventScroll:true});moveTo(el,72)}if(k==="wati")book(0);return}
 if(b.dataset.rbeat!=null){goReport(+b.dataset.rbeat);return}
 if(b.dataset.frame!=null){const i=+b.dataset.frame;lockedFrame=i;paintFrame(i);if(matchMedia("(min-width:761px)").matches){const cue=$('[data-cue="'+i+'"]'),offset=Math.min(innerHeight*.40,250);moveTo(cue,offset)}return}
 if(b.id==="zoomCube"){const visible=$("#cubeFrame");const i=Number(visible.dataset.frame);lockedFrame=i;const f=frames[i],dlg=$("#photoDialog");$("#photoTitle").textContent=f.caption;$("#photo").alt=f.caption;$("#photo").src=visible.getAttribute("src")||visible.src;$("#photoCaption").textContent=f.text;openDialog(dlg,b);return}
 if(b.dataset.g){selectedGroups.add(b.dataset.g);groups();return}if(b.id==="clearGroups"){selectedGroups.clear();groups();return}
 if(b.dataset.mark!=null){book(+b.dataset.mark);return}
 if(b.dataset.branch){branchState={guess:1,ask:2,supply:3,replay:4,reset:0}[b.dataset.branch];showBranch(true);return}
 if(b.tagName!=="A"||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;const raw=b.getAttribute("href")||"";if(!raw.startsWith("#"))return;
 if(b.dataset.rolelink&&activeCase){e.preventDefault();const target="#"+b.dataset.rolelink+"/"+activeCase;if(location.hash===target)route();else location.hash=target;return}
 
 if(b.dataset.exhibit&&!calm()&&e.detail>0&&innerWidth>700){e.preventDefault();clearTimeout(portalTimer);const cam=$("#galleryCamera"),k=b.dataset.exhibit;cam.style.transformOrigin=gPos[k].join("% ")+"%";cam.classList.add("arriving");portalTimer=setTimeout(()=>{if(location.hash===raw)route();else location.hash=raw;cam.classList.remove("arriving");leaveObject()},180);return}
 if(b.closest("dialog")){restoreFocus=null;closeDlg(b.closest("dialog"))}
 if(location.hash===raw){e.preventDefault();route()}
});
window.addEventListener("hashchange",()=>route());window.addEventListener("resize",()=>{alignGallery();scheduleGeom()},{passive:true});window.addEventListener("scroll",scrollTick,{passive:true});
document.addEventListener("visibilitychange",()=>{if(document.hidden){leaveObject();watiVideo?.pause()}});
$(".gallery-plate img").addEventListener("load",alignGallery);document.fonts?.ready.then(scheduleGeom);if("ResizeObserver" in window)new ResizeObserver(alignGallery).observe($("#gallery"));if("scrollRestoration" in history)history.scrollRestoration="manual";alignGallery();route({initial:true});window.addEventListener("load",()=>{alignGallery();scheduleGeom()},{once:true});
})();
