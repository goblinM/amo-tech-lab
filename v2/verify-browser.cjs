// Optional real-browser smoke check. Example: ATLAS_URL=http://127.0.0.1:5173 node verify-browser.cjs
// Requires playwright and its Chromium installation; does not publish or modify the site.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const roof={cube:[582,223],wati:[1138,188],ticket:[1000,337],ci:[1450,331],report:[540,499],atp:[1212,515],game:[905,670]};
const pts={cube:[736,279],wati:[1280,248],ticket:[1000,414],ci:[1507,396],report:[654,552],atp:[1401,567],game:[1111,741]};
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
  for(const role of ['product','engineering'])for(const [width,height,touch] of [[1366,850,false],[390,844,true],[320,740,true]]){
   const ctx=await b.newContext({viewport:{width,height},hasTouch:touch,reducedMotion:'reduce'});
   const page=await ctx.newPage();await page.goto((process.env.ATLAS_URL||'http://127.0.0.1:5173')+'/'+role+'/?lang=en');
   await page.locator('#pins a.p-cube').waitFor();
   assert.equal(await page.locator('body').getAttribute('data-entry-role'),role);
   assert.equal(await page.locator('#lens').count(),0);
   assert.equal(await page.locator('#quickList a[href*="v5"]').count(),0);
   const verifyPlaques=async()=>{
     const r=await page.evaluate(()=>{
       const links=[...document.querySelectorAll('#pins a.pin')];
       const boxes=links.map(a=>{const b=a.querySelector('.pinPlaque').getBoundingClientRect();return {key:a.dataset.case,l:b.left,t:b.top,r:b.right,b:b.bottom}});
       const collisions=[];
       for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
          const a=boxes[i],b=boxes[j];
          if(Math.max(a.l,b.l)<Math.min(a.r,b.r)&&Math.max(a.t,b.t)<Math.min(a.b,b.b))collisions.push(a.key+'/'+b.key)
       }
       return {noLeaders:links.every(a=>['none','normal'].includes(getComputedStyle(a,'::before').content)&&['none','normal'].includes(getComputedStyle(a,'::after').content)),collisions,oneFocus:links.every(a=>a.tabIndex===0&&!a.querySelector('[tabindex],a,button')),pointerInert:links.every(a=>getComputedStyle(a).pointerEvents==='none'&&getComputedStyle(a.querySelector('.pinPlaque')).pointerEvents==='auto')}
     });
     assert.deepEqual(r,{noLeaders:true,collisions:[],oneFocus:true,pointerInert:true});
   };
   await verifyPlaques();
   await page.locator('.mast button[data-lng=zh]').click();await verifyPlaques();
   await page.locator('.mast button[data-lng=en]').click();await verifyPlaques();
   for(const [key,[sx,sy]] of Object.entries(pts)){
     // Begin with *rendered image coordinates*, not the link bounds, so a
     // misplaced hit path cannot make this test pass by reporting its own center.
     await page.locator('#pins').scrollIntoViewIfNeeded();
     const im=await page.locator('.scene img').boundingBox();
     const x=im.x+im.width*sx/1672,y=im.y+im.height*sy/941;
     const target=await page.evaluate(([px,py])=>{const n=document.elementFromPoint(px,py);return [n?.tagName.toLowerCase(),n?.closest('a')?.dataset.case]},[x,y]);
     assert.equal(target[1],key,width+' '+key+' actual picture hit');
     // At the narrowest widths a caption's *transparent* 44px target can cover the
     // middle icon. This second, higher point must hit the actual SVG facade.
     const [rx,ry]=roof[key];const facade=await page.evaluate(([px,py])=>{const t=document.elementFromPoint(px,py);return [t?.tagName.toLowerCase(),t?.closest('a')?.dataset.case]},[im.x+im.width*rx/1672,im.y+im.height*ry/941]);
     assert.deepEqual(facade,['path',key],width+' '+key+' roof hit');
     if(touch)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
     assert.equal(await page.locator('#case').evaluate(e=>e.open),true);
     assert.equal(new URL(page.url()).hash,'#'+key);
     assert.equal(new URL(page.url()).searchParams.get('lang'),'en');
     await page.locator('#close').click();await page.locator('#case').waitFor({state:'hidden'});
     assert.equal(await page.evaluate(()=>document.activeElement?.dataset.case),key);
     const link=page.locator('#pins a.p-'+key);
     await link.locator('.pinPlaque').click();
     await page.locator('#case[open]').waitFor();
     assert.equal(new URL(page.url()).hash,'#'+key);
     await page.locator('#close').click();await page.locator('#case').waitFor({state:'hidden'});
     await link.focus();await page.keyboard.press('Enter');await page.locator('#case[open]').waitFor();
     await page.keyboard.press('Escape');await page.locator('#case').waitFor({state:'hidden'});
   }
   assert.equal(await page.locator('#pins a[href]').count(),7);console.log('PASS',role,width+'px',touch?'touch':'mouse','7 icons, Enter/Escape and focus return');
   await ctx.close();
  }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
