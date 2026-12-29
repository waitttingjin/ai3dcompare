import snapshotJson from "../../data/pricing-snapshot.json";
import { numberLocale, type Locale } from "./locale";

interface MeshyPaidPlan {
  id: string;
  name: string;
  priceMonthlyUsd: number;
  creditsPerMonth: number;
  creditsNote?: string;
  commercialUse: boolean;
  concurrentTasks: number;
  apiAccess: boolean;
}

interface TripoFreePlan {
  id: "free";
  name: string;
  priceMonthlyUsd: number;
  creditsPerMonth: number;
  approxBasicModels: number;
  commercialUse: boolean;
  publicModels: boolean;
  export: string;
  editHistory: string;
  concurrentTasks: number;
}

interface TripoPaidPlan {
  id: "pro" | "max";
  name: string;
  priceMonthlyUsd: number;
  priceYearlyUsd: number;
  creditsPerMonth: number;
  approxBasicModels: number;
  commercialUse: boolean;
  concurrentTasks: number;
}

interface TripoTeamPlan {
  id: "team";
  name: string;
  pricePerSeatMonthlyUsd: number;
  pricePerSeatMonthlyBilledAnnuallyUsd: number;
  creditsPerSeat: number;
  commercialUse: boolean;
}

interface StudioPaidPlan {
  id: string;
  name: string;
  priceMonthlyUsd: number;
  firstMonthUsd?: number;
  priceYearlyUsd: number;
  priceYearlyMonthlyUsd: number;
  creditsPerMonth: number;
  teamSeats?: number;
  commercialUse: boolean;
}

interface RodinPaidPlan {
  id: string;
  name: string;
  priceMonthlyUsd: number;
  priceYearlyUsd: number;
  priceYearlyMonthlyUsd: number;
  creditsPerMonth: number;
  approxStandardModels?: number;
  usdPerCreditMonthly?: number;
  usdPerCreditAnnual?: number;
  apiAccess?: boolean;
  apiRpmMin?: number;
  apiRpmMax?: number;
  maxMonthlyUsd?: number;
  maxCredits?: number;
}

