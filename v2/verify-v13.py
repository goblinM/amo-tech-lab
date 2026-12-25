"""Offline visual contracts (not browser screenshots). Run from any working directory."""
from pathlib import Path
from hashlib import sha256
from PIL import Image,ImageFont,ImageStat
from lxml import html
import re,sys
root=Path(__file__).resolve().parent
site=root/'dist'

css=(site/'style.css').read_text().split('/* V10 · editorial navigation.',1)[1]
suites={}
def ck(group,ok,msg):
    assert ok, msg
    suites[group]=suites.get(group,0)+1
def h(p): return sha256(p.read_bytes()).digest()
def tokens(s):return re.sub(r'\s+','',s)
flat=tokens(css)
for role,label,other in [('product','AI 产品经理','AI 应用工程师'),('engineering','AI 应用工程师','AI 产品经理')]:
    dom=html.parse(str(site/role/'index.html'))
    for view,scope in [('mast','//header'),('case','//*[@class="sheetbar"]')]:
        groups=dom.xpath(scope+'//*[@data-language-switch]')
        ck('state & semantics',len(groups)==1 and groups[0].get('role')=='group',view)
        buttons=groups[0].xpath('button')
        ck('state & semantics',[(b.get('data-lng'),b.get('aria-pressed')) for b in buttons]==[('zh','true'),('en','false')],view)
        ck('state & semantics',all(b.get('aria-label') and b.get('lang') for b in buttons),view)
    ck('state & semantics',dom.xpath('string(//*[@id="quick"]/summary/@aria-label)')=='作品目录','index accessible without its visible text')
    ck('state & semantics',dom.xpath('string(//*[@id="home"]/@aria-label)')=='AmoLabs','compressed mark has a name')
    ck('state & semantics',dom.xpath('//body/@data-entry-role')==[role],'role fixed at entry')
    ck('state & semantics',not dom.xpath('//select|//*[@id="lens" or contains(@class,"narrowLens")]'),'no role switch on either role page')
    ck('state & semantics',other not in dom.xpath('string(//body)'),'no other target role in static recruiter content')
    ck('state & semantics',label in dom.xpath('string(//*[@id="authorLine"])') and label in dom.xpath('string(//footer)'),'role-specific body and footer')
    ck('state & semantics',label in dom.xpath('string(//title)') and label in dom.xpath('string(//meta[@name="description"]/@content)'),'role-specific title and meta')
    ck('state & semantics',not dom.xpath('//a[contains(@href,"v5")]'),'no comparison link')
for label,fragment in {
    'unboxed group':'gap:0;padding:0;border:0;border-radius:0;background:transparent;',
    'invisible touch targets':'inline-size:44px;min-width:44px;min-height:44px;',
    'translucent-free selection':'.languagebutton[aria-pressed=true]{background:transparent;',
    'selection beyond color':'.languagebutton[aria-pressed=true]::after{content:"";',
    'mobile toolbar':'.mast,.mast.headtools{display:flex;align-items:center}',
    'mobile icon-only menu':'.headtoolssummaryspan{display:none!important}',
    'menu row height':'min-height:44px}#quickLista:hover',
    'compact case':'min-height:48px;padding-block:.12rem;',
    'focus ring':'outline-offset:-2px;outline-color:#afdcdf'
}.items():
    ck('presentation contract',tokens(fragment) in flat,label)
# With the smallest header, check all four real compact labels at each logical width,
# based on font metrics plus full-size touch targets and an actual scrollbar allowance.
fontpaths=[Path('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'),
           Path('/System/Library/Fonts/PingFang.ttc')]
fp=next((p for p in fontpaths if p.exists()),None)
if fp is None: raise SystemExit('Set up Noto Sans CJK or PingFang for width-budget checks')
def measure(s,px):return ImageFont.truetype(str(fp),px).getlength(s)
# Both role pages now have the same narrow toolbar, with the competing
# role selector removed. Keep the prior language/index touch-target budgets.
for width in (320,360,375,390,412,430,470,500,550,551,560,600,650):
    gutter=min(21.6,max(11.2,.0325*width))
    brand=(28 if width<=340 else measure('AMOLABS',11)+.112*11*7) if width<=550 else measure('AMOLABS',11)+11+.14*11*7+31
    for menu in ('作品目录','Project index'):
        item=44 if width<=550 else max(44,measure(menu,13)+14+7)
        ck('locked toolbar width budgets',brand+88+item+21+2*gutter<=width-15,f'{width} {menu} fits')
directory=html.parse(str(site/'index.html'))
parts=directory.xpath('//h1/span/@data-zh')
ck('directory heading',parts==['真实的项目，','两种专业叙事。'],'intentional heading breaks')
ck('directory heading','html[lang=zh-CN].dirIntroh1>span{white-space:nowrap}' in flat,'no isolated final character')
for width in (305,320,360,390,620,1366):
    available=min(width,1120)-2*min(64,max(16,.05*width))
    font= min(62.4,max(32,.05*width))
    ck('directory heading',max(measure(s,int(font+1)) for s in parts)<=available,'whole Chinese phrase fits at '+str(width))
