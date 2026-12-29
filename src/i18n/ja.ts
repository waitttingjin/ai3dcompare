import type { SiteCopy } from "./types";

export const ja: SiteCopy = {
  ui: {
    locale: "ja",
    brand: "AI 3D Compare",
    nav: {
      home: "ホーム",
      tools: "ツール",
      meshy: "Meshyの料金",
      tripo: "Tripoの料金",
      studio: "3D AI Studioの料金",
      rodin: "Hyper3D Rodinの料金",
      meshyVsTripo: "Meshy と Tripo",
      rodinVsMeshy: "Rodin と Meshy",
      rodinVsTripo: "Rodin と Tripo",
      studioVsMeshy: "3D AI Studio と Meshy",
      studioVsTripo: "3D AI Studio と Tripo",
      compare: "比較",
      pricing: "料金",
      calculator: "計算機",
      submit: "ツール掲載",
      advertise: "広告 / スポンサー",
      about: "このサイトについて",
      contact: "お問い合わせ",
      privacy: "プライバシー",
      affiliate: "アフィリエイト開示",
      menu: "メニュー",
      skip: "本文へスキップ",
      language: "言語",
    },
    properties: {
      lastVerified: "最終確認",
      toolsCovered: "対象ツール",
      scope: "比較範囲",
      pricingModel: "課金モデル",
    },
    toolsCoveredValue: "Meshy 7.5 · Tripo H3.1 / H3.5 · 3D AI Studio · Hyper3D Rodin",
    scopeValue: "クレジット、テクスチャ、リギング、API",
    pricingModelValue: "月額クレジット + API従量課金",
    jump: {
      calculator: "計算機",
      table: "比較表",
      breakdown: "内訳",
      verdict: "結論",
      pipeline: "工程",
    },
    calloutTakeaway:
      "Meshy 7.5で使えるモデルは、20クレジットではなく30〜35クレジットが目安です。Webのリギングは0クレジット。Tripo H3.5は生成30クレジット、リギングでさらに20クレジットです。",
    calloutWarning:
      "Meshyの月額クレジットは月末で失効し、繰り越しはありません。期限がないのはExtra Creditsだけです。年額プランの前に、両方の料金表を再確認してください。",
    calculator: {
      heading: "月額コスト計算機",
      note: "Meshyの有料プランはUltra 2Kが初期値なので、メッシュはテクスチャ前で25クレジットから始まります。StudioクレジットとAPIのドル建ては別メーターです。Studioには確認済みの8K専用加算がなく、APIの8Kは1回$0.60です。",
      models: "月あたりのモデル数",
      texture: "テクスチャ解像度",
      meshOnly: "メッシュのみ",
      texture2k: "2K / 4K PBR",
      texture8k: "8K",
      rigging: "各モデルにリギングを含める",
      smartUv: "Smart UVを含める（Tripo Studio +20クレジット）",
      smartMesh: "Smart Mesh P2.0 / クワッドリトポを含める（Tripo +100クレジット、MeshyのWebリメッシュは0）",
      calculate: "見積もりを更新",
      meshy: "Meshy 7.5 Web",
      tripo: "Tripo H3.5 Studio",
      api: "Tripo H3.5 API $",
      creditsUnit: "クレジット",
      meshyNote: "1モデルあたり{per}クレジット。{texture} Smart Meshを選んでもWebリメッシュは0、リギングと基本アニメも0です。",
      tripoNote: "1モデルあたり{per}クレジット。H3.5 Previewは30クレジット。{texture} Smart UVは+20、Smart Mesh P2.0は+100、リギングは+20です。",
      apiNote: "H3.5のText / Image-to-3Dは1回{per}。{texture} APIは$1からの従量課金です。",
      meshyTextureNone: "メッシュのみで、テクスチャ加算はありません。",
      meshyTexture2k: "2K/4Kテクスチャは+10クレジットです。",
      meshyTexture8k: "8Kテクスチャは+15クレジットです。",
      tripoTextureNone: "後工程を足す前のStudio生成は30クレジットです。",
      tripoTexture2k: "Studioのテクスチャは後工程次第で、確認済みのH3.5 Previewは30クレジットのままです。",
      tripoTexture8k: "Studioには確認済みの8K専用加算がないため、8Kを選んでもStudio合計は増えません。",
      apiTextureNone: "テクスチャなしのH3.5は$0.30です。",
      apiTexture2k: "標準テクスチャは$0.40です。",
      apiTexture8k: "8K Ultraは標準テクスチャ$0.40に+$0.20で、$0.60です。",
      barLabel: "クレジット比較バー",
      presetLabel: "よく使う件数",
      bestFit: "この条件でのおすすめ",
      bestMeshy: "この条件ではMeshy 7.5のWebクレジットが有利です。リギングするなら差が開きます。",
      bestTripo: "この条件では、テクスチャ付きの量産ならTripo H3.5のStudioクレジットが有利です。",
      visitMeshy: "Meshyを無料で試す ↗",
      visitTripo: "Tripo AIを試す ↗",
    },
    pipeline: {
      heading: "どの工程でクレジットが減るか",
      intro: "工程は同じ4段階でも、課金ポイントが違います。MeshyのWebリメッシュとリギングは無料、Tripo Studioは後工程にも課金します。",
      alt: "4段階の3D制作工程。ワイヤーフレーム、クレイのリトポロジー、PBRテクスチャのヘルメット、リギング骨格と書き出し",
      stages: [
        {
          title: "メッシュ生成",
          meshy: "20クレジット。有料のUltra 2K初期値は25",
          tripo: "H3.5 Preview：Studio 30クレジット",
        },
        {
          title: "リメッシュ / リトポロジー",
          meshy: "Webリメッシュ：0クレジット",
          tripo: "Smart UV：20 · Smart Mesh P2.0：100",
        },
        {
          title: "PBRテクスチャ",
          meshy: "2K/4Kは+10 · 8Kは+15クレジット",
          tripo: "API H3.5標準テクスチャ込み：$0.40",
        },
        {
          title: "リギング / 書き出し",
          meshy: "Webリギングと基本アニメ：0クレジット",
          tripo: "Studioリギング：20クレジット · Freeの書き出しはH2.5のみ",
        },
      ],
    },
    charts: {
      volumeHeading: "月20 / 50 / 100モデルのクレジット消費",
      volumeIntro: "初期条件は有料Ultra 2Kメッシュ + 2K/4Kテクスチャ、リギングなし。Meshyは1体35クレジット、Tripo H3.5は30です。",
      volumeCaption: "Meshy 7.5 と Tripo H3.5 の月間クレジット",
      modelsLabel: "体 / 月",
      meshy: "Meshy 7.5",
      tripo: "Tripo H3.5",
      taskHeading: "タスク別クレジット内訳",
      taskIntro: "表を読む前に、差が一目で分かるようにしています。いちばん効くのはリギングです。",
      mesh: "有料プラン初期メッシュ",
      texture: "2K / 4Kテクスチャ追加",
      rigging: "リギング",
      remesh: "Webリメッシュ / Smart UV",
    },
    pills: {
      commercial: "商用利用",
      attribution: "CC BY 4.0",
      nonCommercial: "非商用",
      apiYes: "APIあり",
      apiNo: "APIなし",
      freeTier: "無料枠",
      noRollover: "繰り越しなし",
      extraNeverExpire: "Extra Creditsは無期限",
      zeroCredits: "0クレジット",
      bestForGames: "ゲーム向けリギング",
      bestForFidelity: "H3.5の精細さ",
      bestForApi: "API組み込み向け",
      bestForPrecision: "高精度モデル向け",
      bestForMultiModel: "マルチモデル＆API",
    },
    footerBlurb: "AI 3D生成ツールの独立ディレクトリと、本当のコスト比較サイトです。",
    guides: "ガイド",
    site: "サイト",
    comparisons: "比較",
    languages: "言語",
    legal: "法務とアフィリエイト",
    affiliateNote: "一部リンクはアフィリエイトです。結論は報酬ではなく、確認済みの料金メーターに合わせます。",
    openMeshy: "Meshyの料金を見る",
    openTripo: "Tripoの料金を見る",
    checkMeshy: "Meshy AIを見る",
    checkTripo: "Tripo AIを見る",
    visitMeshy: "Meshyを見る →",
    visitTripo: "Tripo AIを見る →",
    tryMeshy: "Meshyを無料で試す ↗",
    tryTripo: "Tripo AIを試す ↗",
    tryStudio: "3D AI Studioを試す ↗",
    studioPromo: "クーポンコード {code} で月額プラン初月20%オフ",
    studioPromoCode: "PARTNER-T38PZ",
    tryRodin: "Hyper3D Rodinを試す ↗",
    sponsored: "スポンサー",
    pricingBreakdown: "料金の詳細",
    compareCta: "もう一方と比較する",
    openCalculator: "計算機を開く",
    readVerdict: "2026年の結論を読む",
  },
  meta: {
    "/": {
      title: "AI 3D Compare：Meshy、Tripo、3D AI Studio、Rodin",
      description:
        "Meshy AI、Tripo AI、3D AI Studio、Hyper3D Rodinを、クレジット、テクスチャ、リギング、API料金で比較。2026年12月29日確認。",
    },
    "/meshy-ai-pricing": {
      title: "Meshy AIの料金と実際のクレジット消費",
      description:
        "Meshy AIのFree / Pro / Premium / Ultra / Studio料金と、Meshy 7.5のテクスチャ付きモデル、リメッシュ、無料Webリギングの実コスト。",
    },
    "/tripo-ai-pricing": {
      title: "Tripo AIのプラン、クレジット、API料金",
      description:
        "Tripo AIのFree / Pro / Max / Team、H3.5 Studioのクレジット消費、H3.1 / H3.5のAPI従量課金。2026年12月29日確認。",
    },
    "/3d-ai-studio-pricing": {
      title: "3D AI Studioの料金、クレジット、APIコスト",
      description:
        "3D AI StudioのFree / Basic / Studio / Proと、Prism、Meshy、Tripo、RodinのWebクレジット、従量課金API。2026年12月29日確認。",
    },
    "/hyper3d-rodin-pricing": {
      title: "Hyper3D Rodinの料金、クレジット、APIコスト",
      description:
        "Hyper3D RodinのFree / Education / Creator / Business、Gen-2.5のクレジット消費、Business APIのドル建て、STL / 3MF書き出し。",
    },
    "/meshy-vs-tripo": {
      title: "Meshy vs Tripo AI（2026）：コスト、テクスチャ、リギング",
      description:
        "2026年のMeshy vs Tripo。実際のクレジット消費、テクスチャ追加、Meshyの無料WebリギングとTripoの20クレジット、制作フローの結論。",
    },
    "/rodin-vs-meshy": {
      title: "Rodin vs Meshy（2026）：コスト、リギング、プリント書き出し",
      description:
        "Hyper3D RodinとMeshy 7.5の比較。CreatorクレジットとMeshy Webクレジット、無料リギング、STL / 3MF書き出し。",
    },
    "/rodin-vs-tripo": {
      title: "Rodin vs Tripo AI（2026）：精細さ、クレジット、API",
      description:
        "Hyper3D RodinとTripo AIの比較。Gen-2.5の精度とプリント書き出し、H3.5 Studioクレジット、Tripo APIのドル建て。",
    },
    "/3d-ai-studio-vs-meshy": {
      title: "3D AI Studio vs Meshy（2026）：エンジン、クレジット、API",
      description:
        "3D AI StudioとMeshyの比較。複数エンジンの作業場クレジットとMeshy 7.5のWebクレジット、無料リギング、従量課金API。",
    },
    "/3d-ai-studio-vs-tripo": {
      title: "3D AI Studio vs Tripo AI（2026）：クレジット、エンジン、API",
      description:
        "3D AI StudioとTripo AIの比較。集約ワークスペースのクレジットと$1=100 APIクレジット、H3.5 Studioクレジット、Tripo APIのドル建て。",
    },
    "/about": {
      title: "このサイトについて",
      description:
        "AI 3D Compareは、Meshy AI、Tripo AI、3D AI Studio、Hyper3D Rodinの実際のクレジットとAPIコストを追う独立サイトです。",
    },
    "/contact": {
      title: "お問い合わせ",
      description: "料金の訂正、提携、プライバシーの連絡は hello@ai3dcompare.com まで。",
    },
    "/privacy": {
      title: "プライバシー",
      description:
        "ai3dcompare.comのプライバシーポリシー。静的サイト、ブラウザ内計算機、アフィリエイトリンク、標準的なホスティングログについて。",
    },
    "/affiliate-disclosure": {
      title: "アフィリエイト開示",
      description:
        "AI 3D CompareはMeshy AI、Tripo AI、3D AI Studio、Hyper3D Rodinのアフィリエイト報酬を得る場合があります。料金表は確認済み価格に基づきます。",
    },
    "/submit": {
      title: "AI 3Dツールの掲載申請",
      description:
        "公開料金と書き出し仕様を確認できるAI 3D生成ツールをディレクトリ審査に申請できます。通常掲載は無料です。",
    },
    "/advertise": {
      title: "広告とスポンサー掲載",
      description:
        "スポンサー表記つきカード、注目枠、ニュースレター枠でAI 3D Compareに掲載できます。広告は順位や計算機の計算を変えません。",
    },
  },
};
