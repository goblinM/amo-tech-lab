# AmoLabs · The Night Atlas · V13 · 独立岗位作品集 / Independent role portfolios

## 两个可直接投递的地址

| 投递岗位 | 独立入口 | 案例链接示例 |
| --- | --- | --- |
| AI 产品经理 | `/product/` | `/product/?lang=zh#ticket` |
| AI 应用工程师 | `/engineering/` | `/engineering/?lang=en#ci` |

分别进入对应网址，就是已经确定岗位的完整作品集。无需选择岗位；两版的招聘入口、简介、首页推荐、项目顺序、项目摘要、技能优先级、页脚以及中英文页面标题／元信息分别对应岗位。保留相同的七馆建筑、V12 铭牌、建筑点击、翻片、视频与其他项目互动和真实证据。两个版本不显示切岗按钮，也不提供旧版对照入口。根目录 `/` 是单独的轻量作品集目录，可供作者选取投递链接。旧根链接 `/#product/ticket`、`/#engineering/ci` 等会保留语言与其它查询参数，并无感迁移到相应新路径。

## 本地部署与构建

- 直接发布整个 `dist/` 文件夹到支持静态目录索引的站点；保持 `product/index.html`、`engineering/index.html` 及其他共享脚本、资源层级。标准静态文件服务通常会自动将无斜杠的目录地址重定向至带斜杠地址。即使服务直接返回目录索引，资源相对于站点根的正确父级路径解析。
- `python3 build-entrypoints.py` 从 `templates/` 生成根目录及两个角色入口的 HTML；无需打包框架，不复制沉重媒体。可直接双击各自 `index.html` 查看（受本地浏览器媒体与 history API 规则限制）。
- URL 中 `?lang=en` 可直接分享英文版，`?lang=zh` 为中文版。打开具体案例可用 `#ci` 等后缀，同一角色页面刷新与返回保留角色及语言。角色由入口页锁定，不从 URL hash 或 query 切换。
- V5 原比较版保留在归档路径，但两份招聘页面与根目录均不链接它。V12 原版目录保持不变。

## 检查

`node verify.mjs` (646), `node verify-languages.mjs` (1,771), `python3 verify-v13.py` (2,890 with V12 adjacent; 2,885 standalone), `node verify-entrypoints.mjs` (2,071). 路由测试执行实际路由解析与旧链接迁移逻辑，逐页验证不同元信息、角色锁定、所有七案的直接链接和刷新、语言与其他参数保存，并解析有斜杠／无斜杠／index.html 静态资源路径。既有图片哈希、实际证明媒体、建筑互动轮廓和 V12 铭牌坐标均比对保持。静态布局与行为模型不能取代真实浏览器／设备实测。可在本地 Chromium 环境运行 `verify-browser.cjs` 做实际点击复测。

---
Previous release history:
## V12 · 建筑铭牌 / Integrated nameplates

删除 V11 地标标签下方的短斜线、发光圆点，包括选中和窄屏状态。七块名称牌改为贴合其建筑前部底座的纤细横向铭牌；中英文与窄屏定位分别留出空间，不遮挡附近其他馆。原画、七栋建筑的交互轮廓、项目资料、播放内容、角色视角与语言切换保持不变。建筑、馆内图案和铭牌仍可直接打开对应项目，并保留单一键盘焦点、轮廓高亮和返回原位置。

The anchor's transparent 44px layout box no longer intercepts pointers. The visible plaque and the existing building silhouette form the actual single-link click surface. This prevents invisible link padding from stealing a neighboring building's click. No new focus stops, continuous animation or network dependencies.

Validation: `node verify.mjs` (646), `node verify-languages.mjs` (1,765), `python3 verify-v12.py` (2,881 with V11 adjacent; 2,878 standalone). The V12 test suite also checks conservative glyph metrics and each plaque against all six neighboring building masks at sixteen rendered widths from 305px to 1672px and in both languages. Its bounds are intentionally conservative; they are not screenshots or device tests. The optional Playwright smoke script verifies actual clicks and keyboard operation when a Chromium installation and local HTTP server are available.