art=site/'assets/journey.webp' 
with Image.open(art) as im:
    ck('art',im.format=='WEBP' and im.size==(1672,941),'same canvas and optimized format')
    ck('art',art.stat().st_size<355320,'no increased transfer from V9 scene')
    # Left copy area stays dark/even, while each pavilion still supplies visible light and detail.
    left=ImageStat.Stat(im.convert('L').crop((8,140,400,750))).mean[0]
    ck('art',left<45,'low-value negative space for role story')
    P={'ticket':(.598,.439),'atp':(.817,.62),'cube':(.444,.275),'wati':(.757,.265),'ci':(.890,.41),'report':(.403,.585),'game':(.65,.779)}
    for key,(x,y) in P.items():
        ix,iy=int(im.width*x),int(im.height*y)
        patch=im.convert('L').crop((ix-38,iy-29,ix+39,iy+30))
        ck('art',ImageStat.Stat(patch).stddev[0]>18 and patch.getextrema()[1]>125,'visible landmark '+key)

# Trace seven actual facades in the same illustration pixel coordinates.
# Render shapes to source masks at high enough resolution to sample roofs, interiors
# and negative space without treating an entire bounding rectangle as clickable.
from svgpathtools import parse_path
from PIL import ImageDraw
js=(site/'app.js').read_text()
raw=re.search(r'const silhouettes=\{(.*?)\};',js,re.S).group(1)
paths=dict(re.findall(r"^ (\w+):'([^']+)'",raw,re.M))
inside={
  'cube':[(735,279),(560,241),(891,312)], 'wati':[(1273,246),(1144,205),(1423,290)],
  'ticket':[(1002,416),(861,390),(1141,449)],'ci':[(1509,391),(1367,414),(1569,443)],
  'report':[(649,553),(521,511),(802,599)],'atp':[(1402,566),(1200,539),(1555,599)],
  'game':[(1110,738),(880,698),(1348,784)]}
outside=[(180,289),(1200,33),(1026,210),(945,267),(1244,390),(878,578),(1044,591),(784,761)]
ck('geometry',set(paths)==set(inside),'all seven buildings mapped')
coverage=Image.new('1',(1672,941))
from PIL import ImageChops
masks={}
for key,definition in paths.items():
    path=parse_path(definition)
    poly=[path.point(j/480) for j in range(481)]
    mask=Image.new('1',coverage.size); ImageDraw.Draw(mask).polygon([(p.real,p.imag) for p in poly],fill=1)
    ck('geometry',not ImageChops.logical_and(coverage,mask).getbbox(),'no intersection: '+key)
    coverage=ImageChops.logical_or(coverage,mask); masks[key]=mask
    for pt in inside[key]: ck('geometry',mask.getpixel(pt),key+str(pt))
for pt in outside: ck('geometry',not coverage.getpixel(pt),'unclaimed navigation or background point: '+str(pt))
# Actual offsets are generated per link and consumed in container-relative units.
for contract in ['preserveAspectRatio="none"', 'focusable="false"', 'aria-hidden="true"', "buildingShape(key,x,y,mx,my)", "(-mx-30.72)", "(-my)", "(-x)", "(-y)"]:
    ck('mapping contracts',contract in js,contract)
for contract in ['.pins{container-type:size}', 'pointer-events:fill', 'pointer-events:none', 'width:100cqw;height:100cqh','left:calc(50% + var(--ox))', 'top:calc(50% + var(--oy))','left:calc(50% + var(--omx))','top:calc(50% + var(--omy))','width:130.72cqw', '.pin:focus-visible .buildingTrace path']:
    ck('mapping contracts',tokens(contract) in flat,contract)
pos=lambda name:{key:(float(x),float(y)) for key,x,y in re.findall(r'(\w+):\[([\d.]+),([\d.]+)\]',re.search(r'const '+name+r'=\{(.+?)\}',js).group(1))}
for W in (305,320,360,390,460,601,768,900,901,1024,1366,1672):
    m=W<=900;H=W/(1.36 if m else 1672/941)
    scale=1.3072 if m else 1
    crop=-.3072 if m else 0
    points=pos('mobilePos' if m else 'pos')
    for key,samples in inside.items():
        x0,y0=points[key]
        # The link is centred at its label and its SVG restarts at the photo's origin.
        sx=(x0/100+(crop-x0/100))*W; sy=(y0/100-y0/100)*H
        for x,y in samples:
            xx=sx+x/1672*W*scale;yy=sy+y/941*H
            ck('desktop/mobile samples',0<xx<W and 0<yy<H,f'{W} {key} visible')
            # Inverse-map the event through the actual art crop, then resolve every path.
            px=round((xx/W-crop)*1672/scale);py=round(yy/H*941)
            targets=[k for k,mask in masks.items() if mask.getpixel((px,py))]
            ck('desktop/mobile samples',targets==[key],f'{W} {key} uniquely mapped')

