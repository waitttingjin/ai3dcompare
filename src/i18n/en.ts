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
      studio: "3D AI Studio Pricing",
      rodin: "Hyper3D Rodin Pricing",
      meshyVsTripo: "Meshy vs Tripo",
      rodinVsMeshy: "Rodin vs Meshy",
      rodinVsTripo: "Rodin vs Tripo",
      studioVsMeshy: "3D AI Studio vs Meshy",
      studioVsTripo: "3D AI Studio vs Tripo",
      compare: "Compare",
      pricing: "Pricing",
      calculator: "Calculator",
      commercialUse: "Commercial Use",
      priceWatch: "Price Watch",
      submit: "Submit a Tool",
      advertise: "Advertise / Sponsor",
      advertiseShort: "Advertise",
      about: "About",
      aboutMethodology: "About & Methodology",
      contact: "Contact",
      privacy: "Privacy",
      terms: "Terms",
      affiliate: "Affiliate Disclosure",
      llmsTxt: "llms.txt",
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
    toolsCoveredValue: "Meshy 7.5 · Tripo H3.1 / H3.5 · 3D AI Studio · Hyper3D Rodin",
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
      note: "Paid Meshy plans default to Ultra 2K, so the mesh starts at 25 credits before texture. Tripo Studio credits and API dollars are separate meters. 3D AI Studio and Hyper3D Rodin use their own verified credit tables, so those totals are shown beside Meshy and Tripo rather than forced onto the same meter.",
      models: "Models per month",
      texture: "Texture resolution",
      meshOnly: "Mesh only",
      texture2k: "2K / 4K PBR",
      texture8k: "8K",
      rigging: "Include rigging on every model",
      smartUv: "Include Smart UV (+20 Tripo Studio credits)",
      smartMesh: "Include Smart Mesh P2.0 / quad retopo (+100 Tripo credits; Meshy web remesh stays 0)",
      calculate: "Update estimate",
      meshy: "Meshy 7.5 Web",
      tripo: "Tripo H3.5 Studio",
      api: "Tripo H3.5 API $",
      studio: "3D AI Studio · Prism 3.1",
      rodin: "Hyper3D Rodin",
      creditsUnit: "credits",
      meshyNote: "{per} credits per asset. {texture} Web remesh stays 0 even with Smart Mesh selected; rigging and basic animate stay 0.",
      tripoNote: "{per} credits per asset. H3.5 Preview is 30 credits. {texture} Smart UV adds 20, Smart Mesh P2.0 adds 100, and rigging adds 20 when selected.",
      apiNote: "{per} per H3.5 Text or Image-to-3D task. {texture} API billing is pay-as-you-go from $1.",
      studioNote: "{per} credits per asset on Prism 3.1. {texture} {rigging} {retopo}",
      rodinNote: "{per} credit per standard model. {texture} {rigging} {retopo}",
      studioTextureNone: "Mesh only; AI Texture / PBR is not added.",
      studioTextureOn: "AI Texture / PBR adds 20–35 credits; this site has no verified 2K vs 8K split for that range.",
      studioRiggingOn: "Rigging adds 15–20 credits.",
      studioRiggingOff: "Rigging is not included.",
      studioRetopoNote: "Base Remesh stays 0. Smart UV and Smart Mesh P2.0 are Tripo Studio meters and are not applied here.",
      rodinTextureNote: "Creator includes HD and custom textures. This site has no verified separate 2K or 8K web credit add-on, so the texture toggle does not change the 0.5-credit standard-model meter.",
      rodinRiggingNote: "API rigging is 0.5 credit. A separate web rigging credit add-on is not listed on the verified Rodin pricing table.",
      rodinRetopoNote: "Smart UV and Smart Mesh P2.0 are Tripo Studio meters and are not applied to Rodin.",
      metersNote: "Meshy and Tripo Studio credits can be compared with each other. 3D AI Studio and Rodin credits are different units, so this calculator does not pick a winner across all four tools.",
      meshyTextureNone: "Mesh only, no texture add-on.",
      meshyTexture2k: "2K/4K texture adds 10 credits.",
      meshyTexture8k: "8K texture adds 15 credits.",
      tripoTextureNone: "Studio generation stays 30 credits before optional later steps.",
      tripoTexture2k: "Studio texturing varies by later steps; the verified H3.5 Preview meter stays 30 credits.",
      tripoTexture8k: "Studio has no verified separate 8K credit add-on, so the Studio total does not jump just because 8K is selected.",
      apiTextureNone: "Untextured H3.5 is $0.30.",
      apiTexture2k: "Standard texture is $0.40.",
      apiTexture8k: "8K Ultra is standard texture $0.40 + $0.20 = $0.60.",
      barLabel: "Live credit comparison",
      presetLabel: "Quick presets",
      bestFit: "Best fit for this workload",
      bestMeshy: "Meshy 7.5 wins this run on web credits, especially if you rig.",
      bestTripo: "Tripo H3.5 wins this run on Studio credits for textured volume.",
      visitMeshy: "Try Meshy Free ↗",
      visitTripo: "Try Tripo AI ↗",
      visitStudio: "Try 3D AI Studio ↗",
      visitRodin: "Try Hyper3D Rodin ↗",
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
      bestForPrecision: "Best for high-precision",
      bestForMultiModel: "Multi-model & API",
    },
    footerBlurb: "Independent directory and real-cost hub for AI 3D generators.",
    footerDisclaimer:
      "Data checked against each vendor's official pricing page. Some links are affiliate links.",
    footerCopyright: "© 2026 AI 3D Compare · ai3dcompare.com",
    guides: "Guides",
    site: "Site",
    comparisons: "Comparisons",
    comparisonsGuides: "Comparisons & Guides",
    toolsPricing: "Tools / Pricing",
    resources: "Resources",
    aboutLegal: "About & Legal",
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
    tryStudio: "Try 3D AI Studio ↗",
    tryRodin: "Try Hyper3D Rodin ↗",
    studioPromo: "Use code {code} for 20% off your first month",
    studioPromoCode: "PARTNER-T38PZ",
    sponsored: "Sponsored",
    pricingBreakdown: "Full Pricing Breakdown",
    compareCta: "Compare with the other tool",
    openCalculator: "Open the calculator",
    readVerdict: "Read the 2026 verdict",
  },
  meta: {
    "/": {
      title: "AI 3D Compare: Meshy, Tripo, 3D AI Studio, Rodin",
      description:
        "Directory and cost hub for Meshy AI, Tripo AI, 3D AI Studio, and Hyper3D Rodin. Compare real credits, textures, rigging, and API prices. Verified Dec 29, 2026.",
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
    "/3d-ai-studio-pricing": {
      title: "3D AI Studio Pricing, Credits, and API Cost",
      description:
        "3D AI Studio pricing for Free, Basic, Studio, and Pro, plus Prism, Meshy, Tripo, and Rodin web credits and pay-as-you-go API dollars verified Dec 29, 2026.",
    },
    "/hyper3d-rodin-pricing": {
      title: "Hyper3D Rodin Pricing, Credits, and API Cost",
      description:
        "Hyper3D Rodin pricing for Free, Education, Creator, and Business, plus Gen-2.5 credit costs, Business API dollars, and STL / 3MF export notes.",
    },
    "/meshy-vs-tripo": {
      title: "Meshy vs Tripo AI (2026): Cost, Textures, Rigging",
      description:
        "Meshy vs Tripo AI in 2026: real credit cost, texture add-ons, free Meshy web rigging vs 20-credit Tripo rigging, and a workflow verdict.",
    },
    "/rodin-vs-meshy": {
      title: "Rodin vs Meshy (2026): Cost, Rigging, Print Export",
      description:
        "Hyper3D Rodin vs Meshy 7.5: Creator credits vs Meshy web credits, free Meshy rigging vs Rodin 0.5-credit API rigging, and STL / 3MF print export.",
    },
    "/rodin-vs-tripo": {
      title: "Rodin vs Tripo AI (2026): Fidelity, Credits, API",
      description:
        "Hyper3D Rodin vs Tripo AI: Gen-2.5 precision and print export vs H3.5 Studio credits and Tripo API dollars, with a workflow verdict.",
    },
    "/3d-ai-studio-vs-meshy": {
      title: "3D AI Studio vs Meshy (2026): Engines, Credits, API",
      description:
        "3D AI Studio vs Meshy: multi-model workspace credits vs native Meshy 7.5 web credits, free Meshy rigging, and pay-as-you-go Studio API dollars.",
    },
    "/3d-ai-studio-vs-tripo": {
      title: "3D AI Studio vs Tripo AI (2026): Credits, Engines, API",
      description:
        "3D AI Studio vs Tripo AI: aggregator web credits and $1 = 100 API credits vs Tripo H3.5 Studio credits and dollar-priced Tripo API tasks.",
    },
    "/about": {
      title: "About AI 3D Compare and Editorial Methodology",
      description:
        "Independent, non-affiliated notes on Meshy, Tripo, 3D AI Studio, and Hyper3D Rodin. Pricing and credits are checked against each vendor's official pricing page.",
    },
    "/contact": {
      title: "Contact",
      description: "Contact AI 3D Compare at hello@ai3dcompare.com for corrections, partnership questions, or pricing updates.",
    },
    "/privacy": {
      title: "Privacy Policy",
      description:
        "Privacy policy for ai3dcompare.com: GA4 G-KFYY46ZJ96, Cloudflare Web Analytics, a local calculator, and no sale of personal data.",
    },
    "/terms": {
      title: "Terms of Use and Pricing Disclaimer",
      description:
        "Terms of use for AI 3D Compare. Prices and credit rules may change. Always confirm the live vendor pricing page before you buy.",
    },
    "/affiliate-disclosure": {
      title: "Affiliate Disclosure",
      description:
        "Some outbound links are affiliate links. AI 3D Compare may earn a commission at no extra cost to you. Rankings and calculator math stay independent.",
    },
    "/price-watch": {
      title: "Price Watch: Verified Pricing and Credit Log",
      description:
        "December 2026 verified pricing and credit-reset notes for Meshy, Tripo, 3D AI Studio, and Hyper3D Rodin. Report a price change to hello@ai3dcompare.com.",
    },
    "/commercial-use": {
      title: "Commercial Use and License Matrix",
      description:
        "Free vs paid commercial rights, attribution, public vs private models, and export formats for Meshy, Tripo, 3D AI Studio, and Hyper3D Rodin.",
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
