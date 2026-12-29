import type { SiteCopy } from "./types";

export const en: SiteCopy = {
  ui: {
    locale: "en",
    brand: "AI 3D Compare",
    nav: {
      home: "Home",
      tools: "Tools",
      meshy: "Meshy Pricing",
      tripo: "Tripo Pricing",
      compare: "Compare",
      pricing: "Pricing",
      calculator: "Calculator",
      submit: "Submit a Tool",
      advertise: "Advertise / Sponsor",
      about: "About",
      contact: "Contact",
      privacy: "Privacy",
      affiliate: "Affiliate disclosure",
      menu: "Menu",
      skip: "Skip to main content",
      language: "Language",
    },
    properties: {
      lastVerified: "Last Verified",
      toolsCovered: "Tools Covered",
      scope: "Scope",
      pricingModel: "Pricing Model",
    },
    toolsCoveredValue: "Meshy 7.5 · Tripo H3.1 / H3.5",
    scopeValue: "Credits, textures, rigging, API",
    pricingModelValue: "Monthly credits + API pay-as-you-go",
    jump: {
      calculator: "Calculator",
      table: "Database",
      breakdown: "Breakdown",
      verdict: "Verdict",
      pipeline: "Pipeline",
    },
    calloutTakeaway:
      "A production Meshy 7.5 model usually costs 30–35 credits, not 20. Web rigging stays at 0 credits. Tripo H3.5 is 30 Studio credits, then 20 more to rig.",
    calloutWarning:
      "Meshy monthly credits expire at month-end and do not roll over. Only Extra Credits never expire. Recheck both meters before you buy an annual plan.",
    calculator: {
      heading: "Monthly cost calculator",
      note: "Paid Meshy plans default to Ultra 2K, so the mesh starts at 25 credits before texture. Studio credits and API dollars are separate meters.",
      models: "Models per month",
      texture: "Texture resolution",
      meshOnly: "Mesh only",
      texture2k: "2K / 4K PBR",
      texture8k: "8K",
      rigging: "Include rigging on every model",
      calculate: "Update estimate",
      meshy: "Meshy 7.5 Web",
      tripo: "Tripo H3.5 Studio",
      api: "Tripo H3.5 API $",
      creditsUnit: "credits",
      meshyNote: "{per} credits per asset. Web remesh, rigging, and basic animate stay at 0 credits.",
      tripoNote: "{per} credits per asset. H3.5 Preview is 30 credits; Studio rigging adds 20.",
      apiNote: "{per} per H3.5 Text or Image-to-3D task. API billing is pay-as-you-go from $1.",
      barLabel: "Live credit comparison",
      presetLabel: "Quick presets",
      bestFit: "Best fit for this workload",
      bestMeshy: "Meshy 7.5 wins this run on web credits, especially if you rig.",
      bestTripo: "Tripo H3.5 wins this run on Studio credits for textured volume.",
      visitMeshy: "Try Meshy Free ↗",
      visitTripo: "Try Tripo AI ↗",
    },
    pipeline: {
      heading: "Where credits get charged",
      intro: "Same 4-stage pipeline. Different meters. Meshy web remesh and rigging stay free; Tripo Studio bills those later steps.",
      alt: "Four-stage 3D pipeline: wireframe mesh, clay retopology, PBR textured helmet, then rigging skeleton and exported asset",
      stages: [
        {
          title: "Base Mesh",
          meshy: "20 credits, or 25 on the paid Ultra 2K default",
          tripo: "H3.5 Preview: 30 Studio credits",
        },
        {
          title: "Remesh / Retopo",
          meshy: "Web remesh: 0 credits",
          tripo: "Smart UV: 20 · Smart Mesh P2.0: 100",
        },
        {
          title: "PBR Texture",
          meshy: "+10 credits at 2K/4K · +15 at 8K",
          tripo: "API H3.5 standard texture: $0.40 total",
        },
        {
          title: "Rigging / Export",
          meshy: "Web rigging and basic animate: 0 credits",
          tripo: "Studio rigging: 20 credits · Free export is H2.5 only",
        },
      ],
    },
    charts: {
      volumeHeading: "Monthly credit burn at 20 / 50 / 100 models",
      volumeIntro: "Default run: paid Ultra 2K mesh + 2K/4K texture, no rigging. Meshy is 35 credits per asset. Tripo H3.5 is 30.",
      volumeCaption: "Meshy 7.5 vs Tripo H3.5 monthly credits",
      modelsLabel: "models / mo",
      meshy: "Meshy 7.5",
      tripo: "Tripo H3.5",
      taskHeading: "Per-task credit breakdown",
      taskIntro: "Scan the gap before you read the tables. Rigging is the sharpest workflow split.",
      mesh: "Paid default mesh",
      texture: "2K / 4K texture add-on",
      rigging: "Rigging",
      remesh: "Web remesh / Smart UV",
    },
    pills: {
      commercial: "Commercial Use",
      attribution: "CC BY 4.0",
      nonCommercial: "Non-commercial",
      apiYes: "API",
      apiNo: "No API",
      freeTier: "Free Tier",
      noRollover: "No Rollover",
      extraNeverExpire: "Extra Credits never expire",
      zeroCredits: "0 Credits",
      bestForGames: "Best for game rigs",
      bestForFidelity: "Best for H3.5 fidelity",
      bestForApi: "Best for API apps",
    },
    footerBlurb: "Independent directory and real-cost hub for AI 3D generators.",
    guides: "Guides",
    site: "Site",
    directory: "Directory & Comparisons",
    languages: "Languages",
    legal: "Legal & Affiliate",
    affiliateNote: "Affiliate links may earn a commission. Verdicts follow the verified meter, not the payout.",
    openMeshy: "Open Meshy pricing",
    openTripo: "Open Tripo pricing",
    checkMeshy: "Check Meshy AI",
    checkTripo: "Check Tripo AI",
    visitMeshy: "Visit Meshy →",
    visitTripo: "Visit Tripo AI →",
    tryMeshy: "Try Meshy Free ↗",
    tryTripo: "Try Tripo AI ↗",
    sponsored: "Sponsored",
    pricingBreakdown: "Full Pricing Breakdown",
    compareCta: "Compare with the other tool",
    openCalculator: "Open the calculator",
    readVerdict: "Read the 2026 verdict",
  },
  meta: {
    "/": {
      title: "AI 3D Compare: Meshy vs Tripo real cost",
      description:
        "Directory and cost hub for Meshy AI and Tripo AI. Compare real credits, PBR textures, rigging, and API prices. Verified Dec 29, 2026.",
    },
    "/meshy-ai-pricing": {
      title: "Meshy AI Pricing and Real Credit Cost",
      description:
        "Meshy AI pricing for Free, Pro, Premium, Ultra, and Studio, plus the real Meshy 7.5 credit cost of textured models, remesh, and free web rigging.",
    },
    "/tripo-ai-pricing": {
      title: "Tripo AI Plans, Credits, and API Pricing",
      description:
        "Tripo AI pricing for Free, Pro, Max, and Team, plus H3.5 Studio credit costs and H3.1 / H3.5 API prices verified Dec 29, 2026.",
    },
    "/meshy-vs-tripo": {
      title: "Meshy vs Tripo AI (2026): Cost, Textures, Rigging",
      description:
        "Meshy vs Tripo AI in 2026: real credit cost, texture add-ons, free Meshy web rigging vs 20-credit Tripo rigging, and a workflow verdict.",
    },
    "/about": {
      title: "About",
      description:
        "AI 3D Compare is an independent site that tracks real credit and API costs for Meshy AI, Tripo AI, and later heavy-compute 3D generators.",
    },
    "/contact": {
      title: "Contact",
      description: "Contact AI 3D Compare at hello@ai3dcompare.com for corrections, partnership questions, or pricing updates.",
    },
    "/privacy": {
      title: "Privacy",
      description:
        "Privacy policy for ai3dcompare.com: a static comparison site with a local calculator, affiliate links, and standard hosting logs.",
    },
    "/affiliate-disclosure": {
      title: "Affiliate disclosure",
      description:
        "AI 3D Compare may earn commissions from Meshy AI and Tripo AI affiliate links. Cost tables stay based on verified pricing, not payout rates.",
    },
    "/submit": {
      title: "Submit an AI 3D Tool",
      description:
        "Submit an AI 3D generator for directory review. Standard listings are free when public pricing and export specs can be verified.",
    },
    "/advertise": {
      title: "Advertise and Sponsor",
      description:
        "Sponsor AI 3D Compare with a labeled Sponsored card, featured slot, or newsletter placement. Sponsorship never changes rankings or calculator math.",
    },
  },
};
