import type { Locale } from "./locale";
import type { AffiliateVendor } from "../config/affiliates";

export const vendorVisuals = {
  meshyShowcase: {
    src: "/images/vendors/meshy-showcase.webp",
    width: 2880,
    height: 1440,
    vendor: "meshy" as const,
    sourceHref: "https://www.meshy.ai/",
    sourceLabel: "meshy.ai",
  },
  meshyImageTo3d: {
    src: "/images/vendors/meshy-image-to-3d.webp",
    width: 2400,
    height: 1350,
    vendor: "meshy" as const,
    sourceHref: "https://docs.meshy.ai/en/webapp/image-to-3d",
    sourceLabel: "docs.meshy.ai",
  },
  tripoChibi: {
    src: "/images/vendors/tripo-chibi-mechanic.webp",
    width: 1024,
    height: 1024,
    vendor: "tripo" as const,
    sourceHref: "https://www.tripo3d.ai/",
    sourceLabel: "tripo3d.ai",
  },
  tripoFootball: {
    src: "/images/vendors/tripo-football-brute.webp",
    width: 1024,
    height: 1024,
    vendor: "tripo" as const,
    sourceHref: "https://www.tripo3d.ai/",
    sourceLabel: "tripo3d.ai",
  },
  tripoArmchair: {
    src: "/images/vendors/tripo-armchair.webp",
    width: 1024,
    height: 1024,
    vendor: "tripo" as const,
    sourceHref: "https://www.tripo3d.ai/",
    sourceLabel: "tripo3d.ai",
  },
  tripoKaiju: {
    src: "/images/vendors/tripo-kaiju.webp",
    width: 1024,
    height: 1024,
    vendor: "tripo" as const,
    sourceHref: "https://www.tripo3d.ai/",
    sourceLabel: "tripo3d.ai",
  },
  tripoDrone: {
    src: "/images/vendors/tripo-drone.webp",
    width: 1024,
    height: 1024,
    vendor: "tripo" as const,
    sourceHref: "https://www.tripo3d.ai/",
    sourceLabel: "tripo3d.ai",
  },
  tripoSneaker: {
    src: "/images/vendors/tripo-sneaker.webp",
    width: 1024,
    height: 1024,
    vendor: "tripo" as const,
    sourceHref: "https://www.tripo3d.ai/",
    sourceLabel: "tripo3d.ai",
  },
  studioWarrior: {
    src: "/images/vendors/studio-warrior.webp",
    width: 650,
    height: 650,
    vendor: "3dAiStudio" as const,
    sourceHref: "https://www.3daistudio.com/",
    sourceLabel: "3daistudio.com",
  },
  studioWarriorClay: {
    src: "/images/vendors/studio-warrior-clay.webp",
    width: 650,
    height: 650,
    vendor: "3dAiStudio" as const,
    sourceHref: "https://www.3daistudio.com/",
    sourceLabel: "3daistudio.com",
  },
  studioHammer: {
    src: "/images/vendors/studio-hammer.webp",
    width: 650,
    height: 650,
    vendor: "3dAiStudio" as const,
    sourceHref: "https://www.3daistudio.com/",
    sourceLabel: "3daistudio.com",
  },
  studioOwl: {
    src: "/images/vendors/studio-owl.webp",
    width: 650,
    height: 650,
    vendor: "3dAiStudio" as const,
    sourceHref: "https://www.3daistudio.com/",
    sourceLabel: "3daistudio.com",
  },
  studioSneaker: {
    src: "/images/vendors/studio-sneaker.webp",
    width: 650,
    height: 650,
    vendor: "3dAiStudio" as const,
    sourceHref: "https://www.3daistudio.com/",
    sourceLabel: "3daistudio.com",
  },
  studioPlant: {
    src: "/images/vendors/studio-plant.webp",
    width: 650,
    height: 650,
    vendor: "3dAiStudio" as const,
    sourceHref: "https://www.3daistudio.com/",
    sourceLabel: "3daistudio.com",
  },
  studioRocket: {
    src: "/images/vendors/studio-rocket.webp",
    width: 650,
    height: 650,
    vendor: "3dAiStudio" as const,
    sourceHref: "https://www.3daistudio.com/",
    sourceLabel: "3daistudio.com",
  },
  studioWatchtower: {
    src: "/images/vendors/studio-watchtower.webp",
    width: 650,
    height: 650,
    vendor: "3dAiStudio" as const,
    sourceHref: "https://www.3daistudio.com/",
    sourceLabel: "3daistudio.com",
  },
  rodinDragon: {
    src: "/images/vendors/rodin-dragon.webp",
    width: 1920,
    height: 1920,
    vendor: "hyper3dRodin" as const,
    sourceHref: "https://hyper3d.ai/",
    sourceLabel: "hyper3d.ai",
  },
  rodinKnight: {
    src: "/images/vendors/rodin-knight.webp",
    width: 1254,
    height: 1254,
    vendor: "hyper3dRodin" as const,
    sourceHref: "https://hyper3d.ai/",
    sourceLabel: "hyper3d.ai",
  },
  rodinRobot: {
    src: "/images/vendors/rodin-robot.webp",
    width: 982,
    height: 997,
    vendor: "hyper3dRodin" as const,
    sourceHref: "https://hyper3d.ai/",
    sourceLabel: "hyper3d.ai",
  },
  rodinShowcase: {
    src: "/images/vendors/rodin-showcase.webp",
    width: 1713,
    height: 888,
    vendor: "hyper3dRodin" as const,
    sourceHref: "https://hyper3d.ai/",
    sourceLabel: "hyper3d.ai",
  },
  rodinLowpoly: {
    src: "/images/vendors/rodin-lowpoly.webp",
    width: 1080,
    height: 1080,
    vendor: "hyper3dRodin" as const,
    sourceHref: "https://hyper3d.ai/",
    sourceLabel: "hyper3d.ai",
  },
} as const;