# Model the actual *visible/tappable* nameplate, not the pointer-inert 44px
# layout box. Budget both authored languages with 7% safety above regular glyphs.
labels_zh={'ticket':('工单协同','工单协同'),'atp':('测试自动化','测试自动化'),'cube':('CubeKorean','韩语网站'),'wati':('Wati 工作流','Wati'),'ci':('CI 日志诊断','CI 诊断'),'report':('研发报表','研发报表'),'game':('韩语词雨','接词游戏')}
labels_en={'ticket':('Ticket Hub','Ticket Hub'),'atp':('QA Lab','QA Lab'),'cube':('CubeKorean','CubeKorean'),'wati':('Wati','Wati'),'ci':('CI Diagnosis','CI Diagnosis'),'report':('R&D Report','R&D Report'),'game':('Korean Game','Korean Game')}
for contract in ['pointer-events:none;padding:0;gap:0;outline:none','pointer-events:auto;cursor:pointer','pinPlaque','outline:2px solid #b9f1f5']:
    ck('plaque structure',tokens(contract) in flat,contract)
ck('plaque structure',not re.search(r'\.pin(?:\[data-lit="true"\])?:(?:before|after)\{', (site/'style.css').read_text()),'all seven leader strokes and dots removed, including selected/mobile rules')
for W in (305,320,345,360,375,390,412,430,460,600,768,900,901,1024,1366,1672):
    m=W<=900; H=W/(1.36 if m else 1672/941); scale=1.3072 if m else 1; crop=-.3072 if m else 0
    fontpx=min(13.12,max(10.88,W*.03)) if m else min(15.04,max(11.68,W*.0102))
    coords=pos('mobilePos' if m else 'pos')
    for lang,labels in [('zh',labels_zh),('en',labels_en)]:
        boxes={}
        for key,(x,y) in coords.items():
            label=labels[key][int(m)]
            # ceil the width to the next full-font metric, covering fallback-font and
            # bold-text variation; use actual padding, border, icon and gap dimensions.
            import math
            txt=measure(label,math.ceil(fontpx))*1.07
            w=txt+(9.6+2 if m else 15.36+2+16+5.12)
            ph=max(16 if not m else 0,fontpx*1.14)+5.76+2
            px=x*W/100;py=y*H/100
            left,top,right,bottom=px-w/2,py-ph/2,px+w/2,py+ph/2
            ck('bilingual plaque budgets',0<=left<right<=W and 0<=top<bottom<=H,f'{W}px {lang} {key} within scene')
            boxes[key]=(left,top,right,bottom)
            # Conservative pixel rectangle; compare against all six unrelated buildings.
            source_box=(math.floor((left/W-crop)*1672/scale),math.floor(top/H*941),math.ceil((right/W-crop)*1672/scale),math.ceil(bottom/H*941))
            for other,mask in masks.items():
                if other!=key:
                    ck('bilingual plaque budgets',not mask.crop(source_box).getbbox(),f'{W}px {lang} {key} touches another facade {other}: {source_box}')
        for i,(key,rect) in enumerate(boxes.items()):
            for other,rb in list(boxes.items())[i+1:]:
                ck('bilingual plaque budgets',max(rect[0],rb[0])>=min(rect[2],rb[2]) or max(rect[1],rb[1])>=min(rect[3],rb[3]),f'{W}px {lang} {key}/{other} no overlap')
prior=root.parent/'amolabs-redesign-v12'/'dist'
if prior.is_dir():
    names={str(f.relative_to(site)) for f in site.rglob('*') if f.is_file()}
    expected={str(f.relative_to(prior)) for f in prior.rglob('*') if f.is_file()}
    ck('scope',names-expected=={'product/index.html','engineering/index.html','directory.js'} and not expected-names,'only intentional route entry assets added')
    changes=sorted(n for n in expected if h(site/n)!=h(prior/n))
    ck('scope',changes==['app.js','curation.js','index.html','interface-en.js','locale.js','style.css'],'only entry routing, locale metadata, neutral directory additions: '+str(changes))
    ck('scope',raw==re.search(r'const silhouettes=\{(.*?)\};',(prior/'app.js').read_text(),re.S).group(1),'all seven traced silhouettes byte-identical')
    for coords in ('pos','mobilePos'):
        pattern=r'const '+coords+r'=\{(.*?)\};'
        ck('scope',re.search(pattern,js).group(1)==re.search(pattern,(prior/'app.js').read_text()).group(1),'all V12 plaque centers byte-identical: '+coords)
print(f'{sum(suites.values())} V13 visual-contract checks passed: '+', '.join(f'{k} ({v})' for k,v in suites.items())+'. Simulated crop/geometry, not a device test.')
