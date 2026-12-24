# GlobalLingo AI

世界中の言語を、意味だけでなく**文化・習慣・ネットスラング・タブー・安全な言い換え**まで理解できる多言語対応AI語学学習プラットフォームです。

> **現在のステータス: Phase 1（プロジェクト基盤・ホーム画面完成）**  
> すべての機能を一括実装せず、動作する土台を段階的に拡張しています。未実装の画面は「開発予定」として正直に表示しています。

## 主な特徴（Phase 1 で動作中）

- **統一デザインシステム**: ダークモード（濃紺 × パープル × ブルー）／ライトモード（ホワイト × グレー × パープル × 淡いブルー）を即時切替
- **多言語 UI & RTL 対応**: `日本語 (JA)` / `English (EN)` / `العربية (AR / RTL)` 切替に対応し、CSS 論理プロパティでレイアウト崩れを防止
- **クイック言語設定**: 母語・学習言語（8言語サンプル・100+言語へ拡張可能な設計）・学習レベルをローカル保存
- **無料ブラウザ音声プレビュー**: 有料 API や外部送信なしで `Web Speech API` (`speechSynthesis`) による読み上げを実行
- **Culture & Slang プレビュー**: 地域・時代・世代を区別し、背景・注意・安全な言い換えを非断定アプローチで表示
- **全10画面の設計ロードマップ**: クリック可能なモーダルで各画面の実装状況と設計方針を確認可能

## 技術構成

- **Next.js** (App Router) / **React** / **TypeScript** (`strict: true`)
- **Tailwind CSS v4** (CSS variables + RTL logical utilities)
- **Web Speech API**（ブラウザ標準・無料優先）
- **Supabase 対応設計**（`src/lib/db/supabase-config.ts` に将来の接続契約を分離）
- **差し替え可能な AI プロバイダ設計**（`src/lib/ai/provider.ts` にサーバー側アダプタ契約を分離）

## ディレクトリ構成

```text
src/
├── app/
│   ├── error.tsx              # 秘密情報を露出しないエラーバウンダリ
│   ├── globals.css            # 統一デザインシステム・ダーク/ライト・RTL対応
│   ├── layout.tsx             # 多言語フォントスタック & Provider
│   └── page.tsx               # ホーム画面
├── components/
│   ├── home/                  # Hero / VoicePreview / CulturePreview / Roadmap / Privacy
│   ├── layout/                # AppHeader / AppFooter
│   ├── providers/             # AppPreferencesProvider (テーマ・言語・RTL・レベル)
│   └── ui/                    # Icons (SVG) / Badge
├── config/
│   ├── languages.ts           # 拡張可能な言語レジストリ
│   ├── navigation.ts          # 全10画面のメタデータと正直な実装ステータス
│   └── sample-culture.ts      # 文化・スラング教育サンプル
├── lib/
│   ├── ai/provider.ts         # 将来のサーバー側AIアダプタ契約（APIキー不要）
│   ├── db/supabase-config.ts  # 将来のSupabase設定契約（サーバー専用検証）
│   ├── i18n/dictionaries.ts   # JA / EN / AR (RTL) UI辞書
│   ├── security/              # env / validation / rate-limit ユーティリティ
│   └── speech/web-speech.ts   # 安全なWeb Speech APIラッパー
└── types/domain.ts            # 共通ドメイン型
```

## ローカル開発

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:3000` を開いてください。APIキーや外部サービス契約は不要です。

### 環境変数（将来の Phase 3 / Supabase 導入時）

`.env.example` を `.env.local` にコピーして使用します。

- `.env` / `.env.local` は `.gitignore` で除外されています。
- 秘密情報は絶対に `NEXT_PUBLIC_` プレフィックスを付けないでください。
- ソースコードやフロントエンド JS に API キーを埋め込まないでください。

## 確認コマンド

```bash
npx tsc --noEmit   # TypeScript 型チェック
npm run lint       # ESLint チェック
npm run build      # 本番ビルドテスト
npm audit          # 依存パッケージ脆弱性チェック
```

## 音声データ・プライバシー原則

1. マイク使用前に必ずユーザーの明示的な許可を取得（Phase 2 実装時）
2. 録音中は画面上に明確なインジケーターを表示
3. 音声データを必要以上に保存しない（Phase 1 は TTS のみ・ローカル処理）
4. 外部 AI サービスへ送信する場合は必ず事前に通知し、ユーザーによる削除手段を提供
5. 保存する場合は目的と保存期間を明示

## 開発ロードマップ（全10画面）

| 画面 | 状態 | 備考 |
| --- | --- | --- |
| ホーム | 公開中 | Phase 1 完了 |
| 言語選択 | 一部体験可 | ホームのクイック選択が動作、専用カタログは今後実装 |
| 音声練習 | 一部体験可 | TTS プレビュー動作、STT/録音は Phase 2 |
| 文化・スラング辞典 | 一部体験可 | サンプル3件プレビュー動作、検索辞典は Phase 2 |
| 学習ダッシュボード | 開発予定 | Phase 2 |
| 単語学習 | 開発予定 | Phase 2 |
| 文法学習 | 開発予定 | Phase 2 |
| AIチャット | 開発予定 | Phase 3（サーバー側差し替え可能アダプタ） |
| 学習履歴 | 開発予定 | Phase 3 |
| 設定 | 開発予定 | Phase 3 |

## セキュリティ・GitHub公開前の注意

- GitHub 公開前に `.gitignore`、秘密情報スキャン、Git履歴スキャン、`npm audit`、型チェック、ビルドを実施してください。
- GitHub 上では **Secret Scanning** および **Dependabot**（`.github/dependabot.yml` 同梱済み）の有効化を推奨します。
- 本番デプロイ時は、使用環境に応じた厳格な **Content-Security-Policy (CSP)**（nonceベース）と分散レート制限（Redis/Upstash 等）を追加してください。

## ライセンス

MIT（公開前に必要に応じて `LICENSE` ファイルを追加してください）
