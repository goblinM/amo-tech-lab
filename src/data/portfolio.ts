export type Language = 'en' | 'zh';
export type Localized = Record<Language, string>;
export type Project = {
  mission: string;
  title: Localized;
  subtitle: Localized;
  tags: Record<Language, string[]>;
  flow?: Record<Language, string[]>;
  terminal?: string[];
  details: Record<Language, string[]>;
  accent: 'purple' | 'cyan' | 'red';
  pet: string;
  quotes: Record<Language, string[]>;
};

export const metrics = [
  { value: { en: '6 Years', zh: '6 年' }, label: { en: 'Engineering Experience', zh: '研发工程经验' }, icon: 'briefcase' },
  { value: { en: '150+', zh: '150+' }, label: { en: 'Field-level Workflow Configurations', zh: '字段级流程配置' }, icon: 'zap' },
  { value: { en: '35% Faster', zh: '性能提升 35%' }, label: { en: 'API Performance', zh: '接口性能' }, icon: 'clock' },
];

export const heroPetQuotes: Record<Language,string[]> = {
  en: ['Pipeline green — keep moving!', 'Small steps, smarter workflows.', 'Amo Lab is online ✦', 'Ship it with confidence.'],
  zh: ['流水线全绿，继续冲！', '小步快跑，流程更聪明。', 'Amo 实验室已上线 ✦', '放心交付，稳稳上线。'],
};

export const projects: Project[] = [
  {
    mission: 'MISSION 01', pet: '/assets/mission-ticket.png', accent: 'purple',
    title: { en: 'Ticket Collaboration Platform', zh: '工单协同与 Workflow 平台' },
    quotes: { en: ['I keep every ticket in sync.', '150+ rules, zero panic.', 'Workflow closed-loop complete!'], zh: ['每张工单都同步到位。', '150+ 规则，也不慌。', '流程闭环完成！'] },
    subtitle: { en: 'Workflow automation across teams', zh: '跨团队工单流程自动化' },
    tags: {
      en: ['Low-code forms', 'Flask service', 'ONES integration', '150+ field configurations', 'Windows → Kubernetes migration', 'Smooth deployment and rollback'],
      zh: ['低代码表单', 'Flask 服务', 'ONES 集成', '150+ 字段级配置', 'Windows → Kubernetes 迁移', '平滑部署与回滚'],
    },
    flow: { en: ['Low-code Form', 'Flask Service', 'ONES Sync', 'Table Mapping', 'K8s Deploy'], zh: ['低代码表单', 'Flask 服务', 'ONES 同步', '主子表映射', 'K8s 部署'] },
    details: {
      en: ['Refactored a complex ticket workflow whose business rules were scattered and costly to extend.', 'Built Flask services for form submission, field mapping, rule orchestration, aggregation and status write-back.', 'Abstracted parent-child forms, SLA, auto-acceptance and derived tickets into configurable models.', 'Delivered 150+ field-level configurations and closed the ONES-DingTalk workflow loop through webhooks.'],
      zh: ['重构规则分散、扩展成本高的复杂工单协同流程。', '基于 Flask 实现表单提交、字段映射、规则编排、数据聚合与状态回写。', '将主子表、SLA、自动验收和衍生单抽象为配置化模型。', '沉淀 150+ 字段级配置，并通过 Webhook 打通 ONES 与 DingTalk 流程闭环。'],
    },
  },
  {
    mission: 'MISSION 02', pet: '/assets/mission-metrics.png', accent: 'cyan',
    title: { en: 'Engineering Metrics Platform', zh: '研发数据量化与知识化平台' },
    quotes: { en: ['Let the data tell the story.', 'One metric, one definition.', 'Collect. Govern. Compute.'], zh: ['让数据自己说话。', '一个指标，一个口径。', '采集、治理、计算！'] },
    subtitle: { en: 'End-to-end engineering data governance', zh: '端到端研发数据治理' },
    tags: { en: ['Multi-source collection', 'Unified metric definitions'], zh: ['多源数据采集', '统一指标口径'] },
    flow: { en: ['Collect', 'Govern', 'Compute', 'Serve', 'Gate & Deploy'], zh: ['多源采集', '口径治理', '异步计算', '指标服务', '质量门禁与部署'] },
    details: {
      en: ['Built product, iteration, ticket and Sonar views for delivery progress and quality analysis.', 'Handled multi-source collection, cleaning, structured storage and aggregation queries.', 'Aligned cross-system relationships, metric definitions and API display requirements.', 'Improved the consistency and usability of engineering metrics for management decisions.'],
      zh: ['搭建产品、迭代、工单和 Sonar 多维统计视图，支撑研发进度与质量分析。', '负责多源数据采集、清洗、结构化入库与聚合查询。', '统一跨系统数据关系、指标口径和接口展示要求。', '提升研发指标的一致性、可用性和管理决策支撑能力。'],
    },
  },
  {
    mission: 'MISSION 03', pet: '/assets/mission-ai.png', accent: 'red',
    title: { en: 'AI CI Failure Analyzer', zh: 'AI CI 日志分析 Agent' },
    quotes: { en: ['I found the root cause!', 'RAG before guessing.', 'Suggested fix generated ✓'], zh: ['找到根因啦！', '先检索，再回答。', '修复建议已生成 ✓'] },
    subtitle: { en: 'Root-cause assistance with RAG', zh: '基于 RAG 的 CI 失败智能诊断' },
    tags: { en: ['Pipeline #2481', 'dependency_missing', 'Suggested fix generated ✓'], zh: ['流水线 #2481', '依赖缺失', '修复建议已生成 ✓'] },
    flow: { en: ['CI Log', 'Error Extract', 'RAG Retrieve', 'Tool Context', 'LLM Analysis', 'Diagnosis'], zh: ['CI 日志', '错误提取', 'RAG 检索', '工具上下文', 'LLM 分析', '问题诊断'] },
    terminal: ['> Analyzing pipeline #2481...', '> Error detected: dependency_missing', '> Retrieving related cases...', '> Suggested fix generated ✓'],
    details: {
      en: ['Designed a CI failure analysis service for failure classification, root-cause summaries and actionable suggestions.', 'Built a RAG pipeline with SentenceTransformer embeddings and FAISS top-k retrieval.', 'Injected pipeline stages, job context and historical failures through Tool Context.', 'Validated structured LLM fields with Pydantic and returned traceable knowledge-base references.'],
      zh: ['设计 CI 失败日志智能诊断服务，支持错误分类、原因分析和可执行排查建议。', '使用 SentenceTransformer 与 FAISS 构建 Top-K 语义检索链路。', '通过 Tool Context 注入 Pipeline 阶段、Job 上下文和历史失败记录。', '使用 Pydantic 校验结构化输出，并返回可追溯的知识库引用。'],
    },
  },
];

