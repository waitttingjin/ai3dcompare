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
      compare: "比較",
      pricing: "料金",
      calculator: "計算機",
      submit: "ツールを掲載申請",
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
    toolsCoveredValue: "Meshy 7.5 · Tripo H3.1 / H3.5",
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
      note: "Meshyの有料プランはUltra 2Kが初期値なので、メッシュはテクスチャ前で25クレジットから始まります。StudioクレジットとAPIのドル建ては別メーターです。",
      models: "月あたりのモデル数",
      texture: "テクスチャ解像度",
      meshOnly: "メッシュのみ",
      texture2k: "2K / 4K PBR",
      texture8k: "8K",
      rigging: "各モデルにリギングを含める",
      calculate: "見積もりを更新",
      meshy: "Meshy 7.5 Web",
      tripo: "Tripo H3.5 Studio",
      api: "Tripo H3.5 API $",
      creditsUnit: "クレジット",
      meshyNote: "1モデルあたり{per}クレジット。Webのリメッシュ、リギング、基本アニメは0クレジットです。",
      tripoNote: "1モデルあたり{per}クレジット。H3.5 Previewは30クレジット、Studioリギングは+20です。",
      apiNote: "H3.5のText / Image-to-3Dは1回{per}。APIは$1からの従量課金です。",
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
    },
    footerBlurb: "AI 3D生成ツールの独立ディレクトリと、本当のコスト比較サイトです。",
    guides: "ガイド",
    site: "サイト",
    directory: "ディレクトリと比較",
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
    sponsored: "スポンサー",
    pricingBreakdown: "料金の詳細",
    compareCta: "もう一方と比較する",
    openCalculator: "計算機を開く",
    readVerdict: "2026年の結論を読む",
  },
  meta: {
    "/": {
      title: "AI 3D Compare：MeshyとTripoの本当のコスト",
      description:
        "Meshy AIとTripo AIを、クレジット消費、PBRテクスチャ、リギング、API従量課金で比較。2026年12月29日確認の月額計算機つき。",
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
    "/meshy-vs-tripo": {
      title: "Meshy vs Tripo AI（2026）：コスト、テクスチャ、リギング",
      description:
        "2026年のMeshy vs Tripo。実際のクレジット消費、テクスチャ追加、Meshyの無料WebリギングとTripoの20クレジット、制作フローの結論。",
    },
    "/about": {
      title: "このサイトについて",
      description:
        "AI 3D Compareは、Meshy AIとTripo AIなど重い計算の3D生成ツールについて、実際のクレジットとAPIコストを追う独立サイトです。",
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
        "AI 3D CompareはMeshy AIとTripo AIのアフィリエイト報酬を得る場合があります。料金表は確認済み価格に基づき、報酬率では変えません。",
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