---
Previous release history:
## V11 · 科技建筑可直接点选 / Interactive architecture

点击任何一栋馆的屋顶、玻璃立面或馆内图案，就像点同名标签一样，直接打开该项目的产品／工程案例。每一馆只有一个原生链接与一个 Tab 焦点；鼠标悬停或键盘聚焦用细线沿建筑外形描边。空地、江面及馆与馆之间的间隔不会跳页。首页仍保留中文／EN、角色选择、作品目录、返回原位置和滚动查看技能。

Seven custom facade silhouettes are registered to the 1672×941 illustration in source-pixel space. CSS container-relative offsets provide exact alignment through desktop resizing and mobile cropping, without per-frame pointer tracking or extra focus stops. The new graphite/glass map is 202,772 bytes in WebP. No project proof images, Wati media, role narratives, comparison routes or case demos were modified.

Run from this folder: `node verify.mjs` (646), `node verify-languages.mjs` (1,765), `python3 verify-v11.py` (635 with V10 adjacent; 633 standalone). The last suite requires Pillow, lxml, svgpathtools and a CJK font. It samples each icon and each side of its facade at twelve viewport widths and checks that adjacent buildings never share a hit surface. Geometry and width-budget checks complement, but do not substitute for, browser/real-device tests.

Optional real-browser regression: serve `dist/` locally, then run `ATLAS_URL=http://127.0.0.1:5173 node verify-browser.cjs` with Playwright and Chromium installed. Each test clicks the coordinate of the pictured project icon (not its label or DOM link), checks the opened route, then runs Enter/Escape and verifies focus restoration. Includes 1366px mouse, 390px and 320px touch-emulation viewports.

---
Previous release history:
## V10 · 克制的导航与首尔夜色 / A quieter atlas

顶部保留中文 / EN、作品目录和岗位选择。去除大胶囊、边框与实心选中底色；当前语言用细线和字重标记。手机单行排列，窄屏目录只显示列表图标，英文岗位使用短标签（点开仍是完整名称）；纯文字链接、选择器、语言按钮均保留不小于 44px 的操作高度。案例内语言和返回入口同步收小。地图用松树、苔石、江面和暖色窗光取代成片粉色花木，没有加入滤镜动画或新动效。

The seven landmarks, real project media, case layouts and interactions remain unchanged. The new 1672×941 illustrated map is a 270,556-byte WebP; the old asset was 355,320 bytes. Only the main map asset, navigation markup and CSS changed in the shipped site.

Validation: `node verify.mjs` (646), `node verify-languages.mjs` (1,765), `python3 verify-v10.py` (76 with the V9 checkout adjacent, 74 otherwise). Targeted checks cover accessible states, transparent hit areas, 320–650px font-metric budgets, image/landmark properties and preservation of the other assets. Font-metric tests do not replace visual QA in browsers or on hardware.

## V9 · 中英切换 / Language routes

- 投递链接 / Recruiting links: `?lang=zh#product`（中文产品）、`?lang=en#product` (English product)、`?lang=zh#engineering`（中文工程）、`?lang=en#engineering` (English engineering). 如需直接展示某个案例，保留角色后追加项目，例如 `?lang=en#engineering/ci`。
- 地图和案例页顶部都提供 **中文 / EN**。不注明 `lang` 时默认中文。切换不会刷新、重建页面或加历史记录；保留案例、已翻卡面、CI 当前节点、游戏波次及沙盒状态。
- Seven cases, both recruiter perspectives, Skills, text alternatives, interactive exhibits and the Korean game's translated prompts are bilingual. Korean answer words and original studio / simulator / sandbox media are deliberately not altered. Earlier `v5/` is archived in Chinese.
- 本地运行 / Run: serve `dist/` over HTTP. No translation service, cookies, analytics, remote fonts or new runtime dependency.
- 回归命令 / Tests: `node verify.mjs` (646 baseline assertions); `node verify-languages.mjs` (bilingual copy, generated DOM strings, CI graph and display states, exact Chinese restoration, query/hash/history preservation). These behavioral checks do not substitute for visual review or actual WeChat testing.
- 翻译维护 / Maintaining translations: edit the authored Chinese first and update the corresponding phrase in `case-en.js`, `interactive-en.js` or `interface-en.js`. Run both suites. `locale.js` translates only presentation text, not IDs or event handlers.

