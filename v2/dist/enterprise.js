/* Interactive, redrawn evidence. Illustrative state only: no real customer or test data. */
'use strict';
(() => {
  const cases = {
    ticket: {
      nav: ['正常流转', '字段异常', '回写异常'],
      panels: [
        {tag:'闭环完成', stamp:'已回写', en:'RETURNED', title:'客服在原表单看到验收状态。', body:'表单送出，字段规则校验通过后创建研发工作项。ONES 状态变更触发回写，通知相应团队。', led:3, route:['原表单','字段映射','ONES','状态回写']},
        {tag:'停在校验', stamp:'待核对', en:'ON HOLD', title:'字段还没对上，不创建错误工单。', body:'例如子表里的人员值不能转换时，先对照原始值和映射规则。问题在进入 ONES 之前，不该让研发排查一个尚不存在的工作项。',led:1,route:['原表单','校验拦下','未创建','未回写']},
        {tag:'定位回写', stamp:'待复核', en:'IN REVIEW', title:'研发已经处理，不等于客服已经看见。', body:'对照 ONES 的实际状态、Webhook 接口响应和回写日志，确定问题发生在哪一段，避免把已有工作项又创建一次。',led:3,route:['原表单','字段映射','已有工作项','回写待核']}
      ],
      eyebrow:'FIELD EXHIBIT / 工单传递室', name:'一张工单的来回', caption:'交互示意 · 非生产系统',
      foot:'从三个现场看同一张工单，请选择情景。',
      section:['DELIVERY NOTES / 交付手记','一张工单，两套既有工具。'],
      decisions:[
        ['端到端负责','我与客服、产品、研发确认提交、指派、验收与回写的口径，再一起复核两端状态。'],
        ['150 余项字段配置','主表、子表、嵌套子表分别解析。人员、日期、选项等各有转换规则，字段变化不必重新写整条流程。'],
        ['异常可以复核','用 Flask 替代旧的 Windows 本地服务，迁入容器环境；留存原表单、接口响应和处理日志作为排查依据。']
      ]
    },
    atp: {
      nav:['隔离前','隔离后'],
      panels:[
        {tag:'共享资源',title:'测试与生产共用依赖。',body:'如果执行时仍连向同一套库或中间件，回归写入就可能影响生产。单独建一个测试入口不能消除这种风险。'},
        {tag:'资源分开',title:'独立服务也要有独立的数据去向。',body:'分开测试服务、数据库和中间件，确认测试用例指向测试资源，再做冒烟验证、更新流水线。'}
      ],
      eyebrow:'FIELD EXHIBIT / 测试信号所', name:'一次环境切换', caption:'结构对比 · 非内部截图',
      foot:'对比测试与生产的资源连接方式。',
      section:['DELIVERY NOTES / 交付手记','我负责的是隔离，不是整个团队平台。'],
      decisions:[
        ['参与平台开发','测试用例可按环境、标签和级别配置，用变量组织执行输入，支持回归任务与执行结果核对。'],
        ['负责隔离推进','把测试服务与依赖从生产分出，明确每一步的责任人、依赖关系和检查点。'],
        ['验证后再切换','先冒烟核对数据库和中间件确实独立，再更新 CI 流水线，保留回退路径，避免阻断日常迭代。']
      ]
    }
  };
  // All strings come from the static brief above; no network calls and no user inputs.
  const button=(label,i,pressed)=>'<button type="button" data-scenario="'+i+'" aria-pressed="'+pressed+'" aria-controls="exhibitView">'+label+'</button>';
  const ico={
    ticket:'<path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4zM15 7v2m0 2v2m0 2v2M7 10h5m-5 4h4"/>',
    atp:'<path d="M3 7h6l5 10h7M3 17h6l5-10h7M18 4l3 3-3 3m0 4 3 3-3 3"/>'
  };
  const icon=kind=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+ico[kind]+'</svg>';
  function ticketArt(s){
    return '<div class="dispatchSlip"><div class="paperMain"><div class="slipHeader"><span>跨系统协同单</span><em>H3 / ONES</em></div><div class="slipLine"><strong>客户问题</strong><span>送达研发工作项</span></div><div class="slipLine"><strong>验收状态</strong><span>返回原表单</span></div></div><div class="inkStamp"><b>'+s.stamp+'</b><small>'+s.en+'</small></div></div><ol class="dispatchRoute">'+s.route.map((a,i)=>'<li class="'+(s.led===i?'isPoint':'')+'"><i aria-hidden="true"></i>'+a+'</li>').join('')+'</ol>';
  }
  function isolationArt(isolated){
    const testRes=isolated?'测试资源':'共享资源';
    return '<div class="signalGrid '+(isolated?'split':'shared')+'" aria-label="'+(isolated?'测试和生产分别使用独立资源':'两路执行均连接共享资源')+'">'+
      '<div class="signalNode nTest"><small>TEST</small><b>测试执行</b></div><div class="signalNode nProd"><small>LIVE</small><b>生产服务</b></div>'+
      '<svg class="signalRails" aria-hidden="true" viewBox="0 0 120 120" preserveAspectRatio="none"><path class="rail t" d="'+(isolated?'M0 25H120':'M0 25H30C62 25 58 60 89 60H120')+'"/><path class="rail p" d="'+(isolated?'M0 95H120':'M0 95H30C62 95 58 60 89 60H120')+'"/></svg>'+
      '<div class="signalNode resTest"><small>'+(isolated?'TEST ONLY':'SHARED')+'</small><b>'+testRes+'</b></div>'+(isolated?'<div class="signalNode resProd"><small>LIVE ONLY</small><b>生产资源</b></div>':'')+'</div>';
  }
  function panel(key,idx){
    const s=cases[key].panels[idx];
    return '<div class="exArt">'+(key==='ticket'?ticketArt(s):isolationArt(idx===1))+'</div><div class="exReading"><span class="exTag">'+s.tag+'</span><h4>'+s.title+'</h4><p>'+s.body+'</p></div>';
  }
  function top(key){
    const c=cases[key],idx=0;
    return '<section class="exhibit ex-'+key+'" aria-label="'+c.name+'"><div class="exTop"><span class="exIcon">'+icon(key)+'</span><div><small>'+c.eyebrow+'</small><h3>'+c.name+'</h3></div><span class="exCaption">'+c.caption+'</span></div><div class="exBar" role="group" aria-label="'+c.foot+'">'+c.nav.map((l,i)=>button(l,i,i===idx)).join('')+'</div><div class="exView" id="exhibitView" aria-live="polite" aria-atomic="true">'+panel(key,idx)+'</div></section>';
  }
  function below(key){
    const c=cases[key];
    return '<section class="proofSection enterpriseNotes"><div class="sectionHead"><div><span class="kicker">'+c.section[0]+'</span><h3>'+c.section[1]+'</h3></div></div><div class="method">'+c.decisions.map(([h,t])=>'<div><p>'+h+'</p><span>'+t+'</span></div>').join('')+'</div></section>';
  }
  function mount(key,root){
    const el=root.querySelector('.exhibit'),view=el.querySelector('.exView'),buttons=Array.from(el.querySelectorAll('[data-scenario]'));
    buttons.forEach((b,i)=>b.addEventListener('click',()=>{
      if(b.getAttribute('aria-pressed')==='true')return;
      buttons.forEach((other,j)=>other.setAttribute('aria-pressed',String(i===j)));
      view.innerHTML=panel(key,i); // Update visual and accessible state together, regardless of animation.
    }));
  }
  window.Enterprise={top,below,mount};
})();
