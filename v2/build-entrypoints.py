"""Generate two locked-role pages from one tracked template, and a neutral directory."""
from pathlib import Path
from html import escape
root=Path(__file__).resolve().parent
dist=root/'dist'
roles={
 'product':{
  'roleLabel':'AI 产品经理',
  'title':'AmoLabs · AMo | AI 产品经理作品集',
  'description':'AMo 的 AI 产品经理作品集：从工单协同、研发报表到 AI 交互和韩语学习产品，呈现真实需求、产品判断与交付结果。',
  'byline':'AMo · AI 产品经理作品集',
  'headline':'<span>把断开的流程，</span><span>接起来。</span>',
  'intro':'我把客服工单和研发进度接在一起，也把自己「听懂韩语却拼不对」的问题做成了学习产品。',
  'footer':'AMo · AI 产品经理作品集', 'first':'ticket'},
 'engineering':{
  'roleLabel':'AI 应用工程师',
  'title':'AmoLabs · AMo | AI 应用工程师作品集',
  'description':'AMo 的 AI 应用工程师作品集：六年多 Python 平台开发经验；通过 CI 日志诊断、跨系统集成、自动化测试和 AI 应用案例呈现工程实现与验证。',
  'byline':'AMo · AI 应用工程师作品集',
  'headline':'<span>让 AI 的判断，</span><span>有据可查。</span>',
  'intro':'我用 Python 做了六年多的平台开发。沿着一次构建失败，可以看到日志、检索和工具调用怎样支持诊断。',
  'footer':'AMo · AI 应用工程师作品集', 'first':'ci'}
}
template=(root/'templates/portfolio.html').read_text()
for role,meta in roles.items():
    page=template
    for key,value in {'role':role,**meta}.items():
        page=page.replace('{{'+key+'}}', value if key=='headline' else escape(value,quote=True))
    assert '{{' not in page
    (dist/role).mkdir(exist_ok=True)
    (dist/role/'index.html').write_text(page)
(dist/'index.html').write_text((root/'templates/directory.html').read_text())
