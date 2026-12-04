/* =====================================================================
   調査の設定ファイル（ここだけ編集すれば内容を変えられます）
   ===================================================================== */
window.SURVEY_CONFIG = {

  /* ① Google Apps Script の「ウェブアプリURL」を貼る。空のままだとテストモード（送信しない） */
  ENDPOINT: "https://script.google.com/macros/s/AKfycbwAY7hZ9hPxPJvCZ0zGzi0iisvbfx9nLDl0m7l5XrMQfW8O0f31I-9x6vzdWbC7mwM-3Q/exec",

  /* ② 調査の基本情報 */
  TITLE: "警備員のサングラス着用に関する印象調査",
  ORG: "拓殖大学大学院 工学研究科 デザイン学専攻",
  RESEARCHER: "王 宝羅（博士前期課程1年）",
  SUPERVISOR: "工学部 教授 アルバレス・ハイメ",
  CONTACT: "【要記入：問い合わせ先メールアドレス】",
  MINUTES: 5,

  /* ③ 印象評価の項目（SD法・7段階、4項目）
     positive：望ましい側（"left" か "right"）。集計では望ましい側＝7点に換算する */
  ITEMS: [
    { id: "q1", name: "親しみやすさ", left: "親しみやすい", right: "近寄りがたい", positive: "left"  },
    { id: "q2", name: "穏やかさ",     left: "威圧的な",     right: "穏やかな",     positive: "right" },
    { id: "q3", name: "信頼感",       left: "信頼できる",   right: "信頼できない", positive: "left"  },
    { id: "q4", name: "真面目さ",     left: "軽薄な",       right: "真面目な",     positive: "right" }
  ],

  /* ④ 操作確認（目が見えるか）を聞く場合は、下の null を消して // を外す */
  CHECK: null,
  // CHECK: { id: "eye", name: "視線の見え方", text: "この人物の目（視線）はどの程度見えますか。", left: "まったく見えない", right: "はっきり見える" },

  /* ⑤ 要因と水準（結果ページの集計に使う） */
  FACTORS: [
    { id: "frame",   label: "フレーム",   levels: ["日常型", "シールド型"] },
    { id: "color",   label: "レンズの色", levels: ["グレー", "ブラウン"] },
    { id: "density", label: "レンズの濃さ", levels: ["淡", "中", "濃"] }
  ],

  /* ⑥ 刺激画像（すべての画像を回答者ごとにランダムな順番で表示する） */
  CONDITIONS: [
    { id: "C01", label: "日常型・グレー・淡",       image: "images/01_daily_gray_light.jpg",   f: { frame: "日常型", color: "グレー", density: "淡" } },
    { id: "C02", label: "日常型・グレー・中",       image: "images/02_daily_gray_mid.jpg",     f: { frame: "日常型", color: "グレー", density: "中" } },
    { id: "C03", label: "日常型・グレー・濃",       image: "images/03_daily_gray_dark.jpg",    f: { frame: "日常型", color: "グレー", density: "濃" } },
    { id: "C04", label: "日常型・ブラウン・淡",     image: "images/04_daily_brown_light.jpg",  f: { frame: "日常型", color: "ブラウン", density: "淡" } },
    { id: "C05", label: "日常型・ブラウン・中",     image: "images/05_daily_brown_mid.jpg",    f: { frame: "日常型", color: "ブラウン", density: "中" } },
    { id: "C06", label: "日常型・ブラウン・濃",     image: "images/06_daily_brown_dark.jpg",   f: { frame: "日常型", color: "ブラウン", density: "濃" } },
    { id: "C07", label: "シールド型・グレー・淡",   image: "images/07_shield_gray_light.jpg",  f: { frame: "シールド型", color: "グレー", density: "淡" } },
    { id: "C08", label: "シールド型・グレー・中",   image: "images/08_shield_gray_mid.jpg",    f: { frame: "シールド型", color: "グレー", density: "中" } },
    { id: "C09", label: "シールド型・グレー・濃",   image: "images/09_shield_gray_dark.jpg",   f: { frame: "シールド型", color: "グレー", density: "濃" } },
    { id: "C10", label: "シールド型・ブラウン・淡", image: "images/10_shield_brown_light.jpg", f: { frame: "シールド型", color: "ブラウン", density: "淡" } },
    { id: "C11", label: "シールド型・ブラウン・中", image: "images/11_shield_brown_mid.jpg",   f: { frame: "シールド型", color: "ブラウン", density: "中" } },
    { id: "C12", label: "シールド型・ブラウン・濃", image: "images/12_shield_brown_dark.jpg",  f: { frame: "シールド型", color: "ブラウン", density: "濃" } },
    { id: "C13", label: "眼鏡なし（基準）",         image: "images/13_no_glasses.jpg",         f: null }
  ],

  /* ⑦ 回答者の属性（個人を特定できる情報は聞かない） */
  PROFILE: [
    { id: "age", label: "年代", options: ["18〜19歳", "20代", "30代", "40代", "50代", "60代", "70歳以上"] },
    { id: "gender", label: "性別", options: ["男性", "女性", "その他", "回答しない"] },
    { id: "contact", label: "ふだん警備員を見かける頻度", options: ["ほぼ毎日", "週に数回", "月に数回", "ほとんどない"] }
  ]
};
