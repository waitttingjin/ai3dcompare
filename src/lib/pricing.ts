import snapshot from "../../data/pricing-snapshot.json";

export const pricing = snapshot;

export const verifiedLabel = `Last verified: ${snapshot.verifiedAtLabel}`;

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCredits(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
