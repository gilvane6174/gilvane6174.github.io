/*
 * ============================================================
 *  管理人のおすすめ（HOMEに、開くたびにランダムで1つ表示されます）
 * ============================================================
 *
 *  ■ 書き方
 *    { kind: "小説", title: "題名", text: "ひとこと紹介", url: "https://〜" },
 *
 *    ・足す：1行足す　・消す：その行を消す
 *    ・kind は「小説」「記事」など、短い言葉なら何でも使えます
 *    ・先に kind をひとつ選び、その中から1件を選びます（件数の多い種類ばかりが出ないように）
 *    ・文字は必ず "  "（半角のダブルクォート）で囲み、行の最後に ,（半角カンマ）を付ける
 *    ・URL は https:// で始まるものだけ表示されます
 *
 *  ■ 書き間違えたとき
 *    おすすめの欄が出なくなるだけで、ほかの部分は壊れません。
 * ============================================================
 */
window.YY_PICKS = [
  { kind: "小説", title: "二重感嘆符", text: "恋人が疑ったのは浮気。警察が疑ったのは、殺人。", url: "https://note.com/yoshiokayutaka/m/m3c563ca23bde" },
  { kind: "小説", title: "乱数のシード", text: "様々な人間がそれぞれ何かに執着するサスペンス。", url: "https://note.com/yoshiokayutaka/m/maa8d60a3ae51" },
  { kind: "小説", title: "Guardians ～お前の笑顔がまた見たい～", text: "警察官、ハッカー、詐欺師の三人が手を組むクライムサスペンス。", url: "https://note.com/yoshiokayutaka/m/m75891bb9ccd9" },
  { kind: "小説", title: "偽善の救済屋～ブラック・メシア～", text: "善悪の境が溶け込む、クライムサイコサスペンス。", url: "https://note.com/yoshiokayutaka/m/m09d80c5c579c" },
  { kind: "記事", title: "Googleアカウントのセキュリティ設定チェックリスト", text: "乗っ取りを防ぐために見直したい、7つの設定。", url: "https://yoshiokayutaka.hateblo.jp/entry/2026/12/20/173944" },
  { kind: "記事", title: "AIで文章を校正するやり方", text: "誤字脱字を見つける手順と、人が最後に確認する点。", url: "https://yoshiokayutaka.hateblo.jp/entry/2026/12/02/112206" },
  { kind: "記事", title: "個人情報流出の対処法", text: "通知が届いたときに確認する順番と、漏れた項目別の対策。", url: "https://yoshiokayutaka.hateblo.jp/entry/2026/11/23/221425" },
  { kind: "記事", title: "不正ログインの確認方法", text: "ログイン履歴の見方と、気づいたときの初動対応。", url: "https://yoshiokayutaka.hateblo.jp/entry/2026/11/29/165516" },
  { kind: "記事", title: "パスキーとは？", text: "パスワードとの違いと、使い始める前の注意点。", url: "https://yoshiokayutaka.hateblo.jp/entry/2026/11/29/145437" },
  { kind: "記事", title: "二段階認証と二要素認証の違いとは？", text: "似ているようで違う2つを、具体例で解説しています。", url: "https://yoshiokayutaka.hateblo.jp/entry/2026/11/28/165315" },
  { kind: "読み物", title: "こころを読むための心理学用語帳", text: "心理学の用語を、日常生活と結びつけて紹介しています。", url: "https://note.com/yoshiokayutaka/m/m10750bce3c63" },
  { kind: "読み物", title: "犯罪心理学対策室", text: "人が犯罪へ至る背景を、心理学の観点から考えます。", url: "https://note.com/yoshiokayutaka/m/m713fc62b953c" },
  { kind: "ともしびアトラス", title: "ともしびアトラス", text: "公的な情報を、ひとつの地球儀から探せます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/" },
  { kind: "ツール", title: "こもれびデスク", text: "休み希望からシフト案を作れる、無料の記録ツールです。", url: "https://gilvane6174.github.io/komorebi-desk/" },
  { kind: "ともしびアトラス", title: "ともしびアトラスについて", text: "目的、情報源、更新の方法をまとめています。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/about.html" },
  { kind: "ともしびアトラス", title: "大切なものを失ったあと", text: "悲しみとの付き合い方と、手続きの入口です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/after-loss.html" },
  { kind: "ともしびアトラス", title: "AIと人間の暮らし", text: "仕組み、得意と苦手、もっともらしい誤り、個人情報、頼りすぎ、安全な使い方。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/ai-and-life.html" },
  { kind: "ともしびアトラス", title: "過去の記録の一覧", text: "これまでに載せた情報を、年や分野からさかのぼれます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/archive.html" },
  { kind: "ともしびアトラス", title: "文明の裏側", text: "電気・水道・下水・物流・通信・食べ物・お金が毎日届く仕組み。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/behind-civilization.html" },
  { kind: "ともしびアトラス", title: "防災・携帯版", text: "災害のときにすぐ見る、文字だけの短いまとめです。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/bousai-pocket.html" },
  { kind: "ともしびアトラス", title: "支える人を支える", text: "家族の介護・ヤングケアラー・介護や福祉で働く人の休み方と相談先。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/caregivers.html" },
  { kind: "ともしびアトラス", title: "世界をくらべる", text: "貧困・格差・物価・教育などの公的な統計を、国ごとに比べられます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/compare.html" },
  { kind: "ともしびアトラス", title: "テーマで読む", text: "子どもの貧困、詐欺、暑さ対策などを、テーマ別に読めます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/connections.html" },
  { kind: "ともしびアトラス", title: "国ごとの緊急の番号と相談先", text: "40の国と地域の、警察・救急・消防の番号です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/country-help.html" },
  { kind: "ともしびアトラス", title: "防犯対策", text: "詐欺・闇バイトの見分け方、住まいの防犯（鍵の管理）と相談先。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/crime-prevention.html" },
  { kind: "ともしびアトラス", title: "加害と被害の連鎖を考える", text: "偏見に頼らず、回復と立ち直りの支えを考えます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/cycles-of-harm.html" },
  { kind: "ともしびアトラス", title: "情報漏えいに巻き込まれたかもしれないとき", text: "確認することと、相談先をまとめています。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/data-leak.html" },
  { kind: "ともしびアトラス", title: "障がいのある人の福祉サービス・施設の探し方", text: "サービスの種類と、全国の事業所の探し方です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/disability-services.html" },
  { kind: "ともしびアトラス", title: "災害と多様な人々", text: "高齢の人・障がいのある人・乳幼児と妊娠中の人・外国の人・ペットと暮らす人の備え。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/disaster-diversity.html" },
  { kind: "ともしびアトラス", title: "地球46億年の記録", text: "地球の誕生、生命の進化、5回の大量絶滅、人類の登場を時系列で。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/earth-history.html" },
  { kind: "ともしびアトラス", title: "急な病気・けがのとき", text: "症状からの検索と、救急相談の案内です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/emergency-care.html" },
  { kind: "ともしびアトラス", title: "ことばの深呼吸（英単語）", text: "静かな画面に、英単語と意味がゆっくり浮かびます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/english-words.html" },
  { kind: "ともしびアトラス", title: "世界の普通の暮らし", text: "住まい・学校・働き方・医療・食・老後を、決めつけずに比べる方法。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/everyday-life-world.html" },
  { kind: "ともしびアトラス", title: "ひとり親家庭の支援と相談先の探し方", text: "手当や就業支援と、窓口の探し方をまとめています。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/family-support.html" },
  { kind: "ともしびアトラス", title: "食の安全（日常編）", text: "食中毒の起き方、家庭でできる6つのポイント、消費期限と賞味期限、加熱の目安。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/food-safety.html" },
  { kind: "ともしびアトラス", title: "知らないと受けられない支援", text: "医療費・年金・家賃・教育費の減免と給付の一覧。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/hidden-support.html" },
  { kind: "ともしびアトラス", title: "人権の歴史", text: "世界人権宣言、子どもの権利条約、障がい者権利条約、働く人の権利はどう形づくられてきたか。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/human-rights-history.html" },
  { kind: "ともしびアトラス", title: "もしも世界が止まったら", text: "電気・水道・物流・通信が止まると暮らしはどう変わるか（教育用の思考実験）。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/if-world-stopped.html" },
  { kind: "ともしびアトラス", title: "情報の真偽を見分ける", text: "偽・誤情報、AIで作られた画像や動画、切り抜き、誤解を招くグラフ。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/info-check.html" },
  { kind: "ともしびアトラス", title: "世界の見えない格差", text: "安全な水、トイレ、インターネット…国際機関の統計で見る暮らしの差。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/invisible-inequalities.html" },
  { kind: "ともしびアトラス", title: "情報・セキュリティのことば", text: "ITとセキュリティの用語を、カードで学べます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/it-words.html" },
  { kind: "ともしびアトラス", title: "日本に来た人・暮らし始めた人へ", text: "緊急の番号、地震、病院、相談先の案内です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/japan-guide.html" },
  { kind: "ともしびアトラス", title: "人類の知識保管庫", text: "無料で使える公的な資料・図書館・論文・地図・法令・統計・オフラインの百科事典の入口。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/knowledge-archive.html" },
  { kind: "ともしびアトラス", title: "こころの応急手当", text: "不安な夜に開くページです。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/kokoro-care.html" },
  { kind: "ともしびアトラス", title: "学び直し・仕事の準備", text: "無料の学習サイトや資格の公式ページを案内しています。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/learning.html" },
  { kind: "ともしびアトラス", title: "人生の再建ノート", text: "仕事・病気・死別・離婚・お金・住まいを失ったとき、今日・1週間・1か月にすること。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/life-restart.html" },
  { kind: "ともしびアトラス", title: "暮らしの相談", text: "お金・仕事・家族・障がい・ひとり親・体調の困りごとから公的な相談先を探す。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/life-support.html" },
  { kind: "ともしびアトラス", title: "人を操る仕組みを知る", text: "悪質商法・強引な勧誘・心理的支配・経済的支配から身を守る。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/manipulation.html" },
  { kind: "ともしびアトラス", title: "夜の港", text: "眠れない夜のための、絵の中の小さな港です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/midnight-harbor.html" },
  { kind: "ともしびアトラス", title: "探したが、いまは載せていないもの", text: "載せなかったものと、その理由の一覧です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/not-listed.html" },
  { kind: "ともしびアトラス", title: "電気もネットもない日の知識", text: "停電・断水・通信障害の備えをまとめています。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/offline-survival.html" },
  { kind: "ともしびアトラス", title: "社会との距離を取りながら生きる", text: "家からできる学び・仕事・相談の案内です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/own-pace.html" },
  { kind: "ともしびアトラス", title: "心理学のことば", text: "心理学の用語を、カードで学べます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/psychology-words.html" },
  { kind: "ともしびアトラス", title: "文明リスタート・ノート", text: "もしも文明が止まったら、と考えてみるページです。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/restart-notes.html" },
  { kind: "ともしびアトラス", title: "安全に暮らす", text: "詐欺・闇バイト・情報漏えい・ネットの安全・災害への備えのまとめ。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/safety.html" },
  { kind: "ともしびアトラス", title: "個人でできるセキュリティ対策", text: "公的機関がすすめる基本の対策です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/security-basics.html" },
  { kind: "ともしびアトラス", title: "このサイトの安全対策", text: "ともしびアトラスで行っている対策と点検を公開しています。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/site-security.html" },
  { kind: "ともしびアトラス", title: "目的から探す", text: "全ページを、目的別に案内しています。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/start.html" },
  { kind: "ともしびアトラス", title: "今日の世界", text: "天気、地震、何の日かを1ページで確認できます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/today.html" },
  { kind: "ともしびアトラス", title: "ともしび道具箱", text: "備蓄の計算やタイマーなど、22種の道具です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/toolkit.html" },
  { kind: "ともしびアトラス", title: "困りごとの逆引き", text: "いま困っている状況から、公的な相談先を探せます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/troubles.html" },
  { kind: "ともしびアトラス", title: "人類が残した課題", text: "まだ解けていない課題と、取り組む機関を紹介します。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/unfinished-problems.html" },
  { kind: "ともしびアトラス", title: "このサイトの更新", text: "ともしびアトラスの更新の記録です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/updates.html" },
  { kind: "ともしびアトラス", title: "今週のともしび", text: "今週載せた公的な情報のまとめです。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/weekly.html" },
  { kind: "ともしびアトラス", title: "福祉・暮らしの相談先をさがす", text: "困りごと別・都道府県別に探せます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/welfare-guide.html" },
  { kind: "ともしびアトラス", title: "都道府県別の相談先と災害情報", text: "47都道府県の公式の相談先です。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/welfare-pref.html" },
  { kind: "ともしびアトラス", title: "人はなぜ間違えるのか", text: "正常性バイアス・同調・確証バイアス・傍観者効果を日常の例で。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/why-mistakes.html" },
  { kind: "ともしびアトラス", title: "世界遺産を旅する", text: "日本の世界遺産を、絵と一緒にめぐります。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/world-heritage.html" },
  { kind: "ともしびアトラス", title: "吉岡美術館", text: "創作の展示室です。入口のページをご覧いただけます。", url: "https://gilvane6174.github.io/Tomoshibi-atlas/museum/" }
];
