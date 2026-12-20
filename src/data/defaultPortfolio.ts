import type { PortfolioData } from '../types/portfolio'
import { DEFAULT_ADMIN_HASH } from '../utils/security'

/**
 * 公开默认站点数据：
 * 严格遵循零隐私泄露原则——不包含手机号、微信号、个人邮箱明文或公开直链简历 PDF。
 * 私有联系信息与简历链接需在鉴权后的 Studio 后台开启 AES-GCM 加密保险箱后按需向面试官授权。
 */
export const defaultPortfolio: PortfolioData = {
  version: 2,
  updatedAt: '2026-12-20',
  security: {
    adminPasswordHash: DEFAULT_ADMIN_HASH,
  },
  privateVault: {
    enabled: false,
    salt: '',
    iv: '',
    ciphertext: '',
    hint: {
      zh: '请向李洋本人索取本次面试专属访问码',
      en: 'Request an interview passcode directly from Yang Li',
    },
  },
  profile: {
    name: { zh: '李洋', en: 'Yang Li' },
    monogram: 'YL',
    roleTitle: {
      zh: 'AI 产品与体验设计负责人 · Design Engineer',
      en: 'AI Product & Experience Lead · Design Engineer',
    },
    location: {
      zh: '中国 · 杭州（UTC+8 全球远程）',
      en: 'Hangzhou · Global Remote (UTC+8)',
    },
    availability: {
      zh: '开放产品/设计管理及 AI 体验架构顾问合作',
      en: 'Open to Leadership & AI Product Advisory',
    },
    heroHeadlineLine1: {
      zh: '重塑 AI 创作',
      en: 'SCULPTING AI',
    },
    heroHeadlineLine2: {
      zh: '空间与秩序。',
      en: 'EXPERIENCES.',
    },
    heroSubtext: {
      zh: '14 年产品体验与 15 人跨职能团队管理，香港理工大学信息管理硕士。将不确定的生成式模型，雕琢为企业级可靠生产力。',
      en: '14 years across product architecture and 15-person design leadership. PolyU MSc. Sculpting probabilistic AI models into dependable creative studios.',
    },
    heroImage: './images/hero-studio.jpg',
    manifesto: {
      zh: '真正的 AI 体验设计，不是在界面上堆砌参数与对话框，而是以精密的空间架构、可控的人机协作节点与代码级原型验证，把前沿模型能力转化为可规模化交付的真实业务增量。',
      en: 'True AI experience design is never about dumping prompts and parameters onto a screen. It turns frontier models into durable business leverage through spatial architecture, human checkpoints, and code-first prototyping.',
    },
    bio: {
      zh: '香港理工大学信息管理硕士（QS 世界第 50）。曾任 58 集团设计专家及 AI 中台与二手车产品体验负责人（管理 15 人团队，获公司突破奖）、新浪项目设计负责人、傲游浏览器 UI 设计师；现合伙创业 AI 多模态创作工作台。',
      en: 'MSc in Information Management, PolyU (QS #50). Former Principal Design Specialist & UX Lead at 58 Group (15-person team, Breakthrough Award), Project Design Lead at Sina, and UI Designer at Maxthon. Currently co-founding a multimodal AI creative studio.',
    },
    linkedin: 'https://www.linkedin.com/in/yang-li-702a0263',
    github: 'https://github.com/Livindesign',
  },
  metrics: [
    {
      id: 'm1',
      value: '12,786',
      label: {
        zh: '夸派 AI 累计活跃 · 17 业务 / 335 团队',
        en: 'Kuapai AI Active Users · 17 BUs / 335 Teams',
      },
      accent: true,
    },
    {
      id: 'm2',
      value: '120万+',
      label: {
        zh: '年度 AI 生成物料 · 年省外采 300 万+',
        en: 'Annual AI Assets · ¥3M+/yr External Savings',
      },
    },
    {
      id: 'm3',
      value: '64.3%',
      label: {
        zh: '二手车发布审核通过率（原 44.7%）',
        en: 'Listing Approval Rate (Up from 44.7%)',
      },
    },
    {
      id: 'm4',
      value: '14Y / 15P',
      label: {
        zh: '产品体验架构与跨职能带队资历',
        en: 'Years in Product UX · Direct Team Led',
      },
    },
  ],
  projects: [
    {
      id: 'kuapai-ai',
      year: '2023 — 2025',
      category: { zh: '企服 AI 创作中台', en: 'Enterprise AI Platform' },
      title: {
        zh: '夸派 AI：集团级多模态创作中台',
        en: 'Kuapai AI: Enterprise Multimodal Studio',
      },
      subtitle: {
        zh: '把复杂开源模型封装为一线运营与销售开箱即用的生产力引擎',
        en: 'Abstracting fragmented generative pipelines into an enterprise creative engine',
      },
      role: {
        zh: '58 集团 · AI 中台产品体验负责人 / 设计专家',
        en: '58 Group · AI Platform UX Lead & Principal Specialist',
      },
      summary: {
        zh: '主导夸派 AI 从传统作图工具向集团级 AI 创作中台 0→1 演进，全年完成 16 次版本升级，覆盖 17 个一级业务与 335 个团队，获公司「突破奖」。',
        en: 'Led Kuapai AI from legacy editor to enterprise AI platform across 16 releases, scaling to 17 business units, 335 teams, and earning the company Breakthrough Award.',
      },
      challenge: {
        zh: '集团多业务线长期依赖外部设计采买，成本高且视觉难统一；直接引入 Stable Diffusion / ComfyUI 对非技术运营和销售门槛极高，存在不会写 Prompt、局部细节畸变、找图慢、账号开通耗时长四大阻塞。',
        en: 'External visual procurement was expensive and inconsistent across 17 business units, while raw Stable Diffusion and ComfyUI workflows created steep barriers for non-technical operators.',
      },
      approach: {
        zh: '以“业务模板化 + 能力抽象化”重构产品体验：沉淀 62 个快捷模型与 97 个定制 LoRA，打通一键同款、局部重绘与新版在线画布；引入 1024 维向量搜图与自动打标；将 IDAAS 账号开通从 7 天开发排期压缩至 1 分钟批量处理。',
        en: 'Packaged 62 quick business models, 97 tuned LoRAs, ControlNet presets, and canvas inpainting into a unified interface; added 1024-dim vector search and compressed IDAAS onboarding from 7 days to 1 minute.',
      },
      outcome: {
        zh: '累计活跃 12,786 人（周均约 3,700 人次），年出图破 120 万张（单图半年 100 万+、SEO 单月 65 万+），审核通过率 95%，测算年省外采 300 万+，成为 UXD 首个面向业务计费的公共中台项目。',
        en: 'Reached 12,786 active users (~3,700 weekly), 1.2M+ annual assets, 95% moderation pass rate, and ¥3M+/yr estimated procurement savings as UXD’s first internally billable service.',
      },
      coverImage: './images/work-kuapai.jpg',
      galleryImages: ['./images/work-kuapai.jpg', './images/work-oa-system.jpg'],
      metrics: [
        { label: { zh: '累计活跃用户', en: 'Active Users' }, value: '12,786' },
        { label: { zh: '年度出图规模', en: 'Annual Assets' }, value: '120万+' },
        { label: { zh: '年省外采成本', en: 'Annual Savings' }, value: '¥300万+' },
        { label: { zh: '年度快跑迭代', en: '2024 Releases' }, value: '16 次' },
      ],
      tags: ['AI Workbench', 'ComfyUI / LoRA', 'Vector Search', 'Design System'],
      featured: true,
    },
    {
      id: 'ai-canvas-studio',
      year: '2025 — 至今',
      category: { zh: '空间画布 · Agent 工作流', en: 'Spatial Canvas · Agentic UX' },
      title: {
        zh: 'AI 短剧无限画布与 SKILL 编排台',
        en: 'Infinite Canvas & Agentic SKILL Studio',
      },
      subtitle: {
        zh: '打破线性对话框上下文断裂，用空间节点流驾驭多模态长链路创作',
        en: 'Replacing linear chat drop-offs with spatial node orchestration from script to video',
      },
      role: {
        zh: '合伙创业 · 产品设计负责人 / Design Engineer',
        en: 'Co-Founder · Product Design Lead & Design Engineer',
      },
      summary: {
        zh: '面向 AI 短剧与多模态内容团队，从 0 设计剧本拆解、角色设定、分镜编排到视听生成的无限画布，并用 AI Coding 直接交付可运行前端原型进行真机验证。',
        en: 'Architected an infinite-canvas workbench for multimodal short-drama pipelines—spanning script, character consistency, storyboards, and video—validated directly with live code prototypes.',
      },
      challenge: {
        zh: '线性对话式 AI 在长剧本、多角色、多镜头连续创作中极易丢失空间上下文，人物画风频繁漂移，创作者无法并行对比版本或对单一分镜做非破坏性局部重绘。',
        en: 'Linear chat UIs break spatial continuity across multi-scene scripts and recurring characters, causing visual drift and costly full-pass rework.',
      },
      approach: {
        zh: '构建无限画布节点流架构，支持多版本分支并行对比与局部微调；将生成拆解为阶段性 Agent SKILL 模块并设置人工确认检查点；建立剧本/图像/视频三模态验收标尺，以 AI Coding 提前跑通真实前端交互。',
        en: 'Built a spatial node-graph canvas with parallel version branching, composable Agent SKILL stages, human checkpoints, and multimodal evaluation rubrics prototyped in real code.',
      },
      outcome: {
        zh: '将“构想 → 可交互真机原型 → 创作者实测 → 架构定稿”的周期从数周压缩至数天，大幅降低多步骤创作操作负担，进入核心创作者内测阶段。',
        en: 'Collapsed concept-to-validated-prototype turnaround from weeks to days, cutting multi-shot friction and entering private creator beta.',
      },
      coverImage: './images/work-canvas.jpg',
      galleryImages: ['./images/work-canvas.jpg', './images/hero-studio.jpg'],
      metrics: [
        { label: { zh: '验证周期缩短', en: 'Validation Speed' }, value: 'Weeks → Days' },
        { label: { zh: '输出验收维度', en: 'Eval Dimensions' }, value: '3 大模态' },
        { label: { zh: '原型交付方式', en: 'Prototype Mode' }, value: 'Code-First' },
        { label: { zh: '产品阶段', en: 'Stage' }, value: '内测演进' },
      ],
      tags: ['Infinite Canvas', 'Agent SKILL', 'Multimodal Eval', 'AI Coding'],
      featured: true,
    },
    {
      id: 'usedcar-redesign',
      year: '2023 — 2024',
      category: { zh: '复杂交易链路重构', en: 'Marketplace Funnel Overhaul' },
      title: {
        zh: '58 二手车发布—审核全链路重构',
        en: '58 Used-Car Publish–Review Overhaul',
      },
      subtitle: {
        zh: '直面验真策略导致的转化断崖，以系统视角贯通发布减负与内容提质',
        en: 'Reversing a 40.8% conversion drop via Hick’s Law simplification and guided capture',
      },
      role: {
        zh: '58 集团 · 二手车与 AI 中台双线体验负责人',
        en: '58 Group · Used-Car & AI UX Lead',
      },
      summary: {
        zh: '针对验真策略上线后发布转化骤降 40.8% 的业务痛点，贯通“发布—展示—审核”系统重构，5 个版本灰度推进并沉淀 270+ 项体验优化落地。',
        en: 'After strict verification rules caused a 40.8% conversion drop, redesigned the full Publish–Display–Review funnel across 5 releases and 270+ shipped UX fixes.',
      },
      challenge: {
        zh: '入口层级模糊导致个人卖家流失，10 项必填表单步骤冗长，同时源头实拍照片与视频质量不达标，直接拉低平台审核通过率与买方信任。',
        en: 'Ambiguous entry hierarchy deterred sellers, a 10-step form increased abandonment, and inconsistent vehicle media depressed moderation pass rates.',
      },
      approach: {
        zh: '运用格式塔分层重塑发布入口，减少阻拦弹窗；基于席克定律合并表单，直接削减 4 步必填操作；在拍摄环节引入多角度取景与视频上传引导，并沉淀通用发布选择器组件供多业务复用。',
        en: 'Clarified entry architecture via Gestalt grouping, eliminated 4 of 10 form steps under Hick’s Law, added guided photo/video capture, and extracted reusable picker components.',
      },
      outcome: {
        zh: '连续 5 个版本灰度验证：普通卖车点击 +15.5%，发布审核通过率由 44.7% 升至 64.3%，有效车源 +21.6%，含视频帖子 +19.95%，选择器组件复用至 3 条业务线。',
        en: 'Across v9.8–v10.1 rollouts: +15.5% listing clicks, approval rate rose 44.7% to 64.3%, valid listings +21.6%, video listings +19.95%, and shared components adopted by 3 BUs.',
      },
      coverImage: './images/work-usedcar.jpg',
      galleryImages: ['./images/work-usedcar.jpg'],
      metrics: [
        { label: { zh: '审核通过率跃升', en: 'Approval Uplift' }, value: '44.7% → 64.3%' },
        { label: { zh: '有效车源增长', en: 'Valid Inventory' }, value: '+21.6%' },
        { label: { zh: '含视频帖子提升', en: 'Video Listings' }, value: '+19.95%' },
        { label: { zh: '体验优化落地', en: 'Shipped Fixes' }, value: '270+ 项' },
      ],
      tags: ['Marketplace UX', 'Conversion Design', 'Reusable Components'],
      featured: true,
    },
    {
      id: 'oa-ai-governance',
      year: '2024',
      category: { zh: 'B 端中台 · 架构与 PRD', en: 'Enterprise Governance · PRD' },
      title: {
        zh: 'OA × AI 算力配额与权限隔离中台',
        en: 'OA & AI Quota Governance Architecture',
      },
      subtitle: {
        zh: '面向 3,500+ 员工的 RBAC 隔离、多级预算状态机与并发幂等兜底设计',
        en: 'RBAC isolation, multi-tier budget state machines, and idempotent callbacks',
      },
      role: {
        zh: '产品架构与开发级 PRD 作者 · 跨部门协同',
        en: 'Lead Product Architect & Spec Author',
      },
      summary: {
        zh: '统一收口多业务线对 AI 生图、数字人与 LoRA 训练的权限开通与月度算力配额审批，打通 OA 网关与 IM 交互卡片，兼顾合规隔离与敏捷流转。',
        en: 'Unified tool provisioning and monthly GPU quota approvals across business units, integrating OA gateways and interactive IM cards with strict cost-center isolation.',
      },
      challenge: {
        zh: '高单价 AI 能力缺少成本中心归属，线下邮件审批滞后且离职账号回收不及时，跨部门素材混放存在敏感活动物料误看风险。',
        en: 'High-cost AI tools lacked cost-center accounting, email approvals stalled delivery, offboarded accounts lingered, and shared folders risked cross-department leaks.',
      },
      approach: {
        zh: '建立 5 类 RBAC 角色与数据域隔离矩阵、8 状态多级审批状态机（支持缩减批复与禁止自审上提）；在开发级 PRD 中明确乐观锁、Redis 分布式预算锁、回调唯一幂等键等 6 大异常兜底规则。',
        en: 'Specified a 5-role RBAC data matrix, an 8-state approval workflow with anti-self-review routing, and 6 engineering edge guards including optimistic locking and idempotent callbacks.',
      },
      outcome: {
        zh: '实现 AI 算力预算透明分摊、离职 T+0 自动冻结回收与零超额误发，首版 5 大安全与并发走查用例一次性通过研发联调验收。',
        en: 'Achieved transparent cost-center billing, T+0 offboarding revocation, and zero double-credit incidents across all 5 core security and concurrency QA checks.',
      },
      coverImage: './images/work-oa-system.jpg',
      galleryImages: ['./images/work-oa-system.jpg', './images/work-kuapai.jpg'],
      metrics: [
        { label: { zh: '服务内部规模', en: 'Internal Scale' }, value: '3,500+ 员工' },
        { label: { zh: '权限隔离角色', en: 'RBAC Roles' }, value: '5 级矩阵' },
        { label: { zh: '离职权限回收', en: 'Offboard Freeze' }, value: 'T+0 同步' },
        { label: { zh: '异常兜底口径', en: 'Edge Guards' }, value: '6 大规则' },
      ],
      tags: ['Enterprise PRD', 'RBAC Matrix', 'State Machine', 'OA / IM'],
      featured: true,
    },
  ],
  experiences: [
    {
      id: 'exp-startup',
      period: '2025.01 — 至今',
      yearMark: '2025',
      location: { zh: '杭州 · 远程', en: 'Hangzhou · Remote' },
      company: { zh: '合伙创业｜AI 创作平台', en: 'AI Creative Platform (Co-Founded)' },
      role: { zh: '产品设计负责人 · Design Engineer', en: 'Product Design Lead & Design Engineer' },
      context: {
        zh: '面向 AI 短剧与多模态内容创作，规划从剧本拆解、分镜编排到视听生成的无限画布工作台（内测期）。',
        en: 'Multimodal AI studio (private beta) spanning script breakdown, storyboarding, and video generation.',
      },
      highlights: [
        {
          zh: '负责整体信息架构与无限画布节点流交互，支持多版本分支对比、局部重绘与素材资产统一管理。',
          en: 'Architected infinite-canvas node workflows enabling multi-version branching and localized edits.',
        },
        {
          zh: '拆解剧本到视听为阶段性 SKILL 流程并引入人工确认节点，降低单步直出的不稳定与返工率。',
          en: 'Decomposed generation into composable SKILL stages with human checkpoints to minimize rework.',
        },
        {
          zh: '建立三模态质量验收清单，结合 AI Coding 提前构建可运行前端原型验证体验。',
          en: 'Defined multimodal quality rubrics and validated interactive code prototypes before handoff.',
        },
      ],
      badge: { zh: 'Current', en: 'Current' },
      previewImage: './images/work-canvas.jpg',
    },
    {
      id: 'exp-58',
      period: '2016.04 — 2025.04',
      yearMark: '2016',
      location: { zh: '北京 · 9 年', en: 'Beijing · 9 Years' },
      company: { zh: '58 集团', en: '58 Group' },
      role: {
        zh: 'AI 中台与二手车产品体验负责人 · 设计专家（15 人团队）',
        en: 'AI Platform & Used-Car UX Lead · Principal Specialist (Team of 15)',
      },
      context: {
        zh: '在职 9 年，2024 年起并行管理 AI 中台与二手车两条业务线设计团队（15 人），获公司「突破奖」。',
        en: '9-year tenure; co-led AI Platform and Used-Car design organizations (15 direct reports); Breakthrough Award winner.',
      },
      highlights: [
        {
          zh: '主导夸派 AI 从传统工具向企业 AI 创作中台转型，完成 16 次版本升级，覆盖 17 业务 / 335 团队、活跃 12,786 人、年出图 120 万+、年省外采 300 万+。',
          en: 'Scaled Kuapai AI across 16 upgrades to 17 BUs, 335 teams, 12,786 active users, 1.2M+ annual assets, and ¥3M+/yr cost savings.',
        },
        {
          zh: '主导二手车发布、车源展示及看买全链路体验重构，累计落地 270+ 项优化，审核率从 44.7% 升至 64.3%，通用组件复用至 3 条业务线。',
          en: 'Shipped 270+ UX fixes across used-car funnels, lifting approval rate from 44.7% to 64.3% and scaling components across 3 BUs.',
        },
        {
          zh: '建立早会、版本计划、需求与用例评审、设计自查、集成走查及设计讲评机制，培养多名骨干晋升业务组长。',
          en: 'Established release rituals, spec/QA checklists, integrated walkthroughs, and design critiques, mentoring staff into pod leads.',
        },
      ],
      badge: { zh: '突破奖 · 15 人团队', en: 'Breakthrough Award' },
      previewImage: './images/work-kuapai.jpg',
    },
    {
      id: 'exp-sina',
      period: '2013.04 — 2016.04',
      yearMark: '2013',
      location: { zh: '北京 · 3 年', en: 'Beijing · 3 Years' },
      company: { zh: '新浪（Sina）', en: 'Sina Corporation' },
      role: { zh: '项目设计负责人', en: 'Project Design Lead' },
      context: {
        zh: '负责高流量 C 端社交产品的核心模块交互设计、视觉风格统一与设计团队日常排期管理。',
        en: 'Owned core interaction craft, unified visual guidelines, and team delivery schedules for consumer social products.',
      },
      highlights: [
        {
          zh: '参与产品前期规划与竞品拆解，主导核心模块交互架构与跨页面视觉规范体系建设。',
          en: 'Partnered in early product discovery and authored unified cross-page interaction and visual specs.',
        },
        {
          zh: '统筹设计排期与研发走查验收，协调产品与工程团队保障关键版本按期高质量交付。',
          en: 'Managed release milestones, dev walkthroughs, and QA polish across PM and engineering.',
        },
      ],
      previewImage: './images/work-usedcar.jpg',
    },
    {
      id: 'exp-maxthon',
      period: '2011.03 — 2013.04',
      yearMark: '2011',
      location: { zh: '北京 · 2 年', en: 'Beijing · 2 Years' },
      company: { zh: '傲游浏览器（Maxthon）', en: 'Maxthon Browser' },
      role: { zh: 'UI 设计师', en: 'UI Designer' },
      context: {
        zh: '负责 PC 与移动端多平台浏览器界面与交互原型设计，并承担团队新人规范引导与培养。',
        en: 'Designed cross-platform PC and mobile browser interfaces, prototypes, and multi-platform specs.',
      },
      highlights: [
        {
          zh: '结合用户调研与竞品分析输出 PC 与移动端交互视觉原型，支撑多个大版本持续迭代。',
          en: 'Delivered desktop and mobile UI iterations grounded in competitive research and user testing.',
        },
        {
          zh: '制定多平台视觉还原规范并跟进研发落地，解决跨端实现细节并指导初级设计师成长。',
          en: 'Authored multi-platform guidelines, resolved engineering UI bugs, and mentored junior designers.',
        },
      ],
      previewImage: './images/work-oa-system.jpg',
    },
  ],
  capabilities: [
    {
      id: 'cap-1',
      indexLabel: '01',
      title: { zh: 'AI 原生产品与工作流架构', en: 'AI-Native Workflow Architecture' },
      description: {
        zh: '将不稳定的多模态模型封装为低门槛、可干预、可评估的生产级工作台，涵盖无限画布、Agent SKILL 编排与人机协同检查点。',
        en: 'Turning probabilistic multimodal models into reliable creative studios through infinite canvases, Agent SKILL stages, and human checkpoints.',
      },
      tools: ['Infinite Canvas', 'Agent SKILL', 'ComfyUI', 'FLUX / SD', 'LoRA', 'Multimodal Eval'],
      statValue: '12,786',
      statLabel: { zh: '企业级 AI 平台活跃验证', en: 'Verified Enterprise Adoption' },
    },
    {
      id: 'cap-2',
      indexLabel: '02',
      title: { zh: 'Prototype-First 工程化验证', en: 'Code-First Design Engineering' },
      description: {
        zh: '跳过冗长静态线框评审，结合 Figma 与 AI Coding 直接构建高保真可交互前端原型，把探索到真机验证周期从数周压缩至数天。',
        en: 'Pairing Figma with AI-assisted coding to validate live interactive prototypes with real users in days rather than weeks.',
      },
      tools: ['Figma', 'Axure', 'React / Vue', 'Tailwind CSS', 'Claude Code', 'Cursor / Codex'],
      statValue: 'Days',
      statLabel: { zh: '构想到可交互真机验证', en: 'Idea to Live Prototype' },
    },
    {
      id: 'cap-3',
      indexLabel: '03',
      title: { zh: '复杂业务链路重构与增长', en: 'Systems Funnel Redesign' },
      description: {
        zh: '穿透单页视觉表象，从入口心智、表单减负到审核与权限状态机全链路排查阻塞，让每一次体验改动对齐真实转化指标。',
        en: 'Diagnosing systemic friction across entry, forms, moderation, and governance—tying every UX decision to measurable conversion.',
      },
      tools: ['Funnel Diagnosis', 'Hick’s Law', 'RBAC / PRD', 'Design Tokens', 'Staged Rollout'],
      statValue: '+19.6pp',
      statLabel: { zh: '二手车审核通过率净跃升', en: 'Net Approval Rate Gain' },
    },
    {
      id: 'cap-4',
      indexLabel: '04',
      title: { zh: '15 人跨职能团队与交付治理', en: '15-Person Design Leadership' },
      description: {
        zh: '沉淀可复制的早会同步、版本排期、需求/用例评审、设计自查表、集成体验走查与讲评机制，培养多名骨干成长为业务线负责人。',
        en: 'Scaling high-craft execution through release rituals, spec/QA checklists, integrated walkthroughs, and career coaching.',
      },
      tools: ['DesignOps', 'UX Walkthrough', 'Hiring & Coaching', 'Cross-BU Alignment', 'Async Remote'],
      statValue: '15 人',
      statLabel: { zh: '跨 UI / 交互 / LoRA 带队', en: 'Multidisciplinary Team' },
    },
  ],
  education: [
    {
      id: 'edu-polyu',
      period: '2021 — 2023',
      school: {
        zh: '香港理工大学（The Hong Kong Polytechnic University）',
        en: 'The Hong Kong Polytechnic University (PolyU)',
      },
      degree: {
        zh: '信息管理硕士 · MSc in Information Management',
        en: 'MSc in Information Management',
      },
      note: { zh: 'QS 世界第 50', en: 'QS Rank #50' },
    },
    {
      id: 'edu-nanjing',
      period: '2005 — 2009',
      school: {
        zh: '解放军南京炮兵学院',
        en: 'PLA Nanjing Artillery Academy',
      },
      degree: {
        zh: '基础指挥专业 · 本科',
        en: 'B.Eng. in Basic Command',
      },
    },
  ],
}
