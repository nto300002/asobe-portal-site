# asoBe Portal — 業務ポータル

asoBe の業務アプリケーション 8 サイトをカテゴリ別にまとめた、**認証・API・DB を持たない純粋な静的リンク集ポータル**です。

- **本番 URL**: https://asobe-portal.asobe.workers.dev
- **移行計画正本**: [asobe-cloudflare-migration-plan](https://github.com/nto300002/asobe-cloudflare-migration-plan)

---

## 1. サイトの内容・掲載アプリ一覧

トップヒーローのカテゴリピル、上部固定ナビゲーション、右側ドットナビゲーション、およびフッターから 3 カテゴリ・全 8 つの業務サイトへ遷移できます（各リンクは `target="_blank" rel="noopener noreferrer"` で新規タブ起動）。

| カテゴリ | サイト名 | 概要 | 移行先 URL | ソースリポジトリ |
| --- | --- | --- | --- | --- |
| **01 シルクスクリーン** | プリントオーダー | 案件のオーダー登録、見積単価・ボディ設定、作業時間の計測・制作実績管理 | https://asobe-print-order.asobe.workers.dev | [asobe-print-order-20261012](https://github.com/nto300002/asobe-print-order-20261012) |
| **01 シルクスクリーン** | プリントマニュアル | 印刷工程ごとの写真付きマニュアル確認、スタッフの習得状況・スキルチェック記録 | https://asobe-silk-screen-manual.asobe.workers.dev | [asobe-silk-screen-manual-site](https://github.com/nto300002/asobe-silk-screen-manual-site) |
| **01 シルクスクリーン** | asoBe STORE オリジナルプリント | シルクスクリーン・DTF プリントの料金目安、オーダーの流れ、プリント種類・入稿データ案内 | https://asobe-store-print.asobe.workers.dev | [asobe-store-print](https://github.com/nto300002/asobe-store-print) |
| **01 シルクスクリーン** | シルクスクリーン制作シミュレーション | 見積・データ作成・露光・現像・印刷・乾燥・梱包までを 3D で体験・練習できる工房シミュレーター | https://asobe-silkscreen-sim.asobe.workers.dev | [asobe-silkscreen-sim](https://github.com/nto300002/asobe-silkscreen-sim) |
| **02 asobe総合** | 在庫管理 | シルク・各拠点の資材やボディの現在庫記録、不足申請、印刷用在庫一覧 PDF 出力 | https://asobe-inventory-site.asobe.workers.dev | [asobe-inventory-site](https://github.com/nto300002/asobe-inventory-site) |
| **02 asobe総合** | 封入・納品管理 | 封入作業の進捗確認、数量チェック、納品スケジュールのチーム共有 | https://asobe-packing-delivery.asobe.workers.dev | [asobe-packing-delivery-site](https://github.com/nto300002/asobe-packing-delivery-site) |
| **02 asobe総合** | 上土出席体調管理 | 上土拠点の通所予定と毎日の体調を記録・確認し、スタッフ間で共有 | https://uedo-attendance-health.asobe.workers.dev/ | [uedo-attendance-health](https://github.com/nto300002/uedo-attendance-health) |
| **03 清掃** | KIIYA 見落としチェッカー | 清掃手順に沿ったチェック項目・写真確認による見落とし防止 | https://kiiya-cleaning-checker.asobe.workers.dev | [kiiya-cleaning-checker-site](https://github.com/nto300002/kiiya-cleaning-checker-site) |

---

## 2. 設計方針（独立性・セキュリティ）

- **純粋な静的リンク集**: 本ポータル自体はログイン機能・API・データベース（D1）・オブジェクトストレージ（R2）・Cookie を一切持ちません。
- **各アプリの完全独立を維持**: 各業務アプリは個別の Cloudflare Worker、個別 Google OIDC クライアント、個別セッション Cookie、個別 D1 / R2 で運用されており、ポータル経由で認証状態やデータを共有することはありません。
- **秘密情報なし**: 公開静的アセットと公開 URL リンクのみで構成されているため、Public リポジトリとして安全に管理できます。

---

## 3. 技術構成

| 項目 | 採用技術・詳細 |
| --- | --- |
| **フロントエンド** | Vanilla HTML5 / CSS3 / JavaScript（フレームワーク・ビルドツール不要） |
| **アニメーション** | CSS Scroll-Driven Animations（`animation-timeline: scroll()` / `view()`）による背景クロスフェード・カード表示。未対応ブラウザ向けに `script.js` で `--scroll` CSS 変数更新＋`IntersectionObserver` フォールバックを実装 |
| **ナビゲーション制御** | `IntersectionObserver` による現在表示セクションの自動ハイライト（上部ナビ＋右端ドットレール） |
| **フォント** | Google Fonts（`Shippori Mincho` / `Zen Kaku Gothic New` / `Cormorant Garamond`） |
| **ホスティング** | [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)（Worker スクリプトを実行しない静的配信のため無料枠内で運用可能） |
| **デプロイ設定** | [wrangler.jsonc](./wrangler.jsonc)（`assets.directory: "./public"`） |

---

## 4. ディレクトリ構成

```text
asobe-portal-site/
├── README.md
├── wrangler.jsonc                 # Cloudflare Workers Static Assets 設定
├── .gitignore
└── public/
    ├── index.html                 # ポータル本体（3 カテゴリ・6 サイト）
    ├── styles.css                 # レイアウト・スクロール連動アニメーション
    ├── script.js                  # Scroll-Driven Animations フォールバック & ナビ連動
    └── assets/
        ├── nature-morning.jpg     # 背景画像（朝）
        ├── nature-forest.jpg      # 背景画像（森）
        ├── nature-lake.jpg        # 背景画像（湖）
        ├── cover-print-order.png  # カバー画像：プリントオーダー
        ├── cover-print-manual.png # カバー画像：プリントマニュアル
        ├── cover-inventory.png    # カバー画像：在庫管理
        ├── cover-packing.png      # カバー画像：封入・納品管理
        ├── cover-attendance.png   # カバー画像：上土出席体調管理
        └── cover-kiiya.png        # カバー画像：KIIYA 見落としチェッカー
```

---

## 5. ローカル確認・デプロイ手順

### ローカルプレビュー
ビルド不要のため、任意の静的サーバーまたは Wrangler でそのまま確認できます。

```sh
# Wrangler を使う場合
npx wrangler dev

# Python の簡易サーバーを使う場合
python3 -m http.server 8080 --directory public
```

### Cloudflare Workers へのデプロイ
```sh
npx wrangler login
npx wrangler deploy
```
