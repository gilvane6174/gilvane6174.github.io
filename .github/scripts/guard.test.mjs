// 混入の検査そのものの試験。わざと悪いものを入れた写しを作り、止まることを確かめる
import { cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { notable, scan } from "./guard.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const edit = (file, from, to) => (dir) => {
  const text = readFileSync(join(dir, file), "utf8");
  if (!text.includes(from)) throw new Error(`試験の準備ができない：${file}`);
  writeFileSync(join(dir, file), text.replace(from, () => to));
};
const put = (file, body) => (dir) => writeFileSync(join(dir, file), body);
const tail = (file, body) => (dir) => writeFileSync(join(dir, file), Buffer.concat([readFileSync(join(dir, file)), Buffer.from(body)]));

const CASES = [
  ["ページの中のプログラム", edit("index.html", "</body>", "<script>1</script></body>")],
  ["外のプログラム", edit("index.html", "</head>", '<script src="https://github.com/a.js"></script></head>')],
  ["on… のプログラム", edit("about.html", "<main", '<main onclick="a()"')],
  ["埋め込み", edit("novel.html", "</main>", '<iframe src="index.html"></iframe></main>')],
  ["CSP をゆるめる", edit("work.html", "script-src 'self'", "script-src 'self' 'unsafe-inline'")],
  ["CSP を消す", edit("news.html", "require-trusted-types-for 'script'", "")],
  ["一覧に無いサイト", edit("data/links.js", "https://x.com/", "https://x.example.net/")],
  ["http のリンク", edit("data/links.js", "https://x.com/", "http://x.com/")],
  ["リンク切れ", edit("index.html", 'href="about.html"', 'href="abuot.html"')],
  ["noopener なし", edit("about.html", ' rel="noopener noreferrer"', "")],
  ["innerHTML", tail("js/nav.js", "\ndocument.body.innerHTML = 'a';\n")],
  ["外との通信", tail("js/nav.js", "\nfetch('a');\n")],
  ["鍵", tail("README.md", `\n${"gh" + "p_"}${"a1".repeat(18)}\n`)],
  ["メールアドレス", tail("README.md", `\nsomeone${"@"}mail.test\n`)],
  ["見えない文字", tail("data/news.js", "\n// \u200b\n")],
  ["知らないファイル", put("package.json", "{}")],
  ["知らない自動処理", put(".github/workflows/other.yml", "on: push\n")],
  ["固定していない部品", edit(".github/workflows/check.yml", /uses: (\S+)/.exec(readFileSync(join(root, ".github/workflows/check.yml"), "utf8"))[1], "actions/checkout@v7")],
  ["書き込みの権限", edit(".github/workflows/patrol.yml", "contents: read", "contents: write")],
  ["画像の余分なデータ", tail("media/atlas-1.jpg", "abc")],
  ["動画の撮影場所", tail("media/komorebi-desk.mp4", Buffer.from([0xa9, 0x78, 0x79, 0x7a]))],
  ["消してはいけない動画", (dir) => rmSync(join(dir, "media/tomoshibi-atlas-loop.webp"))],
  ["Search Console のタグを消す", edit("index.html", "google-site-verification", "x")],
  ["近道のファイル", (dir) => symlinkSync("/etc/hostname", join(dir, "media/a.jpg"))],
];

const copy = () => {
  const dir = mkdtempSync(join(tmpdir(), "guard-"));
  cpSync(root, dir, { recursive: true, filter: (src) => src !== join(root, ".git") });
  return dir;
};
let bad = 0;
const say = (ok, name) => { if (!ok) bad++; console.log(`${ok ? "合格" : "不合格"}：${name}`); };

const clean = copy();
const found = scan(clean);
say(found.length === 0, `そのままの中身は通る${found.length ? `（${found.slice(0, 5).join("／")}）` : ""}`);
for (const [name, change] of CASES) {
  const dir = copy();
  change(dir);
  say(scan(dir).length > 0, `止まる：${name}`);
  rmSync(dir, { recursive: true });
}
const dir = copy();
rmSync(join(dir, "media/atlas-1.jpg"));
put("SECURITY.md", "a")(dir);
const n = notable(clean, dir);
say(n.gone.includes("media/atlas-1.jpg") && n.core.includes("SECURITY.md"), "消えるファイルと、安全の作りの変更を知らせる");
rmSync(dir, { recursive: true });
rmSync(clean, { recursive: true });
process.exit(bad ? 1 : 0);
