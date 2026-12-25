/* Local, deterministic translation of the authored project UI.
   Keep the actual nodes (and all listeners, media, history, focus and demo state) intact. */
'use strict';
(() => {
  const dict=Object.assign(Object.create(null),window.ATLAS_CASE_EN,window.ATLAS_INTERACTIVE_EN,window.ATLAS_INTERFACE_EN);
  const han=/[\u3400-\u9fff]/u;
  const originalTexts=new WeakMap(),originalAttrs=new WeakMap();
  const attrs=['aria-label','alt','title','placeholder','content'];
  const sourceLang=()=>new URL(location.href).searchParams.get('lang')==='en'?'en':'zh';
  let lang=sourceLang();
  const translated=(s,el)=>{
    // Preserve whitespace around individual DOM nodes, especially controls with icons.
    const core=s.trim(); if(!core||!han.test(core))return s;
    const t=v=>Object.hasOwn(dict,v)?dict[v]:v;
    let out;
    if(el?.parentElement?.closest('.marks') || el?.closest?.('.marks')) {
      if(core==='需求')out='Brief';
    }
    if(out===undefined&&Object.hasOwn(dict,core))out=dict[core];
    const match=(rx,fn)=>{if(out===undefined){const m=rx.exec(core);if(m)out=fn(...m.slice(1));}};
    match(/^打开 (.+?)：(.+)$/, (a,b)=>'Open '+t(a)+': '+t(b));
    match(/^打开 (.+)$/,a=>'Open '+t(a));
    match(/^放大：(.+)$/,a=>'Enlarge: '+t(a));
    match(/^(.+)：(.+)$/,(a,b)=>Object.hasOwn(dict,a)&&Object.hasOwn(dict,b)?t(a)+': '+t(b):undefined);
    match(/^(AI (?:产品经理|应用工程师))视角$/,a=>a.includes('产品')?'Product perspective':'Engineering perspective');
    match(/^接 ([\uac00-\ud7a3]+)$/,a=>'Catch '+a);
    match(/^接住了！(.+?) 是“(.+?)”。(.*)$/,(a,b,c)=>'Caught it! '+a+' means “'+t(b)+'”.'+(c.trim()?' All three demo waves are complete. No WeChat progress was saved.':''));
    match(/^(.+?) 是“(.+?)”。再选一张，目标是“(.+?)”。$/,(a,b,c)=>a+' means “'+t(b)+'”. Try again: look for “'+t(c)+'”.');
    match(/^播放位置：(\d\d:\d\d)\s*(.*?) · 静音沙盒实录。$/,(tm,a)=>'Now at '+tm+' · '+t(a)+' · Silent sandbox recording.');
    if(out===undefined)out=window.atlasInteractiveDynamic?.(core,t);
    if(out===undefined)return s;
    const i=s.indexOf(core);return s.slice(0,i)+out+s.slice(i+core.length);
  };
  function text(n){
    const raw=n.data,prior=originalTexts.get(n),src=prior&&prior.last===raw?prior.src:raw;
    if(!prior&&!han.test(src))return;
    const next=lang==='en'?translated(src,n.parentElement):src;
    originalTexts.set(n,{src,last:next});if(raw!==next)n.data=next;
  }
  function attr(n,key){
    if(key==='content'&&!n.matches('meta[name="description"],meta[property="og:title"],meta[property="og:description"]'))return;
    const raw=n.getAttribute(key);if(raw===null)return;
    let map=originalAttrs.get(n);const prior=map?.[key],src=prior&&prior.last===raw?prior.src:raw;
    if(!prior&&!han.test(src))return;
    const next=lang==='en'?translated(src,n):src;
    if(!map){map=Object.create(null);originalAttrs.set(n,map);}
    map[key]={src,last:next};if(raw!==next)n.setAttribute(key,next);
  }
  function localize(n){
    if(n.nodeType===Node.TEXT_NODE){if(!n.parentElement?.closest('script,style,noscript,[data-language-switch]'))text(n);return;}
    if(n.nodeType!==Node.ELEMENT_NODE||n.matches('script,style,noscript,[data-language-switch]'))return;
    for(const key of attrs)if(n.hasAttribute(key))attr(n,key);
    for(const c of n.childNodes)localize(c);
  }
  function controls(){
    document.documentElement.lang=lang==='en'?'en':'zh-CN';
    for(const group of document.querySelectorAll('[data-language-switch]')){
      group.setAttribute('aria-label',lang==='en'?'Language':'界面语言');
      for(const b of group.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lng===lang));
    }
  }
  function syncURL(){
    const u=new URL(location.href);
    if(u.searchParams.get('lang')!==lang){u.searchParams.set('lang',lang);history.replaceState(history.state,'',u);}
  }
  function setLanguage(choice,write=true){
    if(!['zh','en'].includes(choice))return;
    lang=choice;if(write)syncURL();controls();localize(document.documentElement);
  }
  // Retain the chosen language when the game's existing drawer goes back in history.
  window.addEventListener('popstate',syncURL);
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-language-switch] button[data-lng]');
    if(b)setLanguage(b.dataset.lng);
  });
  controls();localize(document.documentElement);
  new MutationObserver(entries=>{
    for(const e of entries){
      if(e.type==='attributes'){if(!e.target.closest('[data-language-switch]'))attr(e.target,e.attributeName);}
      else if(e.type==='characterData')localize(e.target);
      else for(const n of e.addedNodes)localize(n);
    }
  }).observe(document.documentElement,{characterData:true,attributes:true,attributeFilter:attrs,childList:true,subtree:true});
  window.AtlasLocale=Object.freeze({get current(){return lang;},setLanguage,translated});
})();
