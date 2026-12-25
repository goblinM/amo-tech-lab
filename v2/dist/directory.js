/* Neutral directory and compatibility dispatcher for old root-hash bookmarks. */
'use strict';
(() => {
  const roles=window.ATLAS.roles, projects=window.ATLAS.projects;
  function entryURL(role,source,key=''){
    const entry=source.protocol==='file:'?role+'/index.html':role+'/';
    const target=new URL(entry,source);
    target.search=source.search;
    target.hash=key?'#'+key:'';
    return target;
  }
  function legacyTarget(source){
    const [first,second]=source.hash.slice(1).split('/');
    if(first==='skills')return entryURL('product',source,'skills');
    if(!Object.hasOwn(roles,first))return null;
    return entryURL(first,source,Object.hasOwn(projects,second)?second:'');
  }
  const legacy=legacyTarget(new URL(location.href));
  if(legacy){location.replace(legacy.href);return}
  function paint(language,write=false){
    const source=new URL(location.href);
    if(write){source.searchParams.set('lang',language);history.replaceState(history.state,'',source)}
    document.documentElement.lang=language==='en'?'en':'zh-CN';
    document.title=language==='en'?'AmoLabs · AMo Portfolio':'AmoLabs · AMo 作品集';
    document.querySelector('meta[name="description"]').content=language==='en'?'AMo’s personal portfolio, with two independent case-study entrypoints.':'AMo 的个人作品集，两条独立的案例叙事入口。';
    document.querySelector('.language').setAttribute('aria-label',language==='en'?'Language':'界面语言');
    for(const el of document.querySelectorAll('[data-zh][data-en]'))el.textContent=el.dataset[language];
    for(const el of document.querySelectorAll('[data-language]'))el.setAttribute('aria-pressed',String(el.dataset.language===language));
    for(const el of document.querySelectorAll('[data-entry]'))el.href=entryURL(el.dataset.entry,source).href;
  }
  function current(){return new URL(location.href).searchParams.get('lang')==='en'?'en':'zh'}
  for(const button of document.querySelectorAll('[data-language]'))button.onclick=()=>paint(button.dataset.language,true);
  window.addEventListener('popstate',()=>paint(current()));
  window.addEventListener('hashchange',()=>{const next=legacyTarget(new URL(location.href));if(next)location.replace(next.href)});
  paint(current());
})();