export interface PricingSnapshot {
  verifiedAt: string;
  verifiedAtLabel: string;
  currency: string;
  notes: string[];
  sources: {
    meshyPricing: string;
    meshyWebCredits: string;
    meshyApiCredits: string;
    tripoPricing: string;
    tripoStudioCredits: string;
    tripoApiPricing: string;
    studioPricing: string;
    studioHome: string;
    rodinPricing: string;
    rodinDocs: string;
  };
  meshy: {
    product: string;
    model: string;
    homepage: string;
    free: {
      priceMonthlyUsd: number;
      creditsPerMonth: number;
      commercialUse: string;
      apiAccess: boolean;
      apiAccessNote: string;
      concurrentTasks: number;
    };
    paidPlans: MeshyPaidPlan[];
    creditRules: {
      monthlyCreditsExpireAtMonthEnd: boolean;
      monthlyCreditsRollOver: boolean;
      extraCreditsNeverExpire: boolean;
    };
    webCreditCosts: {
      textOrImageTo3dBaseMesh: number;
      paidDefaultUltra2kMesh: number;
      paidDefaultNote: string;
      texture2kOr4k: number;
      texture8k: number;
      lowPoly: number;
      modelEdit: number;
      webRemesh: number;
      webRigging: number;
      webBasicAnimate: number;
    };
    takeaways: {
      productionTexturedModelCreditsMin: number;
      productionTexturedModelCreditsMax: number;
      productionTexturedModelNote: string;
    };
    affiliate: {
      network: string;
      commission: string;
    };
  };
  tripo: {
    product: string;
    models: string[];
    homepage: string;
    plans: [TripoFreePlan, TripoPaidPlan, TripoPaidPlan, TripoTeamPlan];
    studioCreditCosts: {
      h31h30h25: number;
      h35Preview: number;
      smartMeshP20: number;
      smartUv: number;
      rigging: number;
      textToAnimation: number;
      segmentation: number;
    };
    api: {
      payAsYouGoFromUsd: number;
      h31: {
        textTo3dUsd: number;
        textTo3dWithStandardTextureUsd: number;
        imageTo3dUsd: number;
        imageTo3dWithStandardTextureUsd: number;
      };
      h35: {
        textOrImageTo3dUsd: number;
        textOrImageTo3dWithStandardTextureUsd: number;
      };
      addons: {
        hdTextureUsd: number;
        ultra8kTextureUsd: number;
        hdGeometryUsdMin: number;
        hdGeometryUsdMax: number;
      };
    };
    affiliate: {
      network: string;
      commission: string;
    };
  };
  calculator: {
    defaults: {
      modelsPerMonth: number;
      texture: string;
      rigging: boolean;
      smartUv: boolean;
      smartMesh: boolean;
      meshyPlanContext: string;
    };
    meshy: {
      meshCreditsPaidDefault: number;
      texture2k4kCredits: number;
      texture8kCredits: number;
      riggingCredits: number;
      remeshCredits: number;
    };
    tripoStudio: {
      h35Credits: number;
      riggingCredits: number;
      smartUvCredits: number;
      smartMeshCredits: number;
    };
    tripoApiH35: {
      untexturedUsd: number;
      standardTextureUsd: number;
      texture8kUsd: number;
    };
  };
  studio: {
    product: string;
    homepage: string;
    positioning: string;
    free: {
      priceMonthlyUsd: number;
      signupCreditsNote: string;
      commercialUse: boolean;
      storageMonths: number;
    };
    paidPlans: StudioPaidPlan[];
    creditPacks: {
      credits: number;
      priceUsd: number;
      usdPerHundred: number;
      validDays: number;
    }[];
    webCreditCosts: Record<string, number>;
    api: {
      creditsPerUsd: number;
      subscriptionRequired: boolean;
      purchasedCreditsValidDays: number;
      prism31TextUsd: number;
      prism31ImageUsd: number;
      prism35Usd: number;
      meshy75Usd: number;
      rodinGen2Usd: number;
      hunyuanRapidUsd: number;
      hunyuanRapidPbrUsd: number;
      meshyRiggingUsd: number;
      tripoRiggingUsd: number;
    };
    exports: string[];
    creditRules: {
      subscriptionCreditsRollOver: boolean;
      paidStorageMonths: number;
      failedGenerationsRefunded: boolean;
    };
  };
  rodin: {
    product: string;
    homepage: string;
    models: string[];
    free: {
      priceMonthlyUsd: number;
      privateAssets: number;
      apiAccess: boolean;
      commercialExport: boolean;
    };
    paidPlans: RodinPaidPlan[];
    directCreditUsd: number;
    apiCreditCosts: Record<string, number>;
    apiUsd: Record<string, number>;
    exports: string[];
    creditRules: {
      subscriptionCreditsExpireAtPeriodEnd: boolean;
      directCreditsExpire: boolean;
      failedApiTasksRefunded: boolean;
    };
  };
}

export const pricing = snapshotJson as unknown as PricingSnapshot;

export const verifiedLabel = `Last verified: ${pricing.verifiedAtLabel}`;

export function verifiedDate(locale: Locale = "en"): string {
  if (locale === "ja") return "2026年12月29日";
  if (locale === "zh") return "2026年12月29日";
  return pricing.verifiedAtLabel;
}

export function formatUsd(value: number, locale: Locale = "en"): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCredits(value: number, locale: Locale = "en"): string {
  return new Intl.NumberFormat(numberLocale(locale)).format(value);
}

export function meshyCreditsPerModel(options?: {
  texture?: "none" | "2k4k" | "8k";
  rigging?: boolean;
  smartMesh?: boolean;
}): number {
  const texture = options?.texture ?? "2k4k";
  const meshy = pricing.calculator.meshy;
  const textureCredits =
    texture === "none" ? 0 : texture === "8k" ? meshy.texture8kCredits : meshy.texture2k4kCredits;
  return (
    meshy.meshCreditsPaidDefault +
    textureCredits +
    (options?.rigging ? meshy.riggingCredits : 0) +
    (options?.smartMesh ? meshy.remeshCredits : 0)
  );
}

export function tripoCreditsPerModel(options?: {
  rigging?: boolean;
  smartUv?: boolean;
  smartMesh?: boolean;
}): number {
  const tripo = pricing.calculator.tripoStudio;
  return (
    tripo.h35Credits +
    (options?.rigging ? tripo.riggingCredits : 0) +
    (options?.smartUv ? tripo.smartUvCredits : 0) +
    (options?.smartMesh ? tripo.smartMeshCredits : 0)
  );
}

export function tripoApiUsdPerModel(texture: "none" | "2k4k" | "8k" = "2k4k"): number {
  const api = pricing.calculator.tripoApiH35;
  if (texture === "none") return api.untexturedUsd;
  if (texture === "8k") return api.texture8kUsd;
  return api.standardTextureUsd;
}