export type VendorVisualId = keyof typeof vendorVisuals;

export const vendorPrimaryVisual: Record<AffiliateVendor, VendorVisualId> = {
  meshy: "meshyShowcase",
  tripo: "tripoChibi",
  "3dAiStudio": "studioWarrior",
  hyper3dRodin: "rodinDragon",
};

const vendorNames: Record<AffiliateVendor, Record<Locale, string>> = {
  meshy: { en: "Meshy", ja: "Meshy", zh: "Meshy" },
  tripo: { en: "Tripo", ja: "Tripo", zh: "Tripo" },
  "3dAiStudio": { en: "3D AI Studio", ja: "3D AI Studio", zh: "3D AI Studio" },
  hyper3dRodin: { en: "Hyper3D Rodin", ja: "Hyper3D Rodin", zh: "Hyper3D Rodin" },
};

export function vendorVisualCopy(locale: Locale, vendor: AffiliateVendor) {
  const name = vendorNames[vendor][locale];
  if (locale === "ja") {
    return {
      credit: `${name}が公開した3Dショーケース。`,
      source: "出典",
    };
  }
  if (locale === "zh") {
    return {
      credit: `${name} 官网发布的 3D 展示图。`,
      source: "来源",
    };
  }
  return {
    credit: `Official 3D showcase published by ${name}.`,
    source: "Source",
  };
}