export const skillGroups = [
  { title: { en: 'Python Core', zh: 'Python 核心' }, level: { en: 'Production Experience', zh: '生产实践' }, skills: ['Python', 'Flask', 'Django', 'FastAPI'] },
  { title: { en: 'DevOps Station', zh: 'DevOps 工程站' }, level: { en: 'Production Experience', zh: '生产实践' }, skills: ['GitLab CI', 'Docker', 'Nginx', 'SonarQube'] },
  { title: { en: 'Data Services', zh: '数据与中间件' }, level: { en: 'Production Experience', zh: '生产实践' }, skills: ['MySQL', 'Redis', 'Celery', 'Data Modeling'] },
  { title: { en: 'AI Workshop', zh: 'AI Agent 工作坊' }, level: { en: 'Project Experience', zh: '项目实践' }, skills: ['RAG', 'FAISS', 'Tool Calling', 'Embedding'] },
  { title: { en: 'Observability Center', zh: '可观测中心' }, level: { en: 'Project Experience', zh: '项目实践' }, skills: ['Grafana', 'Log Analysis', 'Trace ID'] },
];

export const experience = [
  {
    company: { en: 'Shenzhen Authine Technology Co., Ltd.', zh: '深圳奥哲科技股份有限公司' },
    role: { en: 'DevOps / Python Backend Developer', zh: 'DevOps 开发工程师 / Python 后端开发' },
    period: '2022.04 — 2026.04',
    bullets: {
      en: ['Built internal workflow and developer-productivity services across API design, rule orchestration, data processing and operations.', 'Integrated H3, ONES and DingTalk to close the ticket creation, processing, notification, acceptance and status write-back loop.', 'Contributed to engineering metrics and GitLab CI, SonarQube and Docker toolchains for delivery stability and quality visibility.'],
      zh: ['负责内部流程系统与研发效能平台后端建设，覆盖接口设计、规则编排、数据处理、上线交付与维护。', '推进 H3、ONES、DingTalk 系统集成，打通工单创建、处理、通知、验收与状态回写链路。', '参与研发数据量化平台及 GitLab CI、SonarQube、Docker 工程链路建设，提升交付稳定性与质量可视化能力。'],
    },
  },
  {
    company: { en: 'Guangzhou Yifang Information Technology Co., Ltd.', zh: '广州易方信息科技股份有限公司' },
    role: { en: 'Python Developer', zh: 'Python 开发工程师' },
    period: '2019.05 — 2022.03',
    bullets: {
      en: ['Refactored the automated testing framework and centralized regression execution, improving regression efficiency by approximately 40%.', 'Automated packaging, signing and upload workflows, reducing manual operation errors by approximately 60%.', 'Developed and optimized Django backend APIs, improving interface performance by approximately 35%.'],
      zh: ['重构自动化测试框架并迁移至服务器统一执行，使回归效率提升约 40%。', '设计客户端构建发布自动化流程，串联打包、签名与上传，人工操作错误降低约 60%。', '参与 Django 后端接口开发并优化查询与服务逻辑，推动接口性能提升约 35%。'],
    },
  },
];
