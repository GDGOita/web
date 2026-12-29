# GDG Oita Website (`gdg.oitan.jp`)

大分県を中心に活動する開発者コミュニティ **GDG Oita（Google Developer Group Oita）** の公式サイトです。  
[Astro](https://astro.build/) で静的サイト生成（SSG）を行い、GitHub Pages で公開します。

- サイトURL: https://gdg.oitan.jp/
- X: https://x.com/gdgoita (`#GDGOita`)
- Discord: https://discord.gg/KTXZUSRSws
- connpass: https://gdg-oita.connpass.com/
- GDG 公式（Bevy）: https://gdg.community.dev/gdg-oita/

## 開発コマンド

Node.js 22.23+（推奨: Node.js 24 LTS 以上）を使用します。

```bash
npm install
npm run dev      # ローカル開発サーバー (http://localhost:4321)
npm run check    # 型チェック・Astro チェック
npm run build    # dist/ へ本番静的ビルド
npm run preview  # ビルド結果のプレビュー
```

## イベントの追加方法

1. （任意）OGP / カバー画像（推奨 `1200x630` PNG）を以下に配置します：
   - `src/assets/events/<slug>.png`（Astro の画像最適化用）
   - `public/ogp/events/<slug>.png`（OGP メタタグの絶対 URL 用）
2. `src/content/events/<slug>.md` を作成し、以下のフロントマターを記入します：

```markdown
---
title: "【第2回】GDG Oita ..."
edition: "#2"
description: "一覧カードや OGP に表示される簡潔な説明文"
date: 2027-01-30
startTime: "14:00"
endTime: "17:00"
status: "upcoming" # "upcoming" | "past"（省略時はビルド日の JST と比較して自動判定）
venue: "電脳ラボ"
venueAddress: "〒870-0021 大分県大分市府内町1-4-12 小松ビル4F"
venueMapUrl: "https://maps.app.goo.gl/bpxKc86ntzdKGVSc8"
fee: "無料"
capacity: "15名"
tags:
  - AI / Gemini
  - ハンズオン
hashtags:
  - "#GDGOita"
connpassUrl: "https://gdg-oita.connpass.com/event/..."
bevyUrl: "https://gdg.community.dev/events/..."
cover: "../../assets/events/<slug>.png"
ogImage: "/ogp/events/<slug>.png"
draft: false
---

ここにイベント詳細・タイムテーブル・レポートなどを Markdown で記載します。
```

`main` ブランチへ push すると、GitHub Actions が自動でビルド・デプロイします。

## GitHub Pages ＋ カスタムドメイン（`gdg.oitan.jp`）設定

1. **`oitan.jp` の DNS 設定**
   - 種別: `CNAME`
   - ホスト名: `gdg`
   - 値: `gdgoita.github.io`
2. **GitHub リポジトリ設定（`Settings > Pages`）**
   - **Build and deployment > Source**: `GitHub Actions`
   - **Custom domain**: `gdg.oitan.jp` を保存（`public/CNAME` にも記載済み）
   - DNS 反映後、**Enforce HTTPS** を有効化
3. **（推奨）ドメイン検証**
   - `GDGOita` Organization の **Settings > Verified & approved domains** で `gdg.oitan.jp`（または `oitan.jp`）を検証すると、サブドメイン乗っ取りを防げます。

## 免責事項

GDG Oita は独立した開発者コミュニティグループであり、当サイトの活動内容や見解は Google 社の公式見解を代表するものではありません。
