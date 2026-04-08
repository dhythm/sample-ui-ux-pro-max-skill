# sample-ui-ux-pro-max-skill

[ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/) を試すためのサンプルリポジトリです。

## ui-ux-pro-max-skill とは

AI コーディングエージェント向けの UI/UX デザインインテリジェンススキルです。以下のデザインナレッジをエージェントに提供します。

- **67 種類のスタイル** — glassmorphism, minimalism, brutalism, neumorphism, bento grid など
- **96 種類のカラーパレット**
- **57 種類のフォントペアリング**
- **99 の UX ガイドライン**
- **25 種類のチャートタイプ**

## 対応エージェント / IDE

このリポジトリには以下の 14 エージェント向けのスキル定義が含まれています。

| ディレクトリ | エージェント / IDE |
|---|---|
| `.claude/` | Claude Code |
| `.cursor/` | Cursor |
| `.gemini/` | Gemini |
| `.github/prompts/` | GitHub Copilot |
| `.windsurf/` | Windsurf |
| `.trae/` | Trae |
| `.codex/` | Codex |
| `.continue/` | Continue |
| `.kiro/` | Kiro |
| `.opencode/` | OpenCode |
| `.qoder/` | Qoder |
| `.roo/` | Roo Code |
| `.agent/` | Agent |
| `.codebuddy/` | CodeBuddy |

## 対応テクノロジースタック

React, Next.js, Vue, Svelte, SwiftUI, React Native, Flutter, Tailwind CSS, shadcn/ui など 13 スタック

## 使い方

このリポジトリをクローンし、対応するエージェント上で UI/UX 関連のタスクを実行すると、スキルが自動的に適用されます。

```bash
git clone https://github.com/<your-username>/sample-ui-ux-pro-max-skill.git
cd sample-ui-ux-pro-max-skill
```

たとえば Claude Code で以下のように使えます。

```
# ランディングページを作成
/ui-ux-pro-max でモダンなランディングページを作成して

# デザインレビュー
/ui-ux-pro-max で既存のコードをレビューして
```

## Gallery

各エージェントが生成した金融機関向け SaaS ホームページの比較です。

| Claude Code | Codex |
|:-:|:-:|
| ![Claude Code](screenshots/claude.png) | ![Codex](screenshots/codex.png) |

| Cursor | Gemini |
|:-:|:-:|
| ![Cursor](screenshots/cursor.png) | ![Gemini](screenshots/gemini.png) |

## スクリーンショットの撮り方

[agent-browser](https://github.com/nichochar/agent-browser) を使って、各ページのフルページスクリーンショットを取得できます。

### セットアップ

```bash
# agent-browser をインストール
npm install agent-browser

# Chrome for Testing をダウンロード・セットアップ
npx agent-browser install
```

### スクリーンショットを撮る

```bash
# 1. ブラウザでページを開く
npx agent-browser open "file://$(pwd)/claude/index.html"

# 2. ページの読み込み完了を待つ（外部フォントや CDN の読み込みがあるため）
npx agent-browser wait 3000

# 3. スクロールアニメーション要素を強制表示（後述）
npx agent-browser eval "document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'))"
npx agent-browser wait 500

# 4. フルページスクリーンショットを保存
npx agent-browser screenshot --full ./screenshots/claude.png

# 5. ブラウザを閉じる
npx agent-browser close
```

> **Note:** 多くのページは IntersectionObserver によるスクロール連動アニメーション（fade-in / reveal）を使用しています。フルページスクリーンショットではスクロールイベントが発生しないため、`eval` でアニメーション完了状態のクラスを付与しないと、画面外の要素が透明のままキャプチャされます。

### 各ページのアニメーション解除コマンド

| ディレクトリ | eval コマンド |
|---|---|
| claude | `document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'))` |
| codex | `document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'))` |
| cursor | `document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'))` |
| gemini | `document.querySelectorAll('.feature-card, .cta-box').forEach(el => { el.style.opacity='1'; el.style.transform='translateY(0)'; })` |

### 全ページを一括撮影

```bash
mkdir -p screenshots

# 各ページのアニメーション解除用 eval を定義
declare -A REVEAL_EVAL
REVEAL_EVAL[claude]="document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'))"
REVEAL_EVAL[codex]="document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'))"
REVEAL_EVAL[cursor]="document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'))"
REVEAL_EVAL[gemini]="document.querySelectorAll('.feature-card, .cta-box').forEach(el => { el.style.opacity='1'; el.style.transform='translateY(0)'; })"

for dir in claude codex cursor gemini; do
  [ -f "$dir/index.html" ] || continue
  npx agent-browser open "file://$(pwd)/$dir/index.html"
  npx agent-browser wait 3000
  npx agent-browser eval "${REVEAL_EVAL[$dir]}"
  npx agent-browser wait 500
  npx agent-browser screenshot --full "./screenshots/$dir.png"
done
npx agent-browser close
```
