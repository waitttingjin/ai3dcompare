import type { SiteCopy } from "./types";

export const zh: SiteCopy = {
  ui: {
    locale: "zh",
    brand: "AI 3D Compare",
    nav: {
      home: "首页",
      meshy: "Meshy 定价",
      tripo: "Tripo 定价",
      compare: "Meshy vs Tripo",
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
    toolsCoveredValue: "Meshy 7.5 · Tripo H3.1 / H3.5",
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
      note: "Meshy 付费档默认 Ultra 2K，所以白模在贴图前就是 25 积分。Studio 积分和 API 美元是两套账。",
      models: "每月模型数",
      texture: "贴图分辨率",
      meshOnly: "只要网格",
      texture2k: "2K / 4K PBR",
      texture8k: "8K",
      rigging: "每个模型都做骨骼绑定",
      calculate: "更新估算",
      meshy: "Meshy 7.5 网页端",
      tripo: "Tripo H3.5 Studio",
      api: "Tripo H3.5 API",
      creditsUnit: "积分",
      meshyNote: "单模型 {per} 积分。网页端重拓扑、绑定、基础动画都是 0 积分。",
      tripoNote: "单模型 {per} 积分。H3.5 Preview 为 30 积分，Studio 绑定再加 20。",
      apiNote: "H3.5 文生/图生 3D 每次 {per}。API 按次计费，最低充 $1。",
      barLabel: "积分对比条",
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
    },
    footerBlurb: "面向重计算 AI 3D 生成器的独立成本笔记。",
    guides: "指南",
    site: "站点",
    affiliateNote: "部分按钮是联盟链接。结论跟核验过的价目走，不跟佣金走。",
    openMeshy: "查看 Meshy 定价",
    openTripo: "查看 Tripo 定价",
    checkMeshy: "查看 Meshy AI",
    checkTripo: "查看 Tripo AI",
    compareCta: "和另一款对比",
    openCalculator: "打开计算器",
    readVerdict: "看 2026 结论",
  },
  meta: {
    "/": {
      title: "AI 3D Compare：Meshy 和 Tripo 的真实成本",
      description:
        "按积分消耗、PBR 贴图、骨骼绑定和 API 按次计费，对比 Meshy AI 与 Tripo AI。含 2026 年 12 月 29 日核验的月度计算器。",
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
    "/meshy-vs-tripo": {
      title: "Meshy vs Tripo AI（2026）：成本、贴图、绑定",
      description:
        "2026 年 Meshy 与 Tripo 对比：真实积分成本、贴图加价、Meshy 免费网页绑定 vs Tripo 20 积分绑定，以及工作流结论。",
    },
    "/about": {
      title: "关于本站",
      description:
        "AI 3D Compare 是独立站点，追踪 Meshy AI、Tripo AI 等重计算 3D 生成器的真实积分和 API 成本。",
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
        "AI 3D Compare 可能通过 Meshy AI 与 Tripo AI 联盟链接获得佣金。成本表只依据核验定价，不看佣金高低。",
    },
  },
};
