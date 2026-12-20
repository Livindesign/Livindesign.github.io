import type { PortfolioData } from '../types/portfolio'
import { DEFAULT_ADMIN_HASH } from '../utils/security'

/**
 * 公开站点内容定稿（v3）：
 * - 精准对齐「AI 产品负责人 · 产品与体验设计专家」核心定位（去过度工程化表述）；
 * - 完整融入简历中的真实颗粒度数据、3 套可点击交互系统架构蓝图、6 步交付治理飞轮与面试现场演示清单；
 * - 严格遵守零隐私泄露底线：不含手机号、微信号、个人明文邮箱及公开 PDF 下载链接。
 */
export const defaultPortfolio: PortfolioData = {
  version: 3,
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
      zh: 'AI 产品负责人 · 产品与体验设计专家',
      en: 'AI Product Lead · Head of Product Design',
    },
    location: {
      zh: '中国 · 杭州（支持全球远程 UTC+8）',
      en: 'Hangzhou, China · Global Remote (UTC+8)',
    },
    availability: {
      zh: '开放 AI 产品负责人 / 体验设计管理及顾问合作',
      en: 'Open to AI Product Leadership & UX Advisory',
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
      zh: '香港理工大学信息管理硕士（QS #50），14 年产品体验与 15 人跨职能带队经验。擅长 AI 创作中台 0→1 落地、无限画布工作流设计与复杂业务链路重构。',
      en: 'MSc at PolyU (QS #50) with 14 years in product & UX leadership (up to 15 reports). Specializing in 0-to-1 enterprise AI platforms, spatial creative workflows, and measurable funnel overhauls.',
    },
    heroImage: './images/hero-studio.jpg',
    manifesto: {
      zh: '真正的 AI 产品与体验设计，不是把模型参数堆给用户，而是以清晰的信息架构、可控的人机确认节点与前端交互原型提前验证，把前沿生成能力转化为可核算 ROI、可跨业务复用的稳定生产力。',
      en: 'Great AI products never expose raw complexity to users. They turn probabilistic generation into accountable ROI and scalable business workflows through clear information architecture, human checkpoints, and early interactive prototyping.',
    },
    bio: {
      zh: '军校指挥本科出身、香港理工大学信息管理硕士（QS 世界第 50）。历任傲游浏览器 UI 设计师、新浪项目设计负责人、58 集团设计专家及 AI 中台与二手车体验负责人（9 年深耕、管理 15 人团队、获公司突破奖），现合伙共创 AI 多模态创作平台。习惯用 Figma、Axure 与 AI Coding 提前跑通可交互原型，再驱动产研高质量交付。',
      en: 'B.Eng. in Command, MSc in Information Management at PolyU (QS #50). Former Principal Design Specialist & UX Lead at 58 Group (9-year tenure, 15-person team, Breakthrough Award), Project Design Lead at Sina, and UI Designer at Maxthon. Now co-founding a multimodal AI creative workbench, validating workflows early with Figma, Axure, and AI-assisted prototypes.',
    },
    linkedin: 'https://www.linkedin.com/in/yang-li-702a0263',
    github: 'https://github.com/Livindesign',
  },
  metrics: [
    {
      id: 'm1',
      value: '12,786',
      label: {
        zh: '夸派 AI 累计活跃 · 17 业务 / 335 团队（周均 ~3,700）',
        en: 'Kuapai AI Active Users · 17 BUs / 335 Teams (~3,700/wk)',
      },
      accent: true,
    },
    {
      id: 'm2',
      value: '¥300万+/年',
      label: {
        zh: '替代外采测算省本 · 年出图 120 万+ · 业务计费',
        en: 'Annual Procurement Saved · 1.2M+ Assets/Yr · Billable',
      },
    },
    {
      id: 'm3',
      value: '44.7→64.3%',
      label: {
        zh: '二手车发布审核率跃升 · 有效车源 +21.6%',
        en: 'Listing Approval Uplift · Valid Inventory +21.6%',
      },
    },
    {
      id: 'm4',
      value: '14年 / 15人',
      label: {
        zh: '大厂产品体验架构 · 6 步交付治理与梯队培养',
        en: 'Years in Product UX · 15-Person Team & 6-Step Ops',
      },
    },
  ],
  projects: [
    {
      id: 'kuapai-ai',
      year: '2023 — 2025',
      category: { zh: '企服 AI 创作中台 · 内部计费', en: 'Enterprise AI Platform · Billable' },
      title: {
        zh: '夸派 AI：集团级多模态创作中台',
        en: 'Kuapai AI: Enterprise Multimodal Platform',
      },
      subtitle: {
        zh: 'UXD 首个面向业务计费的公共项目 · 获公司「突破奖」',
        en: 'UXD’s first internally billable AI platform · Company Breakthrough Award',
      },
      role: {
        zh: '58 集团 · AI 中台产品体验负责人 / 设计专家',
        en: '58 Group · AI Platform UX Lead & Principal Specialist',
      },
      summary: {
        zh: '主导夸派 AI 从传统作图工具向集团级 AI 创作平台转型，以 3 研 2 测精益小队一年完成 16 次版本升级，覆盖 17 个一级业务、335 个团队，测算年省外采 300 万+。',
        en: 'Transformed Kuapai AI into a group-wide multimodal platform across 16 rapid releases, serving 17 business units and 335 teams with ¥3M+/yr estimated external spend saved.',
      },
      challenge: {
        zh: '集团招聘、二手车、本地生活、家服等业务线长期依赖外部设计采买，排期长且品牌视觉难统一；而开源 Stable Diffusion / ComfyUI 节点流对一线运营与销售门槛极高，存在“不会写 Prompt、手部与文字畸变、找图慢、IDAAS 账号开通需开发排期 7 天”四大阻塞。',
        en: 'Across 17 business units, external visual procurement was slow and costly, while raw Stable Diffusion/ComfyUI graphs blocked non-designers due to prompting friction, hand/text artifacts, slow asset discovery, and 7-day account onboarding.',
      },
      approach: {
        zh: '优先切入一线销售「AI 形象照」与运营「SEO 投放物料」两个高频刚需跑通降本闭环，再以轻接入方式打通 OA 工作台与业务后台：封装 62 个快捷模型、97 个定制 LoRA、ControlNet 及 Sketch/PSD 在线解析画布；引入 1024 维向量搜图与自动打标；将 IDAAS 账号导入由 7 天压缩至 1 分钟批量处理，并在信安合规迁移期 3 天完成全量切换。',
        en: 'Validated ROI first on high-frequency sales portraits and SEO ad creatives before integrating into internal OA/CRM portals. Packaged 62 quick models, 97 tuned LoRAs, Sketch/PSD online parsing, and 1024-dim vector search; compressed IDAAS onboarding from 7 days to 1 minute and completed a full security migration in 3 days.',
      },
      outcome: {
        zh: '覆盖 17 个一级业务 / 335 个团队，累计活跃 12,786 人（周均 ~3,700 人次），年度总出图破 120 万张（独立统计口径：单图半年 100 万+、SEO 投放单月 65 万+），误审优化后审核通过率达 95%，测算年省采购成本 300 万+，成为 UXD 首个实现面向业务计费的公共项目并获 2023 上半年「突破奖」。',
        en: 'Reached 12,786 active users (~3,700 weekly) across 17 BUs and 335 teams, generating 1.2M+ annual assets (tracked separately: 1M+ single images/6mo, 650K+ SEO creatives/mo) at a 95% moderation pass rate, saving ¥3M+/yr and earning the Breakthrough Award.',
      },
      coverImage: './images/work-kuapai.jpg',
      galleryImages: ['./images/work-kuapai.jpg', './images/work-oa-system.jpg'],
      metrics: [
        { label: { zh: '累计活跃 / 周均', en: 'Active / Weekly' }, value: '12,786' },
        { label: { zh: '年出图（单图半年百万+）', en: 'Annual Assets' }, value: '120万+' },
        { label: { zh: '测算年省采购', en: 'Annual Savings' }, value: '¥300万+' },
        { label: { zh: 'IDAAS 账号开通', en: 'Account Import' }, value: '7天 → 1分' },
      ],
      tags: ['AI 创作中台', '业务计费 ROI', '62模型 / 97 LoRA', '1024维向量检索', 'Sketch/PSD解析'],
      blueprintTitle: {
        zh: '夸派 AI 中台产品与业务接入交互架构（点击节点查看详情）',
        en: 'Kuapai AI Platform & Business Onboarding Architecture',
      },
      blueprintSteps: [
        {
          step: '01',
          title: { zh: '高频痛点切入', en: 'High-ROI Entry' },
          brief: { zh: '销售形象照 + SEO 物料', en: 'Sales Portraits & SEO Ads' },
          detail: {
            zh: '避开全面铺开的阻力，优先锚定一线销售形象照与运营 SEO 批量投放两个高频刚需，快速验证替代外部设计采买的真实降本效果。',
            en: 'Targeted sales portraits and high-volume SEO creatives first to prove measurable savings over external agencies.',
          },
        },
        {
          step: '02',
          title: { zh: '能力与模型封装', en: 'Model Abstraction' },
          brief: { zh: '62 快捷模型 · 97 LoRA', en: '62 Models · 97 LoRAs' },
          detail: {
            zh: '底层屏蔽 SD / ComfyUI / FLUX 复杂参数，沉淀企业品牌 LoRA、ControlNet、一键同款与局部重绘，同时支持数字人、音频与 VR 场景扩展。',
            en: 'Abstracted SD/ComfyUI/FLUX complexity behind curated presets, enterprise LoRAs, ControlNet, and local inpainting.',
          },
          highlight: true,
        },
        {
          step: '03',
          title: { zh: '画布与向量资产', en: 'Canvas & Search' },
          brief: { zh: 'Sketch/PSD + 1024维搜索', en: 'PSD Parse + Vector Search' },
          detail: {
            zh: '打通 Sketch/PSD 在线解析与二次编辑，接入 1024 维向量以图搜图与自动打标分类库，形成“生成—微调—复用”闭环。',
            en: 'Unified Sketch/PSD parsing, online canvas editing, auto-tagging, and 1024-dim vector similarity retrieval.',
          },
        },
        {
          step: '04',
          title: { zh: '后台与合规快跑', en: 'Onboarding & Ops' },
          brief: { zh: '1 分钟导入 · 16 次升级', en: '1-Min Import · 16 Releases' },
          detail: {
            zh: 'IDAAS 批量导入将开通周期从 7 天缩至 1 分钟；审核误审策略优化使通过率达 95%；3 天完成信安合规全量迁移，全年完成 2.00–2.60 共 16 次升级。',
            en: 'Cut IDAAS onboarding from 7 days to 1 minute, lifted moderation pass rate to 95%, and shipped 16 upgrades with a 3-day security migration.',
          },
        },
        {
          step: '05',
          title: { zh: '跨线复用与计费', en: 'Scale & Billing' },
          brief: { zh: '17 业务 · 335 团队', en: '17 BUs · 335 Teams' },
          detail: {
            zh: '沉淀标准化合作接入 SOP，落地招聘、二手车、家服、本地生活、直播、金融等业务线，实现 UXD 首个面向业务计费与年省 300 万+ 外采成本。',
            en: 'Standardized onboarding SOPs across 17 business units, becoming UXD’s first internally billable service with ¥3M+/yr saved.',
          },
        },
      ],
      featured: true,
    },
    {
      id: 'ai-canvas-studio',
      year: '2025 — 至今',
      category: { zh: '无限画布 · SKILL 工作流', en: 'Infinite Canvas · SKILL Workflow' },
      title: {
        zh: 'AI 短剧创作平台与 SKILL 工作台',
        en: 'AI Short-Drama Infinite Canvas & SKILL Studio',
      },
      subtitle: {
        zh: '以「无限画布 + 分步 SKILL + 人工确认节点」攻克长链路一致性难题',
        en: 'Solving multi-shot continuity with spatial canvas, SKILL stages, and human checkpoints',
      },
      role: {
        zh: '合伙创业 · 产品规划、交互体验与工作流设计',
        en: 'Co-Founded Venture · Product Planning & Workflow Design',
      },
      summary: {
        zh: '面向 AI 短剧与多模态内容制作，规划剧本拆解、角色设定、分镜编排到视听生成的无限画布工作台，并结合 Figma 与 AI Coding 提前跑通可交互前端原型进行真机验证。',
        en: 'Designed a spatial infinite-canvas studio for short-drama pipelines from script breakdown to audio-visual synthesis, validated early with interactive front-end prototypes.',
      },
      challenge: {
        zh: '单步直出与线性对话式 AI 在长剧本、多角色、多镜头连续制作中极易出现上下文断裂、角色画风漂移与高返工率，创作者难以并行对比分支或精准修正单个分镜。',
        en: 'One-shot generation and linear chat break context across multi-scene scripts, causing character drift, opaque failures, and expensive full-pass rework.',
      },
      approach: {
        zh: '以无限画布节点流承载多版本分支对比、局部重绘与素材资产统一管理；将端到端创作拆解为 5 个阶段性 SKILL 模块并强制引入“人工确认节点”锁定角色与场景一致性；梳理剧本、图像、视频三类输出验收检查项，并用 AI Coding 先还原前端交互原型真机试用再进研发。',
        en: 'Designed a node-based infinite canvas for parallel branching and local regeneration; split creation into 5 guided SKILL stages anchored by explicit human confirmation checkpoints; defined script/image/video quality checklists and verified flows via live interactive prototypes.',
      },
      outcome: {
        zh: '显著降低多步骤创作的操作负担与返工率，将“方案构想 → 真机交互试用 → 创作者反馈 → 架构定稿”的验证周期从数周缩短至数天，沉淀的分步流程模板与质量检查清单可直接复用到电商内容、营销素材与企业 AI 工具场景（内测期）。',
        en: 'Compressed concept-to-validated-prototype cycles from weeks to days, cutting multi-shot rework and producing reusable SKILL templates adaptable to e-commerce and marketing content pipelines (private beta).',
      },
      coverImage: './images/work-canvas.jpg',
      galleryImages: ['./images/work-canvas.jpg', './images/hero-studio.jpg'],
      metrics: [
        { label: { zh: '验证周期缩短', en: 'Validation Speed' }, value: '周级 → 天级' },
        { label: { zh: '输出把控维度', en: 'Quality Checklists' }, value: '剧本/图/视频' },
        { label: { zh: '原型验证方式', en: 'Prototyping' }, value: 'Figma + AI原型' },
        { label: { zh: '当前阶段', en: 'Stage' }, value: '创作者内测' },
      ],
      tags: ['无限画布', '分步 SKILL', '人工确认节点', '三模态质量把控', 'AI Coding 原型'],
      blueprintTitle: {
        zh: 'AI 短剧 5 步 SKILL 人机协同流水线（点击节点查看设计细节）',
        en: '5-Stage Human-in-the-Loop AI Creation Pipeline',
      },
      blueprintSteps: [
        {
          step: '01',
          title: { zh: '剧本拆解 SKILL', en: 'Script SKILL' },
          brief: { zh: '角色设定 · 场次结构化', en: 'Characters & Scene Specs' },
          detail: {
            zh: '将原始剧本自动结构化为场次、镜头景别、角色外观锚点与情绪基调，沉淀可复用的提示词模板规范。',
            en: 'Structures raw scripts into scenes, camera framing, character anchors, and reusable prompt templates.',
          },
        },
        {
          step: '02',
          title: { zh: '无限画布分镜', en: 'Spatial Canvas' },
          brief: { zh: '多分支对比 · 节点流', en: 'Parallel Branching' },
          detail: {
            zh: '创作者在同一画布空间内并行生成多个分镜候选、管理角色三视图与场景参考资产，告别线性聊天翻页断层。',
            en: 'Lets creators compare parallel storyboard branches and manage visual references in one spatial canvas.',
          },
        },
        {
          step: '03',
          title: { zh: '人工介入确认节点', en: 'Human Checkpoint' },
          brief: { zh: '锁定角色与画风一致性', en: 'Lock Style & Identity' },
          detail: {
            zh: '核心可控性设计：在进入高算力视频合成前强制触发人工审校与局部重绘，阻断误差向后级放大，大幅降低返工成本。',
            en: 'Mandatory human review and localized fixes before high-cost video rendering, preventing error propagation.',
          },
          highlight: true,
        },
        {
          step: '04',
          title: { zh: '多模态批量生成', en: 'Batch Synthesis' },
          brief: { zh: '图生视频 · 音画联动', en: 'Video & Audio Sync' },
          detail: {
            zh: '基于确认后的关键帧与提示词模板批量调度图像、视频与配音模型，提供清晰异步进度反馈与单点重试能力。',
            en: 'Dispatches locked keyframes to video and audio models with clear async states and single-shot retries.',
          },
        },
        {
          step: '05',
          title: { zh: '三模态质量验收', en: 'Quality Gate' },
          brief: { zh: '指令遵循 · 一致性检查', en: 'Adherence & Consistency' },
          detail: {
            zh: '按剧本逻辑、图像构图与视频连贯性三套检查项逐项把控成片可用性，并将高频失效模式反哺更新 SKILL 模板。',
            en: 'Validates outputs across script, image, and video checklists, feeding failure modes back into SKILL templates.',
          },
        },
      ],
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
        zh: '直面验真策略导致的转化跌 40.8%，5 个灰度版本拉升审核率至 64.3%',
        en: 'Reversing a 40.8% conversion drop across 5 staged releases to 64.3% approval',
      },
      role: {
        zh: '58 集团 · 二手车与 AI 中台双线体验负责人',
        en: '58 Group · Used-Car & AI UX Lead',
      },
      summary: {
        zh: '针对验真策略上线后发布转化骤降 40.8% 的业务危机，贯通“发布—展示—审核”系统重构，5 个版本灰度推进并沉淀 270+ 项体验优化与跨线通用组件。',
        en: 'After strict verification rules caused a 40.8% publish conversion drop, overhauled the Publish–Display–Review funnel across 5 staged releases with 270+ UX fixes.',
      },
      challenge: {
        zh: '单点修补页面无法解决系统矛盾：个人与车商入口层级混杂导致阻拦流失，必填表单多达 10 项操作繁琐，同时源头实拍照片与视频质量不达标，直接拖累审核通过率与买方信任。',
        en: 'Isolated UI patches failed because friction spanned the funnel: ambiguous seller entries caused drop-offs, a 10-step mandatory form created fatigue, and poor vehicle photos depressed moderation approval.',
      },
      approach: {
        zh: '以系统视角贯通全链路：用格式塔分层重塑卖车入口并减少非必要阻拦弹窗；运用席克定律重组必填页，直接削减 4 项冗余操作；在上传环节补充多角度取景示范与视频引导从源头提质；将发布选择器沉淀为平台通用组件供多业务复用。',
        en: 'Restructured seller entry hierarchy via Gestalt grouping, eliminated 4 of 10 form steps under Hick’s Law, added guided multi-angle photo/video capture to lift source quality, and extracted reusable picker components.',
      },
      outcome: {
        zh: '在 v9.8–v10.1 连续 5 个版本灰度追踪验证：普通卖车点击 +15.5%，发布审核通过率由 44.7% 跃升至 64.3%，有效车源 +21.6%，含视频高质量帖子 +19.95%，累计推动 270+ 项体验优化落地，通用选择器组件复用至 3 条核心业务线。',
        en: 'Tracked across v9.8–v10.1 rollouts: +15.5% listing clicks, approval rate jumped from 44.7% to 64.3%, valid inventory +21.6%, video listings +19.95%, 270+ shipped UX fixes, and picker components reused across 3 BUs.',
      },
      coverImage: './images/work-usedcar.jpg',
      galleryImages: ['./images/work-usedcar.jpg'],
      metrics: [
        { label: { zh: '审核通过率跃升', en: 'Approval Uplift' }, value: '44.7→64.3%' },
        { label: { zh: '有效车源增长', en: 'Valid Inventory' }, value: '+21.6%' },
        { label: { zh: '含视频帖子提升', en: 'Video Listings' }, value: '+19.95%' },
        { label: { zh: '累计体验优化落地', en: 'Shipped UX Fixes' }, value: '270+ 项' },
      ],
      tags: ['全链路重构', '格式塔分层', '席克定律减负', '5版本灰度验证', '跨线组件复用'],
      blueprintTitle: {
        zh: '58 二手车发布—审核 5 步转化重构路径（点击节点查看细节）',
        en: '5-Step Used-Car Funnel Redesign & Rollout Path',
      },
      blueprintSteps: [
        {
          step: '01',
          title: { zh: '系统漏斗诊断', en: 'Funnel Diagnosis' },
          brief: { zh: '验真致发布转化跌 40.8%', en: '40.8% Post-Rule Drop' },
          detail: {
            zh: '未停留在单页改版，而是拉通“入口—表单—实拍—审核—展示”全链路数据与用户录屏，精准定位 4 大阻塞节点。',
            en: 'Mapped end-to-end funnel drop-offs across entry, form completion, media capture, and moderation rejection.',
          },
        },
        {
          step: '02',
          title: { zh: '入口清晰化', en: 'Entry Clarity' },
          brief: { zh: '格式塔分层 · 减少阻拦', en: 'Gestalt Hierarchy' },
          detail: {
            zh: '重构个人卖车与车商入口视觉权重，削减干扰性弹窗与无效路径分流，直接带动普通卖车点击提升 15.5%。',
            en: 'Re-prioritized personal vs. dealer entries and removed modal friction, lifting seller clicks by +15.5%.',
          },
        },
        {
          step: '03',
          title: { zh: '表单与验真减负', en: 'Form Simplification' },
          brief: { zh: '席克定律 · 必填少 4 步', en: 'Cut 4 of 10 Steps' },
          detail: {
            zh: '按决策相关性归并字段与智能默认推荐，将 10 项必填项精简减少 4 次交互操作，并抽离通用选择器沉淀至 3 条业务线复用。',
            en: 'Consolidated mandatory inputs under Hick’s Law, cutting 4 steps and standardizing a picker reused by 3 BUs.',
          },
          highlight: true,
        },
        {
          step: '04',
          title: { zh: '源头内容提质', en: 'Source Quality' },
          brief: { zh: '多角度实拍 + 视频引导', en: 'Guided Media Capture' },
          detail: {
            zh: '在上传环节增加车辆标准角度示例与短视频引导，推动含视频优质帖提升 19.95%，直接抬高审核一次通过率。',
            en: 'Embedded visual framing cues and video prompts during upload, boosting video posts by +19.95%.',
          },
        },
        {
          step: '05',
          title: { zh: '分版本数据验收', en: 'Staged Rollout' },
          brief: { zh: 'v9.8–10.1 连续 5 版追踪', en: '5 Releases Verified' },
          detail: {
            zh: '协同产研分 5 个版本灰度上线并逐版复盘，最终审核通过率由 44.7% 升至 64.3%，有效车源净增长 21.6%。',
            en: 'Shipped across 5 tracked releases, lifting approval rate to 64.3% and valid inventory by +21.6%.',
          },
        },
      ],
      featured: true,
    },
    {
      id: 'oa-ai-governance',
      year: '2024',
      category: { zh: 'B 端中台 · 开发级 PRD', en: 'Enterprise Governance · PRD' },
      title: {
        zh: 'OA × AI 算力配额与权限隔离中台',
        en: 'OA & AI Quota Governance Architecture',
      },
      subtitle: {
        zh: '服务 3,500+ 员工的 5 级 RBAC 隔离、8 状态审批机与并发幂等兜底',
        en: '5-role RBAC isolation, 8-state budget workflow, and concurrency guards for 3,500+ staff',
      },
      role: {
        zh: '产品架构与开发级 PRD 作者 · 跨部门协同推进',
        en: 'Lead Product Architect & Engineering-Grade PRD Author',
      },
      summary: {
        zh: '统一收口多业务线对 AI 生图、数字人视频、音频与 LoRA 训练的权限开通及月度算力配额审批，打通内部 OA 网关与 IM 交互卡片，实现成本归属与数据隔离。',
        en: 'Unified monthly GPU/compute quota approvals across business units, integrating OA gateways and interactive IM approval cards with strict cost-center isolation.',
      },
      challenge: {
        zh: '高单价 AI 能力（数字人席位、LoRA 训练卡时）缺少成本中心归属，月底财务对账困难；线下邮件审批滞后且离职/转岗账号未及时回收；跨部门素材混放存在敏感物料泄露风险。',
        en: 'High-cost AI seats lacked cost-center ownership, manual approvals stalled launches, offboarded accounts lingered, and shared workspaces risked cross-department leaks.',
      },
      approach: {
        zh: '编写开发级 PRD 定义 5 类 RBAC 角色与数据域隔离矩阵；设计 8 状态多级审批流（常规额度 ≤5000 一级直通，超额/高阶能力触发二级成本中心复核并支持缩减批复、严禁自审）；明确乐观锁防并发撤回、Redis 分布式锁防预算超扣、回调唯一幂等键、T+0 离职冻结与跨月顺延核算 6 大异常兜底规则。',
        en: 'Authored an engineering-grade PRD defining a 5-role RBAC data matrix, an 8-state approval engine (auto-escalation on self-review, partial-quota approval), and 6 edge guards: optimistic locking, distributed budget locks, idempotent callbacks, T+0 offboarding freeze, and cross-month rollover.',
      },
      outcome: {
        zh: '实现 AI 算力预算透明分摊、离职转岗 T+0 自动回收冻结与零并发超扣/双倍发点事故，首版 5 大核心越权与并发走查用例一次性通过研发联调验收。',
        en: 'Delivered transparent cost-center accounting, T+0 offboarding revocation, and zero double-credit incidents, passing all 5 core security and concurrency QA tests on first release.',
      },
      coverImage: './images/work-oa-system.jpg',
      galleryImages: ['./images/work-oa-system.jpg', './images/work-kuapai.jpg'],
      metrics: [
        { label: { zh: '服务内部规模', en: 'Internal Scale' }, value: '3,500+ 员工' },
        { label: { zh: 'RBAC 权限角色', en: 'RBAC Matrix' }, value: '5 级隔离' },
        { label: { zh: '离职权限回收', en: 'Offboard Sync' }, value: 'T+0 冻结' },
        { label: { zh: '并发异常兜底', en: 'Edge Guards' }, value: '6 大规则' },
      ],
      tags: ['开发级 PRD', '5级 RBAC 矩阵', '8状态审批机', '乐观锁与幂等', 'OA/IM 卡片同步'],
      blueprintTitle: {
        zh: 'OA × AI 算力配额审批状态机与异常兜底链路（点击节点查看规则）',
        en: 'OA & AI Quota Approval State Machine & Concurrency Guards',
      },
      blueprintSteps: [
        {
          step: '01',
          title: { zh: '成本中心提单', en: 'Cost-Center Form' },
          brief: { zh: '实时预算水位 · 动态表单', en: 'Live Budget & Rules' },
          detail: {
            zh: '选择归属成本中心实时拉取本月剩余点数，余额 ≤20% 触发黄条预警；勾选数字人或 LoRA 训练自动展开并发席位/卡时子表单。',
            en: 'Fetches live monthly budget balance per cost center with <=20% warnings and dynamic sub-forms for GPU tools.',
          },
        },
        {
          step: '02',
          title: { zh: '一级主管审批', en: 'Manager Review' },
          brief: { zh: 'IM 交互卡片 · 禁止自审', en: 'IM Card · Anti-Self' },
          detail: {
            zh: '双向同步 OA 待办与企微/飞书快捷审批卡片；若申请人即主管本人系统禁止自审并自动上提至上一级汇报人。',
            en: 'Syncs bidirectionally with OA/IM cards; automatically escalates upward if the applicant is their own approver.',
          },
        },
        {
          step: '03',
          title: { zh: '成本中心复核', en: 'Budget Governance' },
          brief: { zh: '可缩减批复 · 分布式锁', en: 'Partial Grant · Lock' },
          detail: {
            zh: '超 5,000 点或含高阶工具强制进入二级复核，支持下调批复值并留痕通知；落库加分布式锁防并发超扣成负数，配乐观锁防撤回冲突。',
            en: 'Enforces secondary review for >5,000 pts or GPU tools with partial-approval audit trails, distributed budget locks, and optimistic locking.',
          },
          highlight: true,
        },
        {
          step: '04',
          title: { zh: '中台资源下发', en: 'GPU Provisioning' },
          brief: { zh: '唯一幂等键 · 防重发', en: 'Idempotent Dispatch' },
          detail: {
            zh: '中台管理员配置数字人席位/GPU 队列；OA 回调强制以 (req_id, node_id, action) 建立幂等键，网络重放 3 次也绝不重复发点。',
            en: 'Admins provision GPU queues while enforcing unique idempotency keys on callbacks to prevent duplicate credits.',
          },
        },
        {
          step: '05',
          title: { zh: '全周期审计回收', en: 'Audit & Revoke' },
          brief: { zh: 'T+0 离职冻结 · 跨月顺延', en: 'T+0 Freeze & Rollover' },
          detail: {
            zh: '对接 HR 系统实现离职/转岗 T+0 冻结并退回未用余额，保留已消耗对账记录；跨月生效自动顺延当月预算核算，审计导出带水印。',
            en: 'HR-synced T+0 offboarding revocation returns unused quota, auto-rolls over cross-month approvals, and watermarks audit exports.',
          },
        },
      ],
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
      role: {
        zh: '产品设计（负责产品规划、体验与工作流设计）',
        en: 'Product Design Lead (Planning, UX & Workflow Architecture)',
      },
      context: {
        zh: '面向 AI 短剧与多模态内容创作，规划从剧本拆解、分镜编排到视听生成的无限画布工作台（内测期）。',
        en: 'Multimodal AI studio (private beta) spanning script breakdown, storyboarding, and audio-visual generation.',
      },
      highlights: [
        {
          zh: '负责整体信息架构与无限画布节点流交互，支持创作者在同一画布完成多版本分支对比、局部重绘与素材资产统一管理。',
          en: 'Architected infinite-canvas node workflows enabling multi-version branching, localized edits, and unified asset management.',
        },
        {
          zh: '将剧本、分镜到画面生成拆分为 5 步阶段性 SKILL 流程并强制加入人工确认节点，显著改善单步直出的不稳定与高返工率。',
          en: 'Decomposed script-to-video creation into 5 guided SKILL stages with explicit human checkpoints to curb drift and rework.',
        },
        {
          zh: '建立剧本、图像、视频三类输出验收检查项，并结合 Figma 与 AI Coding 提前还原可交互前端原型真机验证后再进研发。',
          en: 'Built script/image/video quality checklists and shipped interactive front-end prototypes via Figma + AI coding before dev handoff.',
        },
      ],
      badge: { zh: '进行中', en: 'Current' },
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
        zh: '在职 9 年，历任招聘、二手车及中台方向设计管理；2024 年起并行管理 AI 中台与二手车两条业务线（15 人跨职能团队），获 2023 上半年公司「突破奖」。',
        en: '9-year tenure across Recruitment, Used-Car, and Platform UX; concurrently led AI Platform and Used-Car teams (15 reports) from 2024; Breakthrough Award winner.',
      },
      highlights: [
        {
          zh: 'AI 创作中台 0→1 演进与商业闭环：统筹夸派 AI（覆盖图像、数字人、音频、VR 与 Sketch/PSD 解析），2024 年以小版本快跑完成 16 次升级，覆盖 17 业务 / 335 团队、活跃 12,786 人（周均 ~3,700）、年出图 120 万+（单图半年 100 万+ / SEO 单月 65 万+）、年省外采 300 万+，成为 UXD 首个面向业务计费项目。',
          en: 'Scaled Kuapai AI across 16 upgrades to 17 BUs / 335 teams, 12,786 active users (~3,700/wk), 1.2M+ annual assets, and ¥3M+/yr saved—becoming UXD’s first internally billable project.',
        },
        {
          zh: '二手车全链路体验重构：围绕“发布—展示—审核”推动 270+ 项优化落地，连续 5 个版本灰度验证将审核通过率从 44.7% 升至 64.3%、有效车源 +21.6%、视频帖 +19.95%，通用发布选择器复用至 3 条业务线。',
          en: 'Overhauled the used-car Publish–Display–Review funnel with 270+ fixes across 5 releases, lifting approval rate 44.7% to 64.3%, valid inventory +21.6%, and reusing components across 3 BUs.',
        },
        {
          zh: '15 人团队与 6 步交付治理：管理 UI、产品/运营设计及 LoRA 训练成员，横向协同 6+ 产研团队；建立早会、版本计划、需求与用例评审、设计自查、集成体验走查及设计讲评机制，多名骨干晋升为业务组长。',
          en: 'Led 15 designers & LoRA specialists across 6+ engineering squads; institutionalized standups, release plans, spec/QA reviews, self-checklists, integrated walkthroughs, and critiques, mentoring staff into pod leads.',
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
        en: 'Owned core interaction craft, unified visual guidelines, and team delivery schedules for high-traffic consumer social products.',
      },
      highlights: [
        {
          zh: '深度参与产品前期规划与竞品分析，主导核心模块交互架构与跨页面设计规范体系建设，保障多端体验一致。',
          en: 'Partnered in early product discovery and competitive benchmarking, authoring unified interaction and visual specs.',
        },
        {
          zh: '负责设计排期、研发走查与测试验收，高效协调产品与研发部门保障关键版本按期高质量上线。',
          en: 'Managed release schedules, dev walkthroughs, and QA polish across PM and engineering teams.',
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
        zh: '负责 PC 与移动端多平台浏览器界面与交互原型设计，并承担新人设计规范培养。',
        en: 'Designed cross-platform PC and mobile browser interfaces, interactive prototypes, and multi-platform specs.',
      },
      highlights: [
        {
          zh: '结合竞品分析与用户调研输出 PC 与移动端界面及交互原型，支撑多个浏览器大版本持续迭代。',
          en: 'Delivered desktop and mobile UI systems grounded in user research and competitive audits across major releases.',
        },
        {
          zh: '制定多平台视觉还原规范并跟进研发落地，协调解决跨端实现问题，同时指导初级设计师成长。',
          en: 'Authored multi-platform guidelines, resolved cross-team engineering UI issues, and mentored junior designers.',
        },
      ],
      previewImage: './images/work-oa-system.jpg',
    },
  ],
  capabilities: [
    {
      id: 'cap-1',
      indexLabel: '01',
      title: { zh: '企业级 AI 中台与 ROI 闭环', en: 'Enterprise AI Platforms & ROI' },
      description: {
        zh: '覆盖图像、数字人、音频、VR 与设计资产解析，擅长先切入高频刚需验证降本，再以轻接入方式铺开至 10+ 业务线并跑通面向业务计费与合规权限治理。',
        en: 'Spanning image, digital human, audio, VR, and design-asset parsing—validating ROI on high-frequency workflows before scaling across 10+ business units with governance and internal billing.',
      },
      tools: ['SD / FLUX / ComfyUI', 'LoRA 定制', '1024维检索', 'OA/IM 轻接入', 'RBAC & 计费'],
      statValue: '¥300万+',
      statLabel: { zh: '年省外采 · 17 业务复用', en: 'Annual Savings · 17 BUs' },
    },
    {
      id: 'cap-2',
      indexLabel: '02',
      title: { zh: '无限画布与 SKILL 人机协同', en: 'Spatial Canvas & SKILL Workflows' },
      description: {
        zh: '将复杂多模态长链路拆解为阶段性 SKILL 模块，以无限画布承载分支对比与局部重绘，通过人工确认节点与三模态验收检查项稳住最终产出质量。',
        en: 'Breaking complex multimodal pipelines into composable SKILL stages inside an infinite canvas—anchored by human checkpoints and structured quality checklists.',
      },
      tools: ['无限画布交互', '分步 SKILL 编排', '人工介入确认', '提示词模板库', '三模态质量把控'],
      statValue: '5 步',
      statLabel: { zh: '人机可控创作流水线', en: 'Controllable Pipeline' },
    },
    {
      id: 'cap-3',
      indexLabel: '03',
      title: { zh: '复杂链路重构与 AI 原型验证', en: 'Funnel Redesign & AI Prototyping' },
      description: {
        zh: '穿透单页表象诊断“入口—表单—审核”系统阻塞；日常结合 Figma、Axure 与 AI Coding 直接搭建可交互前端原型，先真机试用再进研发降低返工成本。',
        en: 'Diagnosing end-to-end funnel friction and pairing Figma/Axure with AI-assisted interactive front-end prototypes to validate ideas before engineering handoff.',
      },
      tools: ['Figma / Axure', 'AI Coding 原型', '格式塔 / 席克定律', '灰度数据复盘', '跨线组件沉淀'],
      statValue: '+19.6pp',
      statLabel: { zh: '发布审核通过率净跃升', en: 'Net Approval Rate Gain' },
    },
    {
      id: 'cap-4',
      indexLabel: '04',
      title: { zh: '15 人团队管理与 6 步交付治理', en: '15-Person Team & 6-Step Delivery' },
      description: {
        zh: '跨 UI、交互、运营设计与 LoRA 训练协同 6+ 产研团队；沉淀早会、版本计划、需求/用例评审、设计自查、集成体验走查与设计讲评 6 步机制，培养多名业务组长。',
        en: 'Leading 15 multidisciplinary specialists alongside 6+ engineering squads via a 6-step governance loop—standups, release plans, spec reviews, checklists, walkthroughs, and critiques.',
      },
      tools: ['15人跨职能带队', '6步交付飞轮', '需求/用例评审', '集成体验走查', '骨干梯队培养'],
      statValue: '6 步机制',
      statLabel: { zh: '重协作 · 抓细节 · 看结果', en: 'Repeatable Delivery Ops' },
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
  walkthroughs: [
    {
      id: 'wt-1',
      code: '01',
      title: {
        zh: '夸派 AI 中台从 0→1 到面向业务计费复盘',
        en: 'Kuapai AI: 0-to-1 Scaling & Internal Billing Deck',
      },
      format: { zh: '脱敏复盘 Deck · 15 min', en: 'Sanitized Deck · 15m' },
      description: {
        zh: '拆解 16 次版本迭代节奏、62 模型/97 LoRA 封装逻辑与 17 业务线推广 SOP。',
        en: '16-release cadence, 62 models/97 LoRAs abstraction, and 17-BU adoption playbook.',
      },
    },
    {
      id: 'wt-2',
      code: '02',
      title: {
        zh: 'AI 短剧无限画布与 SKILL 工作台原型实机演示',
        en: 'AI Short-Drama Infinite Canvas Live Prototype',
      },
      format: { zh: '可交互前端原型 · 实机', en: 'Interactive Prototype' },
      description: {
        zh: '现场操作多分支节点画布、人工确认检查点与剧本/图像/视频验收清单。',
        en: 'Live walkthrough of node branching, human checkpoints, and 3-modality QA checklists.',
      },
    },
    {
      id: 'wt-3',
      code: '03',
      title: {
        zh: '58 二手车 5 版本灰度发布链路转化提升全案',
        en: '58 Used-Car 5-Release Conversion Overhaul',
      },
      format: { zh: '数据归因复盘 · 10 min', en: 'Metrics Review · 10m' },
      description: {
        zh: '复盘验真后转化骤降 40.8% 的破局思路及审核率由 44.7% 升至 64.3% 的关键改动。',
        en: 'How we reversed a 40.8% drop and lifted listing approval rate from 44.7% to 64.3%.',
      },
    },
    {
      id: 'wt-4',
      code: '04',
      title: {
        zh: '企业 OA × AI 算力配额审批开发级脱敏 PRD',
        en: 'Enterprise OA & AI Quota Governance Spec (PRD)',
      },
      format: { zh: '脱敏 PRD 文档 · 10 min', en: 'Sanitized PRD · 10m' },
      description: {
        zh: '展示 5 级 RBAC 隔离矩阵、8 状态审批流转与乐观锁/幂等回调等 6 大异常兜底设计。',
        en: '5-role RBAC matrix, 8-state approval workflow, and 6 concurrency/idempotency guards.',
      },
    },
  ],
}
