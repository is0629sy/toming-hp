# TOMING ホームページ

富岡町（福島県）の小中学生を対象としたデジタル体験拠点「TOMING」の公式ホームページです。

## カラーの変更方法

`assets/css/global.css` の `:root` セクションの変数を変更してください。
**1ファイルを編集するだけでサイト全体の配色が変わります。**

```css
:root {
  --color-primary: #5BC8C8;   /* メインカラー */
  --color-secondary: #F5E97A; /* アクセントカラー */
  --color-accent: #FF8FAB;    /* 強調カラー */
}
```

## プレースホルダー一覧

サイト内で `{{}}` で囲まれた箇所は要確認・要入力の項目です。

| プレースホルダー | 内容 | 対象ファイル |
|---|---|---|
| `{{住所}}` / `{{住所をここに入力}}` | 富岡ワーキングベースの正式住所 | index.html, access/index.html |
| `{{運営会社名}}` | 運営会社名 | 全ページ（フッター等） |
| `{{交通アクセス情報}}` | 最寄り駅・バス停等 | access/index.html |
| `{{駐車場情報}}` | 駐車場の有無・台数 | access/index.html |
| `{{メールアドレス}}` | お問い合わせ用メールアドレス | access/index.html |

## ローカルでの確認方法

```bash
# Python 3
python3 -m http.server 8080

# Node.js
npx serve .
```

ブラウザで `http://localhost:8080` を開いてください。
