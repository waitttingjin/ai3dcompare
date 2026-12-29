import type { SiteCopy } from "./types";

export const zh: SiteCopy = {
  ui: {
    locale: "zh",
    brand: "AI 3D Compare",
    nav: {
      home: "首页",
      tools: "工具",
      meshy: "Meshy 定价",
      tripo: "Tripo 定价",
      studio: "3D AI Studio 定价",
      rodin: "Hyper3D Rodin 定价",
      compare: "对比",
      pricing: "定价",
      calculator: "计算器",
      submit: "申请收录",
      advertise: "广告 / 赞助",
      about: "关于本站",
      contact: "联系我们",
      privacy: "隐私政策",
      affiliate: "联盟披露",
      menu: "菜单",
      skip: "跳到正文",
      language: "语言",
    },
    properties: {
      lastVerified: "最近核验",
      toolsCovered: "覆盖工具",
      scope: "对比范围",
      pricingModel: "计费方式",
    },
    toolsCoveredValue: "Meshy 7.5 · Tripo H3.1 / H3.5 · 3D AI Studio · Hyper3D Rodin",
    scopeValue: "积分、贴图、绑定、API",
    pricingModelValue: "月度积分 + API 按次计费",
    jump: {
      calculator: "计算器",
      table: "对照表",
      breakdown: "拆解",
      verdict: "结论",
      pipeline: "流程",
    },
    calloutTakeaway:
      "Meshy 7.5 做出能用的模型，通常要 30–35 积分，不是 20。网页端骨骼绑定是 0 积分。Tripo H3.5 生成 30 积分，绑定再加 20。",
    calloutWarning:
      "Meshy 月度积分月底清零，不能结转。只有 Extra Credits 不过期。买年付前，先把两边价目表再核一遍。",
    calculator: {
      heading: "月度成本计算器",
      note: "Meshy 付费档默认 Ultra 2K，所以白模在贴图前就是 25 积分。Studio 积分和 API 美元是两套账。Studio 没有已核验的单独 8K 加价；API 的 8K 每次 $0.60。",
      models: "每月模型数",
      texture: "贴图分辨率",
      meshOnly: "只要网格",
      texture2k: "2K / 4K PBR",
      texture8k: "8K",
      rigging: "每个模型都做骨骼绑定",
      smartUv: "计入 Smart UV（Tripo Studio +20 积分）",
      smartMesh: "计入 Smart Mesh P2.0 / 四边面重拓扑（Tripo +100 积分；Meshy 网页端重拓扑仍是 0）",
      calculate: "更新估算",
      meshy: "Meshy 7.5 网页端",
      tripo: "Tripo H3.5 Studio",
      api: "Tripo H3.5 API $",
      creditsUnit: "积分",
      meshyNote: "单模型 {per} 积分。{texture} 即使勾选 Smart Mesh，网页端重拓扑仍是 0；绑定和基础动画也是 0。",
      tripoNote: "单模型 {per} 积分。H3.5 Preview 为 30 积分。{texture} 勾选后 Smart UV +20，Smart Mesh P2.0 +100，绑定 +20。",
      apiNote: "H3.5 文生/图生 3D 每次 {per}。{texture} API 按次计费，最低充 $1。",
      meshyTextureNone: "只要网格，不加贴图。",
      meshyTexture2k: "2K/4K 贴图 +10 积分。",
      meshyTexture8k: "8K 贴图 +15 积分。",
      tripoTextureNone: "后道工序之前，Studio 生成仍是 30 积分。",
      tripoTexture2k: "Studio 贴图视后道工序而定；已核验的 H3.5 Preview 仍是 30 积分。",
      tripoTexture8k: "Studio 没有已核验的单独 8K 加价，所以只选 8K 不会让 Studio 合计上涨。",
      apiTextureNone: "无贴图的 H3.5 每次 $0.30。",
      apiTexture2k: "标准贴图每次 $0.40。",
      apiTexture8k: "8K Ultra 是标准贴图 $0.40 再加 $0.20，合计 $0.60。",
      barLabel: "积分对比条",
      presetLabel: "快捷数量",
      bestFit: "当前用量更合适的选择",
      bestMeshy: "这组条件下 Meshy 7.5 网页积分更合适，尤其是要做绑定的时候。",
      bestTripo: "这组条件下，贴图量产更适合 Tripo H3.5 的 Studio 积分。",
      visitMeshy: "免费试用 Meshy ↗",
      visitTripo: "试用 Tripo AI ↗",
    },
    pipeline: {
      heading: "积分扣在哪一步",
      intro: "流程都是这 4 步，扣费点不一样。Meshy 网页端重拓扑和绑定免费；Tripo Studio 后道工序继续扣积分。",
      alt: "四段 3D 流程：线框网格、粘土重拓扑、PBR 贴图头盔、绑定骨架与导出资产",
      stages: [
        {
          title: "白模 / 网格生成",
          meshy: "20 积分；付费档 Ultra 2K 默认 25",
          tripo: "H3.5 Preview：Studio 30 积分",
        },
        {
          title: "重拓扑",
          meshy: "网页端重拓扑：0 积分",
          tripo: "Smart UV：20 · Smart Mesh P2.0：100",
        },
        {
          title: "PBR 贴图",
          meshy: "2K/4K +10 · 8K +15 积分",
          tripo: "API H3.5 含标准贴图：$0.40",
        },
        {
          title: "骨骼绑定 / 导出",
          meshy: "网页端绑定和基础动画：0 积分",
          tripo: "Studio 绑定：20 积分 · 免费档只能导出 H2.5",
        },
      ],
    },
    charts: {
      volumeHeading: "每月 20 / 50 / 100 个模型的积分消耗",
      volumeIntro: "默认条件：付费 Ultra 2K 网格 + 2K/4K 贴图，不含绑定。Meshy 单模型 35 积分，Tripo H3.5 为 30。",
      volumeCaption: "Meshy 7.5 与 Tripo H3.5 月度积分",
      modelsLabel: "个 / 月",
      meshy: "Meshy 7.5",
      tripo: "Tripo H3.5",
      taskHeading: "分任务积分拆解",
      taskIntro: "先看条形差距，再看表格。拉开差距的是骨骼绑定。",
      mesh: "付费默认网格",
      texture: "2K / 4K 贴图加价",
      rigging: "骨骼绑定",
      remesh: "网页重拓扑 / Smart UV",
    },
    pills: {
      commercial: "商用授权",
      attribution: "CC BY 4.0",
      nonCommercial: "不可商用",
      apiYes: "有 API",
      apiNo: "无 API",
      freeTier: "免费档",
      noRollover: "月度积分清零",
      extraNeverExpire: "Extra Credits 不过期",
      zeroCredits: "0 积分",
      bestForGames: "适合游戏绑定",
      bestForFidelity: "适合 H3.5 精度",
      bestForApi: "适合 API 接入",
      bestForPrecision: "适合高精度资产",
      bestForMultiModel: "多模型聚合与 API",
    },
    footerBlurb: "面向 AI 3D 生成器的独立导航目录和真实成本对比站。",
    guides: "指南",
    site: "站点",
    directory: "目录与对比",
    languages: "语言",
    legal: "法律与联盟披露",
    affiliateNote: "部分按钮是联盟链接。结论跟核验过的价目走，不跟佣金走。",
    openMeshy: "查看 Meshy 定价",
    openTripo: "查看 Tripo 定价",
    checkMeshy: "查看 Meshy AI",
    checkTripo: "查看 Tripo AI",
    visitMeshy: "访问 Meshy →",
    visitTripo: "访问 Tripo AI →",
    tryMeshy: "免费试用 Meshy ↗",
    tryTripo: "试用 Tripo AI ↗",
    tryStudio: "试用 3D AI Studio ↗",
    tryRodin: "试用 Hyper3D Rodin ↗",
    sponsored: "赞助",
    pricingBreakdown: "完整定价拆解",
    compareCta: "和另一款对比",
    openCalculator: "打开计算器",
    readVerdict: "看 2026 结论",
  },
  meta: {
    "/": {
      title: "AI 3D Compare：Meshy、Tripo、3D AI Studio、Rodin",
      description:
        "按积分、贴图、绑定和 API 价格，对比 Meshy AI、Tripo AI、3D AI Studio 与 Hyper3D Rodin。核验日期 2026 年 12 月 29 日。",
    },
    "/meshy-ai-pricing": {
      title: "Meshy AI 定价与真实积分成本",
      description:
        "Meshy AI 免费档、Pro、Premium、Ultra、Studio 定价，以及 Meshy 7.5 贴图模型、重拓扑和免费网页绑定的真实积分消耗。",
    },
    "/tripo-ai-pricing": {
      title: "Tripo AI 套餐、积分与 API 定价",
      description:
        "Tripo AI 免费档、Pro、Max、Team，H3.5 Studio 积分消耗，以及 H3.1 / H3.5 API 按次计费。核验日期 2026 年 12 月 29 日。",
    },
    "/3d-ai-studio-pricing": {
      title: "3D AI Studio 定价、积分与 API 成本",
      description:
        "3D AI Studio 免费档、Basic、Studio、Pro，以及 Prism、Meshy、Tripo、Rodin 网页积分和按次 API 美元价。核验日期 2026 年 12 月 29 日。",
    },
    "/hyper3d-rodin-pricing": {
      title: "Hyper3D Rodin 定价、积分与 API 成本",
      description:
        "Hyper3D Rodin 免费档、Education、Creator、Business，Gen-2.5 积分消耗、Business API 美元价，以及 STL / 3MF 导出说明。",
    },
    "/meshy-vs-tripo": {
      title: "Meshy vs Tripo AI（2026）：成本、贴图、绑定",
      description:
        "2026 年 Meshy 与 Tripo 对比：真实积分成本、贴图加价、Meshy 免费网页绑定 vs Tripo 20 积分绑定，以及工作流结论。",
    },
    "/rodin-vs-meshy": {
      title: "Rodin vs Meshy（2026）：成本、绑定、打印导出",
      description:
        "Hyper3D Rodin 与 Meshy 7.5 对比：Creator 积分与 Meshy 网页积分、免费绑定，以及 STL / 3MF 打印导出。",
    },
    "/rodin-vs-tripo": {
      title: "Rodin vs Tripo AI（2026）：精度、积分、API",
      description:
        "Hyper3D Rodin 与 Tripo AI 对比：Gen-2.5 精度与打印导出、H3.5 Studio 积分，以及 Tripo API 美元价。",
    },
    "/3d-ai-studio-vs-meshy": {
      title: "3D AI Studio vs Meshy（2026）：引擎、积分、API",
      description:
        "3D AI Studio 与 Meshy 对比：多引擎工作台积分与 Meshy 7.5 网页积分、免费绑定，以及按次计费的 Studio API。",
    },
    "/3d-ai-studio-vs-tripo": {
      title: "3D AI Studio vs Tripo AI（2026）：积分、引擎、API",
      description:
        "3D AI Studio 与 Tripo AI 对比：聚合工作台积分和 $1 = 100 API 积分，对照 H3.5 Studio 积分与 Tripo API 美元价。",
    },
    "/about": {
      title: "关于本站",
      description:
        "AI 3D Compare 是独立站点，追踪 Meshy AI、Tripo AI、3D AI Studio 与 Hyper3D Rodin 的真实积分和 API 成本。",
    },
    "/contact": {
      title: "联系我们",
      description: "定价更正、合作或隐私问题，请写信到 hello@ai3dcompare.com。",
    },
    "/privacy": {
      title: "隐私政策",
      description: "ai3dcompare.com 隐私政策：静态对比站、本地计算器、联盟链接与常规托管日志。",
    },
    "/affiliate-disclosure": {
      title: "联盟披露",
      description:
        "AI 3D Compare 可能通过 Meshy AI、Tripo AI、3D AI Studio 与 Hyper3D Rodin 的联盟链接获得佣金。成本表只依据核验定价。",
    },
    "/submit": {
      title: "申请收录 AI 3D 工具",
      description: "申请收录可核验公开定价和导出规格的 AI 3D 生成器。标准收录免费审核。",
    },
    "/advertise": {
      title: "广告与赞助",
      description: "可用带赞助标记的卡片、精选位或邮件赞助出现在 AI 3D Compare。赞助不会改排名或计算器算法。",
    },
  },
};
