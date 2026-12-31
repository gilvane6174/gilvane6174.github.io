# Yoshioka Yutaka — 個人サイト

吉岡有隆の個人サイト。HTML / CSS / JavaScript だけの静的サイトで、サーバー処理・データベース・外部ライブラリ・Cookie・アクセス解析は使っていません。

## 構成

| ファイル | 内容 |
|---|---|
| `index.html` | HOME |
| `about.html` | ABOUT |
| `novel.html` | NOVEL / ARTICLE |
| `work.html` | ご依頼の方へ |
| `news.html` | 更新履歴の一覧（新しい順に最大50件。HOMEには新しい5件だけ表示） |
| `404.html` | ページが見つからないときの画面（GitHub Pages が自動で使用） |
| `403.html` | アクセス拒否時の画面。配信側で403を返す設定がある場合のみ使用（GitHub Pages 単体では使われない） |
| `maintenance.html` | 改造中画面（差し替え用） |
| `data/news.js` | 更新履歴（HOMEに表示） |
| `data/links.js` | リンク集（ABOUTに表示） |
| `css/base.css` | 全ページ共通の色（ライト／ダーク）・文字の折り返し・読み込み中の画面 |
| `css/retro.css` | HOME・ABOUT・NOVEL・更新履歴・エラー画面の配置 |
| `css/work.css` | ご依頼ページの見た目 |
| `js/common.js` | 全ページ共通：他サイトへの埋め込み防止、ライト／ダーク切替（新しく開いたときはダーク。同じタブの中では選んだ表示を引き継ぐ）、印刷時は一時的にライト表示 |
| `js/retro.js` | HOME・ABOUTなどの演出（読み込み中（1日1回）・カウンター・管理人ステータス・おばけ更新）、更新履歴とリンク集の表示 |
| `js/toys.js` `css/toys.css` | HOMEの「管理人のおすすめ」と、3分さわらないと出るスクリーンセーバー（紹介動画の再生中は出ない）。`css/toys.css` には画面の写真の並びも入っている |
| `data/picks.js` | 「管理人のおすすめ」に出す小説・記事・ともしびアトラスの各ページの一覧（開くたびにランダム） |
| `media/` | 紹介動画（mp4）と、再生前の画像・画面の写真（jpg、960×540）。写真はHOMEとご依頼ページで同じものを使い、押すと大きく開く。動画は、開いて再生するまで読み込まない |
| `js/gold.js` | ご依頼ページの金色の粒子（画面のふちだけ。波紋が届くと明るくなる） |
| `js/work-tools.js` | ご依頼ページの「文面をコピー」「印刷・PDF保存」ボタン |
| `js/ripple.js` | ご依頼ページの波紋の背景 |
| `js/nav.js` | スマホ・タブレット用の、右上のメニューボタン（HOME・ABOUT・NOVEL・更新履歴・ご依頼ページ。見た目は `css/retro.css` と `css/work.css`） |
| `favicon.svg` `icon-*.png` `site.webmanifest` | タブのアイコンと、スマホやパソコンのホーム画面に置いたときのアイコン・名前（「吉岡有隆」）。`icon-mask-512.png` はAndroidが丸などに切り抜く用、`favicon.ico` はWindowsのショートカットなど |
| `ogp.png` | SNSで共有したときに表示される画像 |
| `.nojekyll` | GitHub Pages の Jekyll 処理を止める |
| `robots.txt` | クロール制限なし＋sitemap.xmlの場所を案内。Tomoshibi-atlas/ など同じドメインの全ページにも効く |
| `sitemap.xml` | 検索エンジン向けのページ一覧（こもれびデスクの紹介ページも入れる）。ページを増やしたら1行足す |

## 変更するときに直す場所

