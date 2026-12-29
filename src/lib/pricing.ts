import snapshot from "../../data/pricing-snapshot.json";
import { numberLocale, type Locale } from "./locale";

export const pricing = snapshot;

export const verifiedLabel = `Last verified: ${snapshot.verifiedAtLabel}`;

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
  const meshy = snapshot.calculator.meshy;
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
  const tripo = snapshot.calculator.tripoStudio;
  return (
    tripo.h35Credits +
    (options?.rigging ? tripo.riggingCredits : 0) +
    (options?.smartUv ? tripo.smartUvCredits : 0) +
    (options?.smartMesh ? tripo.smartMeshCredits : 0)
  );
}

export function tripoApiUsdPerModel(texture: "none" | "2k4k" | "8k" = "2k4k"): number {
  const api = snapshot.calculator.tripoApiH35;
  if (texture === "none") return api.untexturedUsd;
  if (texture === "8k") return api.texture8kUsd;
  return api.standardTextureUsd;
}