export function vendorVisualAlt(locale: Locale, id: VendorVisualId): string {
  const alts: Record<Locale, Record<VendorVisualId, string>> = {
    en: {
      meshyShowcase: "3D models published on the official Meshy site",
      meshyImageTo3d: "Image to 3D example published in the official Meshy docs",
      tripoChibi: "Chibi mechanic figurine published on the official Tripo homepage",
      tripoFootball: "Football brute with quad-mesh wireframe published on the official Tripo homepage",
      tripoArmchair: "Wingback armchair 3D model published on the official Tripo homepage",
      tripoKaiju: "Kaiju 3D model published on the official Tripo homepage",
      tripoDrone: "Exploded drone 3D model published on the official Tripo homepage",
      tripoSneaker: "Sneaker 3D model published on the official Tripo homepage",
      studioWarrior: "Warrior model published on the official 3D AI Studio homepage",
      studioWarriorClay: "Clay warrior model published on the official 3D AI Studio homepage",
      studioHammer: "Rune hammer model published on the official 3D AI Studio homepage",
      studioOwl: "Owl model published on the official 3D AI Studio homepage",
      studioSneaker: "Sneaker model published on the official 3D AI Studio homepage",
      studioPlant: "Potted plant model published on the official 3D AI Studio homepage",
      studioRocket: "Rocket model published on the official 3D AI Studio homepage",
      studioWatchtower: "Watchtower model published on the official 3D AI Studio homepage",
      rodinDragon: "Dragon head 3D model published by Hyper3D",
      rodinKnight: "Knight 3D model published on the official Hyper3D homepage",
      rodinRobot: "Robot 3D model published on the official Hyper3D homepage",
      rodinShowcase: "3D asset showcase published by Hyper3D",
      rodinLowpoly: "Wireframe house model published on the official Hyper3D homepage",
    },
    ja: {
      meshyShowcase: "Meshy公式サイトに掲載された3Dモデル",
      meshyImageTo3d: "Meshy公式ドキュメントのImage to 3D作例",
      tripoChibi: "Tripo公式トップに掲載された整備士のちびフィギュア",
      tripoFootball: "Tripo公式トップに掲載された、クワッドメッシュのワイヤーフレーム付きフットボール選手",
      tripoArmchair: "Tripo公式トップに掲載されたウィングバックチェアの3Dモデル",
      tripoKaiju: "Tripo公式トップに掲載された怪獣の3Dモデル",
      tripoDrone: "Tripo公式トップに掲載された分解図のドローン3Dモデル",
      tripoSneaker: "Tripo公式トップに掲載されたスニーカーの3Dモデル",
      studioWarrior: "3D AI Studio公式トップに掲載された戦士モデル",
      studioWarriorClay: "3D AI Studio公式トップに掲載された戦士のクレイモデル",
      studioHammer: "3D AI Studio公式トップに掲載されたルーンハンマー",
      studioOwl: "3D AI Studio公式トップに掲載されたフクロウのモデル",
      studioSneaker: "3D AI Studio公式トップに掲載されたスニーカーのモデル",
      studioPlant: "3D AI Studio公式トップに掲載された観葉植物のモデル",
      studioRocket: "3D AI Studio公式トップに掲載されたロケットのモデル",
      studioWatchtower: "3D AI Studio公式トップに掲載された見張り塔のモデル",
      rodinDragon: "Hyper3Dが公開したドラゴン頭部の3Dモデル",
      rodinKnight: "Hyper3D公式トップに掲載された騎士の3Dモデル",
      rodinRobot: "Hyper3D公式トップに掲載されたロボットの3Dモデル",
      rodinShowcase: "Hyper3Dが公開した3Dアセットのショーケース",
      rodinLowpoly: "Hyper3D公式トップに掲載されたワイヤーフレームの家モデル",
    },
    zh: {
      meshyShowcase: "Meshy 官网发布的 3D 模型",
      meshyImageTo3d: "Meshy 官方文档中的 Image to 3D 示例",
      tripoChibi: "Tripo 官网首页发布的机械师 Q 版手办",
      tripoFootball: "Tripo 官网首页发布的带四边面线框的橄榄球壮汉模型",
      tripoArmchair: "Tripo 官网首页发布的翼背椅 3D 模型",
      tripoKaiju: "Tripo 官网首页发布的怪兽 3D 模型",
      tripoDrone: "Tripo 官网首页发布的无人机分解 3D 模型",
      tripoSneaker: "Tripo 官网首页发布的运动鞋 3D 模型",
      studioWarrior: "3D AI Studio 官网首页发布的战士模型",
      studioWarriorClay: "3D AI Studio 官网首页发布的战士粘土模型",
      studioHammer: "3D AI Studio 官网首页发布的符文锤模型",
      studioOwl: "3D AI Studio 官网首页发布的猫头鹰模型",
      studioSneaker: "3D AI Studio 官网首页发布的运动鞋模型",
      studioPlant: "3D AI Studio 官网首页发布的盆栽模型",
      studioRocket: "3D AI Studio 官网首页发布的火箭模型",
      studioWatchtower: "3D AI Studio 官网首页发布的瞭望塔模型",
      rodinDragon: "Hyper3D 发布的龙头 3D 模型",
      rodinKnight: "Hyper3D 官网首页发布的骑士 3D 模型",
      rodinRobot: "Hyper3D 官网首页发布的机器人 3D 模型",
      rodinShowcase: "Hyper3D 发布的 3D 资产展示图",
      rodinLowpoly: "Hyper3D 官网首页发布的线框房屋模型",
    },
  };
  return alts[locale][id];
}