| 変えたいもの | 直すファイル |
|---|---|
| 更新履歴 | `data/news.js` だけ（HOMEの表示件数は `index.html` の `data-limit="5"`） |
| ABOUTのリンク集 | `data/links.js` だけ |
| お問い合わせフォームのURL・注意書き | `index.html`・`about.html`・`work.html`（2か所）・`maintenance.html` の計5か所（`forms.gle` の短縮URLではなく、`docs.google.com/forms/…/viewform` の正式URLを使う） |
| メニュー（HOME/ABOUT等） | `index.html`・`about.html`・`novel.html`・`work.html`（`work.html` は上部の別メニュー） |
| フッターの著作権表記 | `index.html`・`about.html`・`novel.html`・`work.html`・`maintenance.html` |
| ページを増やす・消す | 該当HTML＋`sitemap.xml`＋必要ならメニュー |
| わいさぽの案内 | 案内の正本は note の記事（https://note.com/yoshiokayutaka/n/nc51fdd4ce52d）。サイトには紹介文とリンクだけ：`index.html`（2か所）・`about.html`・`work.html`・`data/links.js`。記事のURLが変わったら、この5か所を直す |
| ともしびアトラス・こもれびデスクの紹介 | `index.html`・`about.html`・`work.html`（制作事例。HOMEとABOUTから `work.html#case-atlas`・`#case-komorebi` で直接開く）・`data/links.js` |
| 画面の写真 | `media/atlas-1〜6.jpg`・`media/komorebi-1〜6.jpg` を同じ名前・同じ大きさで差し替える。説明の文は `index.html` と `work.html` の2か所 |
| おすすめの追加・変更 | `data/picks.js` だけ |
| ご依頼ページの制作事例・記事リンク・進め方・よくある質問 | `work.html`（制作事例の数字や「2026年12月時点」は、内容を変えたときに見直す） |

URLを一括で探すときは、エディタの「フォルダ内を検索」で古いURLを検索すると漏れを防げます。

## アップロード前の確認

1. 手元でページを開き、HOMEの「更新履歴」とABOUTの「リンク集」が表示されることを確認する（空欄や「表示できませんでした」なら `data/` の書き間違い。カンマと `"` を確認）
2. 5ページ（HOME・更新履歴・ABOUT・NOVEL・ご依頼）のメニューとリンクを一通りクリックする。スマホの縦と横、タブレットの幅でも見る。「ライト」「ダーク」ボタン（ご依頼ページは右下のボタン）で切り替えて、両方の見た目も確認する
3. 差分に、パスワード・メールアドレス・住所・端末のフォルダ名などが入っていないか確認する
4. 上げる日が変わったら、日付をそろえる：`data/news.js`・`sitemap.xml`。動画を差し替えたときは `work.html` の `uploadDate`（2か所）も直す
5. 画像を足した場合は、位置情報などのメタデータを消してから入れる

## 安全設計

- 全ページに Content Security Policy を設定。自サイト以外のスクリプト・画像・動画・フォント・通信を読み込まない
- インラインスクリプト・インラインスタイル・`eval`・`innerHTML` を使わない。URL のパラメータやハッシュは使わず、画面にも表示しない（埋め込み防止で自ページのURLへ移動させる処理だけ例外）
- サイト自体は外部へデータを送らない。お問い合わせは Google フォームへの通常リンクのみ
- 外部リンクはすべて `rel="noopener noreferrer"`
- `index.html`・`about.html`・`work.html` の `<script type="application/ld+json">` は検索エンジン向けの名前・活動先の情報（データだけで、プログラムとしては実行されない）
- 他サイトの iframe 内に表示された場合は表示を止める（`js/common.js`）
- エラー画面（404/403）は JavaScript を一切使わない。URL や入力値を画面に表示しない
- `data/` のファイルの内容は文字としてだけ表示し、`https://` 以外のURLは表示しない
- ブラウザに保存するのは、localStorage の「この端末での訪問回数」の数字（カウンター演出用）と、「読み込み中」を最後に出した日付、sessionStorage の選んだ表示（`light` か `dark`。タブを閉じると消える）だけ。外部送信なし
- ライト／ダーク表示：新しく開いたときはダーク（同じタブの中では選んだ表示を引き継ぐ）。HOME・ABOUT・NOVEL・更新履歴はメニューの下の「ライト」「ダーク」ボタン、ご依頼ページは広い画面では右下のボタン、それより狭い画面では上のメニューの中で切り替える（`js/common.js`）。地下室・改造中の画面は暗い表示で固定（`<html data-theme-fixed="dark">`）
- ご依頼ページの波紋（`js/ripple.js`）は端末内の canvas に描くだけで外部通信なし。タブが裏にある間は停止し、「視差効果を減らす」設定では静止画のみ表示

アクセスカウンター・管理人ステータス・更新表示は演出で、実際の数値や状況ではありません。

## ライセンス

文章・作品・デザイン等の著作権は、特別な記載がある場合を除き、各制作者・権利者に帰属します。法令上認められる場合を除き、無断転載・複製・再配布はご遠慮ください。検索エンジンやAIによる読み取りは制限していません（`robots.txt`）。
