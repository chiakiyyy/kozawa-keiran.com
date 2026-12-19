// ギフト商品データ（/gift ページ用）
// 商品情報は出品ページ（リベシティ市場）の記載に基づく。価格・内容は変更されることがあるため、更新時は出品ページと照合すること。

// オンライン決済を行う外部ECサイト（既存の構造化データに記載のショップ）
export const SHOP_URL = 'https://kozawa.theshop.jp/';

export interface Gift {
  id: string;
  img: string;
  img2?: string;      // 包装イメージなどの2枚目
  name: string;
  badge: string;
  desc: string;
  contents: string;
  price: number;      // 円（税込として表示）
  shippingFee: number; // 1注文あたりの送料（円）。0 は送料込み
  shippingNote: string; // 送料などの補足
  reason: string;     // 商品名に添える1行の理由
  priceNote?: string; // 価格の補足（〜表示など）
  variants?: { id: string; label: string; price: number }[]; // セット数などの選択肢
  scenes: string[];   // 贈答シーン
  squareUrl: string;  // Square「支払いリンク」のURL（未設定なら、メールで決済方法を案内）
  buyUrl: string;     // 外部の購入ページURLがある場合のみ設定（空なら /gift/order へ）
}

export const gifts: Gift[] = [
  {
    id: 'tkg-set',
    img: '/images/gift/tkg-set.webp',
    img2: '/images/gift/tkg-wrapping.webp',
    name: '卵かけご飯セット（赤玉Lサイズ）',
    badge: 'おすすめ',
    desc: '富山のおいしいを集めました。贈り物にも、自分へのご褒美にも。朝どれ赤玉、富山産の本醸造醤油、富山のお米を詰め合わせています。日本の卵のうち約3割しかない希少な赤玉を、価格据え置きでお届けします。',
    reason: '希少な赤玉と、富山の醤油・お米の詰め合わせ',
    contents: '朝どれ赤玉（Lサイズ）10個入／富山産本醸造醤油 100ml／富山のお米 2合',
    price: 2980,
    shippingFee: 0,
    shippingNote: '北海道+760円・沖縄+1,000円（税込）',
    scenes: ['お中元', 'お歳暮', '内祝い', '手土産'],
    squareUrl: '',
    buyUrl: '',
  },
  {
    id: 'egg-20',
    img: '/images/gift/egg-20.webp',
    name: '富山のおいしい朝どれ赤玉 20個入り（Lサイズ）',
    badge: 'お得',
    desc: '平飼いで育てた鶏の朝どれ赤玉。飼料には、富山県推奨品種の飼料用米を15％以上配合しています。採卵後は洗浄・乾燥、オゾン殺菌、ひび卵・血卵の検査を行っています。約3割しかない希少な赤玉を、価格据え置きでお届けします。',
    reason: '飼料用米15％以上・平飼いの朝どれ赤玉',
    contents: '朝どれ赤玉（Lサイズ）20個（10個×2パック）',
    price: 2980,
    shippingFee: 0,
    shippingNote: '北海道+760円・沖縄+1,000円（税込）',
    scenes: ['手土産', 'お裾分け', 'ご自宅用'],
    squareUrl: '',
    buyUrl: '',
  },
  {
    id: 'egg-10',
    img: '/images/gift/egg-10.webp',
    name: '富山のおいしい朝どれ赤玉 10個入り（Lサイズ・お試し）',
    badge: 'お試し価格',
    desc: '平飼いで育った鶏の朝どれ赤玉。生臭さが少なく、卵かけご飯にもおすすめです。まずはお試しください。',
    reason: 'まずはお試し。平飼いの朝どれ赤玉',
    contents: '朝どれ赤玉（Lサイズ）10個（10個×1パック）',
    price: 980,
    shippingFee: 1200,
    shippingNote: '送料1,200円（税込・同商品2点まで追加送料なし。3点以上は別途ご案内）',
    scenes: ['お試し', 'ご自宅用'],
    squareUrl: '',
    buyUrl: '',
  },
  {
    id: 'egg-6gift',
    img: '/images/gift/egg-6gift.webp',
    name: '社員・取引先への贈り物に｜朝どれ赤玉 6個入りギフト',
    badge: '贈答用',
    desc: '6個入りの小分けパックをセットにした、贈り物向けの赤玉ギフトです。お歳暮や、社員・取引先へのお配りものに。のし対応も承ります。約3割しかない希少な赤玉を、価格据え置きでお届けします。',
    reason: '小分け6個入り。お配りもの・お歳暮に',
    contents: '朝どれ赤玉（Lサイズ）6個入り×4セット（24個）／×6セット（36個）／×8セット（48個）',
    price: 3980,
    priceNote: '〜',
    variants: [
      { id: 'egg-6gift-4', label: '6個入り×4セット（24個）', price: 3980 },
      { id: 'egg-6gift-6', label: '6個入り×6セット（36個）', price: 5480 },
      { id: 'egg-6gift-8', label: '6個入り×8セット（48個）', price: 6980 },
    ],
    shippingFee: 0,
    shippingNote: '北海道+760円・沖縄+1,000円（税込）',
    scenes: ['お歳暮', '内祝い', '手土産', '法人の贈答'],
    squareUrl: '',
    buyUrl: '',
  },
];

// ギフトオプションの料金（リベシティ市場の「ギフト設定」と同額。変更時は両方を更新すること）
export const giftOptions = { box: 300, noshi: 20 }; // 円。ギフトボックス／のし（いずれも1回のご注文につき）

export const giftNotes = [
  'ご注文は注文フォームで承ります。クレジットカード情報などは、このフォームでは入力しません。',
  'お支払いは、クレジットカード（Square）または楽天ペイ残高送金をお選びいただけます。',
  'たまごは生食の場合、採卵日より14日以内にお召し上がりください。',
  'チルドゆうパックでお届けします。北海道は＋760円、沖縄は＋1,000円（いずれも税込）の送料を別途いただきます。',
  '配送中の割れは、到着後3日以内に写真をLINEでお送りください。再送または該当分を返金いたします。食品のため、お客様都合による返品・交換はお受けできません。',
  'ギフトボックス（300円・税込）・のし（20円・税込）は別料金です。1回のご注文につき、それぞれ1回分をいただきます。メッセージカードは無料です。',
];

// お支払い方法の設定
// ・カード決済：Square ダッシュボードで商品ごとに「支払いリンク」を作成し、上の squareUrl に貼り付ける
//   （カード情報は Square の画面で入力され、当サイトでは扱わない）
// ・楽天ペイ残高送金：送金先の案内文を下に記入する（未設定なら、メールで案内）
export const paymentMethods = [
  { id: 'card', label: 'クレジットカード（Square）' },
  { id: 'rakuten', label: '楽天ペイ 残高送金' },
  { id: 'other', label: 'その他・相談してから決める' },
] as const;

export const rakutenPayGuide = ''; // 例：楽天ペイアプリの「送る」から、次の送金先へお送りください。送金先：〇〇〇
