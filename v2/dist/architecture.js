'use strict';
/* Exact source nodes and directed edges supplied by project author. Coordinates are presentation only. */
window.CI = (() => {
const nodes={
A:['Manual API / GitLab / Jenkins / GitHub Webhook','触发入口','手动调用 API，或让代码平台的 Webhook 发起一次诊断。'],B:['FastAPI','接收请求','HTTP 入口接收事件，把诊断请求交给后续的身份和任务处理。'],C:['Request ID + Tenant Auth','标记请求与租户','用请求 ID 关联本次处理记录，在进队前校验租户身份。'],D:['PostgreSQL','持久化记录','持久化请求相关记录以及最终的结构化诊断结果。'],
E:['Redis / Celery','异步排队','先把诊断任务交给队列，让耗时分析与 HTTP 接收分开。'],F:['Diagnosis Worker','执行后台任务','后台 Worker 负责与提供方、日志处理以及只读工具协作。'],G:['GitLab / Jenkins / GitHub Provider','对接代码平台','把不同 CI 提供方的数据入口与后台诊断解耦。'],H:['Log Preprocessor','整理日志','先处理日志，再将诊断所需信息交给后续检索。'],
I:['Tenant-scoped Hybrid Retriever','按租户检索','先限定租户范围，再混合检索候选证据，避免把其他租户的资料当作参考。'],J:['Versioned FAISS','访问版本化索引','检索器读取索引；知识处理端可写入版本化索引。图上两条入边的用途不同。'],K:['Provider-aware Read-only Tools','只读核对上下文','按提供方调用只读工具核对上下文，不修改流水线或远端仓库。'],L:['Diagnosis Orchestrator','汇合证据','将检索与工具两条支路汇合后，再组织诊断。'],M:['OpenAI-compatible / Rule Gateway','选择模型或规则','把诊断请求送入兼容模型或规则的网关。'],N:['Pydantic Diagnosis Result','约束输出结构','检查诊断结果结构后写回。格式有效不等于事实已经核实；引用仍要有实际来源。'],
O:['Knowledge File API','接收资料','知识文件有独立入口，不与诊断请求的触发入口混用。'],P:['Native HTML/DOCX Parser','解析 HTML / DOCX','可直接提取的 HTML 和 DOCX 文档走原生解析。'],Q:['Unlimited-OCR PDF Service','识别 PDF','PDF 由独立 OCR 服务处理，再汇入文档存储。'],R:['PostgreSQL Documents / Chunks','保存文档与片段','两种解析分支的文档与切片在此汇合。'],S:['Knowledge Worker','生成索引','知识 Worker 处理已入库的文档片段，并更新版本化索引。']
};
const edges=['AB','BC','CD','CE','EF','FG','FH','HI','IJ','FK','IL','KL','LM','MN','ND','OP','OQ','PR','QR','RS','SJ'];
const questions=[
 {t:'为什么不在请求里直接跑模型？',short:'接入与异步',answer:'请求先完成身份校验、留下可追溯记录，再把耗时诊断交给后台。PostgreSQL 与队列是两条不同的支路。',ids:['A','B','C','D','E','F'],es:['AB','BC','CD','CE','EF'],xy:{A:[16,106],B:[212,106],C:[408,106],D:[626,26],E:[626,184],F:[826,184]}},
 {t:'没有手册命中，诊断就没依据了吗？',short:'证据与边界',answer:'不一定。租户内的检索与只读上下文是两条证据来源。未召回手册时不能编造引用，也不能把“格式正确”当成结论可信。',ids:['F','G','H','I','J','K','L','M','N','D'],es:['FG','FH','HI','IJ','FK','IL','KL','LM','MN','ND'],xy:{F:[16,165],G:[220,28],H:[220,145],K:[220,278],I:[424,145],J:[624,28],L:[624,253],M:[828,253],N:[828,145],D:[828,28]}},
 {t:'同一份手册，怎样变成下次能用的证据？',short:'知识入库',answer:'HTML/DOCX 与 PDF 分开解析，统一入库后再建索引。用户下次诊断时，从租户限定的检索器读版本化索引，不是直接把整份文件塞给模型。',ids:['O','P','Q','R','S','J','I'],es:['OP','OQ','PR','QR','RS','SJ','IJ'],xy:{O:[16,130],P:[216,36],Q:[216,218],R:[420,130],S:[624,130],J:[827,130],I:[827,28]}}
];
const full={A:[16,24],B:[216,24],C:[416,24],D:[1074,24],E:[416,134],F:[416,244],G:[205,244],H:[631,216],I:[849,216],J:[850,566],K:[631,348],L:[849,348],M:[1074,348],N:[1074,147],O:[16,543],P:[220,477],Q:[220,618],R:[425,543],S:[636,543]};
const state={q:0,all:false,focus:'A'};
const $=s=>document.querySelector(s), attrs=(b,key)=>b.setAttribute('aria-pressed',key?'true':'false');
const width=165,height=68;
function wrap(s){let a=[''];for(const w of s.split(' ')){let l=a.length-1;if(a[l].length+w.length>21&&a[l])a.push(w);else a[l]+=(a[l]?' ':'')+w}return a}
function path(ab,xy){
 let [a,b]=ab, p=xy[a], q=xy[b],dx=q[0]-p[0],dy=q[1]-p[1];const cx=x=>x+width/2,cy=y=>y+height/2;
 if(ab==='IJ'&&state.all){let sx=p[0]+width,sy=cy(p[1]),ey=cy(q[1]);return 'M'+sx+' '+sy+'H'+(sx+25)+'V'+ey+'H'+(q[0]+width+4)}
 if(Math.abs(dx)<40){let x=cx(p[0]),start=p[1]+(dy>0?height:0),end=q[1]+(dy>0?-4:height+4);return 'M'+x+' '+start+'V'+end}
 let s=dx>0?p[0]+width:p[0],e=dx>0?q[0]-4:q[0]+width+4,m=(s+e)/2;return 'M'+s+' '+cy(p[1])+' C'+m+' '+cy(p[1])+','+m+' '+cy(q[1])+','+e+' '+cy(q[1]);
}
function mount(root){
 state.q=0;state.all=false;state.focus='A';root.innerHTML='<div class="trace"><div class="tracehead"><span class="micro">CI TRACE LAB / 架构解剖</span><span class="tag">本地讲解 · 不调用真实服务</span></div><div class="questions" aria-label="选择诊断问题">'+questions.map((q,i)=>'<button data-q="'+i+'"><small>Q.0'+(i+1)+'</small>'+q.short+'</button>').join('')+'</div><div class="questionText"><h3 id="cqTitle"></h3><p id="cqAnswer"></p></div><div class="tracenav"><button id="fullDiagram">看完整架构</button><span id="figCount"></span></div><div class="diagramWrap" tabindex="0" role="region" aria-label="架构图，可横向滑动；下方也可逐节点阅读"><div id="diagram"></div></div><div class="inspect"><span class="stepnum" id="nodeID"></span><div id="nodeNote" aria-live="polite"></div><div><button id="prevN" aria-label="上一个节点">←</button><button id="nextN" aria-label="下一个节点">→</button></div></div><details class="graphText"><summary>查看原始节点与连接（文字版）</summary><ol>'+edges.map(e=>'<li>'+nodes[e[0]][0]+' <b>→</b> '+nodes[e[1]][0]+'</li>').join('')+'</ol></details></div>';
 root.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{state.q=+b.dataset.q;state.all=false;state.focus=questions[state.q].ids[0];draw()});
 $('#fullDiagram').onclick=()=>{state.all=!state.all;if(!state.all&&!questions[state.q].ids.includes(state.focus))state.focus=questions[state.q].ids[0];draw()};
 $('#prevN').onclick=()=>shift(-1);$('#nextN').onclick=()=>shift(1);draw();
}
function draw(){
 const q=questions[state.q],keys=state.all?Object.keys(nodes):q.ids,es=state.all?edges:q.es,xy=state.all?full:q.xy,w=Math.max(...keys.map(k=>xy[k][0]))+width+20,h=Math.max(...keys.map(k=>xy[k][1]))+height+21;
 $('#cqTitle').textContent=q.t;$('#cqAnswer').textContent=q.answer;
 document.querySelectorAll('[data-q]').forEach(b=>attrs(b,+b.dataset.q===state.q));
 $('#fullDiagram').textContent=state.all?'只看本题路径':'看完整架构';attrs($('#fullDiagram'),state.all);$('#figCount').textContent=keys.length+' 个节点 / '+es.length+' 条有向连接';
 $('#diagram').innerHTML='<svg class="archSvg" style="--virtual:'+w+'" viewBox="0 0 '+w+' '+h+'" aria-label="'+(state.all?'完整架构':'当前问题的真实连接')+'"><defs><marker id="arrow" viewBox="0 0 8 8" refX="6" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path fill="#80a59b" d="M0 0 7 3 0 6z"/></marker></defs>'+es.map(e=>'<path class="edge" data-edge="'+e+'" d="'+path(e,xy)+'" marker-end="url(#arrow)"/>').join('')+keys.map(k=>{const [x,y]=xy[k],lines=wrap(nodes[k][0]);return '<g class="node" role="button" tabindex="0" aria-label="'+nodes[k][0]+'，'+nodes[k][1]+'" data-n="'+k+'" transform="translate('+x+' '+y+')"><rect width="'+width+'" height="'+height+'" rx="7"/><text x="10" y="16" class="nhead">'+k+' / '+nodes[k][1]+'</text><text class="nen">'+lines.map((s,i)=>'<tspan x="10" y="'+(34+i*13)+'">'+s+'</tspan>').join('')+'</text></g>'}).join('')+'</svg>';
 const box=$('.diagramWrap');box.scrollLeft=0;document.querySelectorAll('[data-n]').forEach(n=>{n.onclick=()=>select(n.dataset.n,false);n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(n.dataset.n,false)}}});select(state.focus,false);
}
function select(k,pan){
 state.focus=k;const q=questions[state.q],keys=state.all?Object.keys(nodes):q.ids,n=nodes[k];
 document.querySelectorAll('[data-n]').forEach(el=>attrs(el,el.dataset.n===k));document.querySelectorAll('[data-edge]').forEach(el=>el.classList.toggle('lit',el.dataset.edge.includes(k)));
 $('#nodeID').textContent=k;$('#nodeNote').innerHTML='<small>'+String(keys.indexOf(k)+1).padStart(2,'0')+' / '+String(keys.length).padStart(2,'0')+' &nbsp; '+n[0]+'</small><b>'+n[1]+'</b><p>'+n[2]+'</p>';
 if(pan){const box=$('.diagramWrap'),target=document.querySelector('[data-n="'+k+'"]');if(box.scrollWidth>box.clientWidth){const b=box.getBoundingClientRect(),t=target.getBoundingClientRect();box.scrollLeft+=t.left-b.left-(b.width-t.width)/2}}
}
function shift(d){const keys=state.all?Object.keys(nodes):questions[state.q].ids;select(keys[(keys.indexOf(state.focus)+d+keys.length)%keys.length],true)}
return {nodes,edges,questions,full,mount};
})();