V7 夜行地图的策展改版：进入首尔夜景地图，点地标直接展开项目；关闭后回到原滚动位置。无滚动劫持、强制长镜头、WebGL、循环动画或自动播放视频。未操作正式域名。保留 V5 对照页的原设计，仅同步 AMo 署名。

## 路线
- 产品入口：`#product`；工程入口：`#engineering`。摘要、导览顺序和技能证据按岗位变化。右上目录为键盘/快速访问入口；页面下方就是 Skills，每项都连回实际案例。
- 七个项目直达：在岗位后加 `/game`（举碗接韩语词）、`/cube`（学习网站）、`/report`、`/ci` 、`/wati`、`/ticket`（工单协同平台）或 `/atp`（测试自动化平台）。保留 V5 的原项目 hash。目录中的 `v5/` 对应随部署打包的旧版本。
- 一次点击开案；摘要默认可读，翻面只补充判断与职责。关闭、Escape 和浏览器后退均支持。素材大图独立可关，不退出项目。
- 微信小游戏有三波五卡微试玩（点卡或拖动举碗人松开；方向键切换词卡、Enter 接词），示范不会向游戏账号写入。配套真实游戏代码输出的地图、词雨、护照、回看、我的五屏。网站实拍与小游戏分开。
- Wati 20 秒录像按需加载，0、4.2、11.8 秒位置可回放；缺链接分支是独立沙盒示例。CI 完整 19 节点、21 边，三条问题路径可查。企业报表使用真实确认的制作时长，不展示私有报表。

## 本地验证
静态托管 dist/，或直接以同目录打开 dist/index.html。Node + Python3/lxml 可运行 `node verify.mjs`。测试覆盖两种岗位、所有项目内容与证据引用、五卡反馈、CI 结构、典型屏宽标签范围及减少动画；不是手机实测或帧率报告。

## V7 · 基于 UI/UX Pro Max 的定向审查
- V6 将两项企业平台经验排除在独立项目之外；V7 将它们加入地图、角色目录、深链接和 Skills。产品视角推荐工单协同；工程视角将两项放入前三个项目。
- V6 部分地图按钮在手机上仅 31px 高；V7 地标不少于 44×44px，窄屏使用简短标签，完整项目名可通过目录和无障碍名称读取。
- V6 小屏会隐藏目录文字；为图标按钮提供显式可访问名称。弹层关停增加重入保护。示意图支持点击与键盘操作，状态用文字表达，不依赖颜色。
- 新项目比较的是架构与业务状态，不是公司后台截图。未联网模拟、无任何企业数据、无需额外播放器或渲染库。
- 参照项目 README 与官方 SKILL.md 中的交互、对比度、返回可预测、快速连续操作和减少动态效果指导。未安装第三方包或运行仓库脚本。

## V8 · 把作品从标签改成展品
- 新绘一张七馆夜景：书与韩语键盘、对话气泡、两端流转工单、放大镜诊断、报表账册、隔离测试装置、举碗接词小馆。每个地标均有归属，不再把两个新项目挤进旧的五馆背景。
- 开场分成署名与岗位、中文主张、具体经历。左下展签随视角默认推荐工单或 CI；指针/键盘经过地标会换成相应证据缩略预览。触屏不要求悬停，点地标/目录/展签均直接开案。
- 案例先看项目名、职责和主要结论。桌面上演示与文字并置；手机在标题后先见演示，再看两行摘要；翻面仍是项目判断。数据与项目可验证边界未更改。
- 窄屏导语在地图上方，裁掉约 23.5% 的左侧留白；地标保持 44px 触达区，桌面双列和触屏均无新循环、重型依赖、自动播放或滚动监听。
