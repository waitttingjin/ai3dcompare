import type { Locale, PagePath } from "../lib/locale";

export interface NavCopy {
  home: string;
  tools: string;
  meshy: string;
  tripo: string;
  studio: string;
  rodin: string;
  meshyVsTripo: string;
  rodinVsMeshy: string;
  rodinVsTripo: string;
  studioVsMeshy: string;
  studioVsTripo: string;
  compare: string;
  pricing: string;
  calculator: string;
  commercialUse: string;
  priceWatch: string;
  submit: string;
  advertise: string;
  advertiseShort: string;
  about: string;
  aboutMethodology: string;
  contact: string;
  privacy: string;
  terms: string;
  affiliate: string;
  llmsTxt: string;
  menu: string;
  skip: string;
  language: string;
}

export interface PropertyCopy {
  lastVerified: string;
  toolsCovered: string;
  scope: string;
  pricingModel: string;
}

export interface CalculatorCopy {
  heading: string;
  note: string;
  models: string;
  texture: string;
  meshOnly: string;
  texture2k: string;
  texture8k: string;
  rigging: string;
  smartUv: string;
  smartMesh: string;
  calculate: string;
  meshy: string;
  tripo: string;
  api: string;
  studio: string;
  rodin: string;
  creditsUnit: string;
  meshyNote: string;
  tripoNote: string;
  apiNote: string;
  studioNote: string;
  rodinNote: string;
  studioTextureNone: string;
  studioTextureOn: string;
  studioRiggingOn: string;
  studioRiggingOff: string;
  studioRetopoNote: string;
  rodinTextureNote: string;
  rodinRiggingNote: string;
  rodinRetopoNote: string;
  metersNote: string;
  meshyTextureNone: string;
  meshyTexture2k: string;
  meshyTexture8k: string;
  tripoTextureNone: string;
  tripoTexture2k: string;
  tripoTexture8k: string;
  apiTextureNone: string;
  apiTexture2k: string;
  apiTexture8k: string;
  barLabel: string;
  presetLabel: string;
  bestFit: string;
  bestMeshy: string;
  bestTripo: string;
  visitMeshy: string;
  visitTripo: string;
  visitStudio: string;
  visitRodin: string;
}

export interface PipelineCopy {
  heading: string;
  intro: string;
  alt: string;
  stages: { title: string; meshy: string; tripo: string }[];
}

export interface ChartCopy {
  volumeHeading: string;
  volumeIntro: string;
  volumeCaption: string;
  modelsLabel: string;
  meshy: string;
  tripo: string;
  taskHeading: string;
  taskIntro: string;
  mesh: string;
  texture: string;
  rigging: string;
  remesh: string;
}

export interface UiCopy {
  locale: Locale;
  brand: string;
  nav: NavCopy;
  properties: PropertyCopy;
  toolsCoveredValue: string;
  scopeValue: string;
  pricingModelValue: string;
  jump: { calculator: string; table: string; breakdown: string; verdict: string; pipeline: string };
  calloutTakeaway: string;
  calloutWarning: string;
  calculator: CalculatorCopy;
  pipeline: PipelineCopy;
  charts: ChartCopy;
  pills: {
    commercial: string;
    attribution: string;
    nonCommercial: string;
    apiYes: string;
    apiNo: string;
    freeTier: string;
    noRollover: string;
    extraNeverExpire: string;
    zeroCredits: string;
    bestForGames: string;
    bestForFidelity: string;
    bestForApi: string;
    bestForPrecision: string;
    bestForMultiModel: string;
  };
  footerBlurb: string;
  footerDisclaimer: string;
  footerCopyright: string;
  guides: string;
  site: string;
  comparisons: string;
  comparisonsGuides: string;
  toolsPricing: string;
  resources: string;
  aboutLegal: string;
  languages: string;
  legal: string;
  affiliateNote: string;
  openMeshy: string;
  openTripo: string;
  checkMeshy: string;
  checkTripo: string;
  visitMeshy: string;
  visitTripo: string;
  tryMeshy: string;
  tryTripo: string;
  tryStudio: string;
  tryRodin: string;
  studioPromo: string;
  studioPromoCode: string;
  sponsored: string;
  pricingBreakdown: string;
  compareCta: string;
  openCalculator: string;
  readVerdict: string;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface SiteCopy {
  ui: UiCopy;
  meta: Record<PagePath, PageMeta>;
}
