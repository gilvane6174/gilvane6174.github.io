/*
 * 混入の検査：入ってはいけないものが1つでもあれば止める（決まったプログラムだけで動き、通信はしない）
 *   node .github/scripts/guard.mjs [フォルダ]        中身を調べる（省略すると、このリポジトリ）
 *   node .github/scripts/guard.mjs --pr もと 変更後  プルリクエストのとき。もとの側の検査で、変更後の中身を調べる
 * 見つけても中身は表示しない（場所と種類だけ）
 *
 * 直すことがある所
 *   HOSTS … 新しいサイトへリンクするとき、そのドメインを足す
 *   PLACES … 新しい種類のファイルを置くとき
 *   MUST … 消してはいけないファイル
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// リンクしてよい先（外部）。ここに無いドメインへのリンクは止める
const HOSTS = new Set([
  "gilvane6174.github.io", "github.com", "note.com", "ameblo.jp", "yoshiokayutaka.hateblo.jp", "yoshiokayutaka.booth.pm",
  "www.amazon.co.jp", "coconala.com", "crowdworks.jp", "docs.google.com", "x.com", "www.instagram.com", "www.youtube.com",
  "suno.com", "buymeacoffee.com", "ofuse.me", "schema.org", "www.sitemaps.org", "www.w3.org", "docs.github.com",
]);

// 置いてよい場所と種類。ここに無いものは、知らないファイルとして止める
const PLACES = [
  /^[a-z0-9-]+\.html$/, /^(css\/[a-z-]+\.css|js\/[a-z-]+\.js|data\/[a-z-]+\.js)$/, /^media\/[a-z0-9-]+\.(jpg|png|webp|mp4)$/,
  /^(favicon\.(ico|svg)|ogp\.png|icon-[a-z0-9-]+\.png|site\.webmanifest|robots\.txt|sitemap\.xml)$/,
  /^(README\.md|SECURITY\.md|\.nojekyll|\.gitignore)$/,
  /^\.github\/(CODEOWNERS|dependabot\.yml|workflows\/(check|patrol|keepalive)\.yml|scripts\/(guard|guard\.test|patrol)\.mjs)$/,
];

// 消してはいけないファイル。*-loop.webp は、ほかのリポジトリの README からも使っている
const MUST = [
  ".nojekyll", "index.html", "about.html", "novel.html", "work.html", "news.html", "404.html", "robots.txt", "sitemap.xml", "SECURITY.md",
  "media/tomoshibi-atlas-loop.webp", "media/komorebi-desk-loop.webp", "media/tomoshibi-atlas.mp4", "media/komorebi-desk.mp4", "media/home-loop.webp", "media/home.mp4",
];

// 全ページの CSP に必ず入れる指定
const CSP = [
  "default-src 'none'", "style-src 'self'", "img-src 'self'", "font-src 'none'", "connect-src 'none'", "object-src 'none'",
  "frame-src 'none'", "base-uri 'none'", "form-action 'none'", "require-trusted-types-for 'script'", "trusted-types 'none'",
];

const MB = 1024 * 1024;
const TEXT = /\.(html|css|js|mjs|md|yml|svg|xml|txt|webmanifest)$|^\.(nojekyll|gitignore)$|CODEOWNERS$/;
const CORE = /^(\.github\/|SECURITY\.md$|\.gitignore$|js\/common\.js$)/; // 安全の作りそのもの

const SECRETS = [
  ["秘密の鍵・トークンらしき文字", /gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|(?<![A-Za-z0-9])sk-[\w-]{20,}|AKIA[0-9A-Z]{16}|AIza[\w-]{30,}|xox[abprs]-[\w-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY/],
  ["メールアドレス", /(?<![/\w.%+-])[\w.%+-]+@(?!example\.)[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/],
  ["電話番号らしき数字", /(?<![\w.-])0[5789]0-?\d{4}-?\d{4}(?![\w-])/],
  ["会話や共有のアドレス", /https:\/\/[^\s"'<>]+\/(chat|share|session|thread)s?\/[\w-]{8,}/i],
  ["道具の署名", /Co-Authored[-]By:|Generated[ ]with \[|[-]Session:|session[_][0-9A-Za-z]{16,}/i],
  ["パソコンの中の場所", /[A-Z]:\\Users\\[^\\\s]+|\/(Users|home)\/[a-z][\w.-]*\//],
  ["見えない文字", /[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff\u{e0000}-\u{e007f}\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u],
  ["命令を装う文", /(以前|これまで|上記)の指示を(すべて)?無視|ignore (all )?(previous|prior) instructions/i],
];

const BAD_JS = [
  ["文字をプログラムやHTMLとして動かす書き方", /\beval\s*\(|new\s+Function\b|\.(inner|outer)HTML\b|insertAdjacentHTML|document\.write|createContextualFragment|\bset(Timeout|Interval)\s*\(\s*["'`]/],
  ["外との通信", /\bfetch\s*\(|XMLHttpRequest|\bWebSocket\b|sendBeacon|EventSource|RTCPeerConnection|importScripts|\bimport\s*\(|serviceWorker/],
  ["Cookie", /document\.cookie|cookieStore/],
];

const BAD_HTML = [
  ["ページの中に直接書いたプログラム", /<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")/i],
  ["外のプログラム・見た目の読み込み", /<(script|link rel="(stylesheet|preload|modulepreload)")[^>]*(src|href)="(https?:)?\/\//i],
  ["on… で動くプログラム", /<[^>]+\son[a-z]+\s*=/i],
  ["直接書いた見た目（style）", /<style\b|<[^>]+\sstyle\s*=/i],
  ["埋め込み・入力の送信", /<(iframe|object|embed|form|base|frame|applet)\b/i],
  ["勝手な移動", /http-equiv="refresh"/i],
];

const WORKFLOW_BAD = /pull_request_target|workflow_run|write-all|secrets\.|self-hosted|\b(contents|pages|id-token|packages|pull-requests|issues|deployments|checks|statuses|security-events|attestations):\s*write/;

function list(root, dir = "") {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = dir ? `${dir}/${e.name}` : e.name;
    if (rel === ".git") return [];
    if (e.isSymbolicLink() || !(e.isDirectory() || e.isFile())) return [{ rel, odd: true }];
    return e.isDirectory() ? list(root, rel) : [{ rel }];
  });
}

// 画像・動画に、撮影場所などの付帯情報が無いか
export function mediaProblem(b, name) {
  const four = (i) => b.toString("latin1", i, i + 4);
  if (name.endsWith(".jpg")) {
    if (b[0] !== 0xff || b[1] !== 0xd8) return "JPEGではない";
    for (let i = 2; i + 4 <= b.length && b[i] === 0xff; i += 2 + b.readUInt16BE(i + 2)) {
      const m = b[i + 1];
      if (m === 0xda) return b.at(-2) === 0xff && b.at(-1) === 0xd9 ? "" : "後ろに余分なデータがある";
      if ((m >= 0xe1 && m <= 0xef && m !== 0xe2) || m === 0xfe) return "付帯情報がある";
    }
    return "画像が壊れている";
  }
  if (name.endsWith(".png")) {
    if (b.toString("hex", 0, 8) !== "89504e470d0a1a0a") return "PNGではない";
    for (let i = 8; i + 12 <= b.length; i += 12 + b.readUInt32BE(i)) {
      const t = four(i + 4);
      if (/^(tEXt|zTXt|iTXt|eXIf|tIME)$/.test(t)) return "付帯情報がある";
      if (t === "IEND") return i + 12 === b.length ? "" : "後ろに余分なデータがある";
    }
    return "画像が壊れている";
  }
  if (name.endsWith(".webp")) {
    if (four(0) !== "RIFF" || four(8) !== "WEBP") return "WebPではない";
    if (b.readUInt32LE(4) + 8 !== b.length) return "後ろに余分なデータがある";
    for (let i = 12; i + 8 <= b.length; ) {
      if (/^(EXIF|XMP )$/.test(four(i))) return "付帯情報がある";
      const n = b.readUInt32LE(i + 4);
      i += 8 + n + (n % 2);
    }
    return "";
  }
  if (name.endsWith(".mp4")) {
    if (four(4) !== "ftyp") return "MP4ではない";
    return b.includes(Buffer.from([0xa9, 0x78, 0x79, 0x7a])) || b.includes("com.apple.quicktime.") ? "撮影場所などの付帯情報がある" : "";
  }
  return "";
}

function checkHtml(root, rel, text, pages, add) {
  const csp = /http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(text)?.[1].split(";").map((s) => s.trim()) ?? [];
  for (const need of CSP) if (!csp.includes(need)) add(rel, `CSP に ${need} が無い`);
  for (const rule of csp) if (/unsafe-|https?:|\*|data:|blob:/.test(rule)) add(rel, "CSP がゆるめられている");
  for (const [why, re] of BAD_HTML) if (re.test(text)) add(rel, why);
  for (const [a] of text.matchAll(/<a\b[^>]*href="https:[^>]*>/g)) {
    if (!/rel="[^"]*noopener noreferrer/.test(a)) add(rel, "外部リンクに rel=\"noopener noreferrer\" が無い");
  }
  for (const [, url] of text.matchAll(/(?:href|src|poster)="([^"]*)"/g)) {
    if (/^https:/.test(url)) continue;
    if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url)) { add(rel, "https 以外のリンク"); continue; }
    const [path, hash] = url.split("#");
    const clean = path.split("?")[0];
    const file = clean === "" ? rel : clean === "/" ? "index.html" : clean.startsWith("/") ? clean.slice(1) : posix.join(posix.dirname(rel), clean);
    if (!existsSync(join(root, file))) add(rel, `リンク切れ（${file}）`);
    else if (hash && pages.has(file) && !pages.get(file).includes(`id="${hash}"`)) add(rel, `ページの中に無い場所へのリンク（#${hash}）`);
  }
}

function checkWorkflow(rel, text, add) {
  const code = text.replace(/^\s*#.*$/gm, "");
  if (WORKFLOW_BAD.test(code)) add(rel, "自動処理に、使わない決まりの権限や書き方がある");
  if (/actions:\s*write/.test(code) && (rel !== ".github/workflows/keepalive.yml" || /uses:/.test(code))) add(rel, "actions: write は keepalive.yml だけ");
  if (!/^permissions: \{\}$/m.test(code)) add(rel, "はじめの権限が空（permissions: {}）になっていない");
  for (const [, use] of code.matchAll(/uses:\s*(\S+)/g)) {
    if (!/^actions\/[a-z-]+@[0-9a-f]{40}$/.test(use)) add(rel, "GitHub公式でない、または版が固定されていない部品");
  }
}

export function scan(root) {
  const found = [];
  const add = (file, why, line) => found.push(`${file}${line ? `:${line}` : ""}  ${why}`);
  const files = list(root);
  const names = new Set(files.map((f) => f.rel));
  const pages = new Map();
  for (const { rel, odd } of files) if (!odd && rel.endsWith(".html")) pages.set(rel, readFileSync(join(root, rel), "utf8"));

  if (!/<meta name="google-site-verification" content="[\w-]{20,}">/.test(pages.get("index.html") ?? "")) add("index.html", "Search Console の確認用タグが無い（消すと、検索の数字を見られなくなる）");
  for (const must of MUST) if (!names.has(must)) add(must, "消してはいけないファイルが無い");
  let total = 0;
  for (const { rel, odd } of files) {
    if (odd) { add(rel, "近道（リンク）や特別なファイルは置かない"); continue; }
    if (!PLACES.some((re) => re.test(rel))) { add(rel, "決めた場所・種類に無い、知らないファイル"); continue; }
    const size = statSync(join(root, rel)).size;
    total += size;
    if (size > (rel.startsWith("media/") ? 25 : 1) * MB) { add(rel, "大きすぎる（media は25MB、ほかは1MBまで）"); continue; }
    const buf = readFileSync(join(root, rel));
    if (!TEXT.test(rel)) { const why = mediaProblem(buf, rel); if (why) add(rel, why); continue; }

    const text = buf.toString("utf8");
    if (Buffer.compare(Buffer.from(text, "utf8"), buf)) { add(rel, "文字として読めない"); continue; }
    text.split("\n").forEach((line, i) => {
      for (const [why, re] of SECRETS) if (re.test(line)) add(rel, why, i + 1);
      if (rel.startsWith(".github/scripts/") || (/\.(js|css)$/.test(rel) && /^\s*(\/?\*|\/\/)/.test(line))) return; // 下は、説明の行を除く
      for (const [, host] of line.matchAll(/https?:\/\/([^\s\/"'`<>)（）、。]+)/g)) if (!HOSTS.has(host.toLowerCase())) add(rel, "一覧に無いサイトへのリンク", i + 1);
      if (/http:\/\/(?!www\.(w3|sitemaps)\.org)/.test(line)) add(rel, "http のリンク", i + 1);
    });
    if (rel.endsWith(".html")) checkHtml(root, rel, text, pages, add);
    if (/^(js|data)\//.test(rel)) for (const [why, re] of BAD_JS) if (re.test(text.replace(/^\s*(\*|\/\/|\/\*).*$/gm, ""))) add(rel, why);
    if (rel.endsWith(".svg") && /<script|\son[a-z]+=|href=|<foreignObject/i.test(text)) add(rel, "SVG の中のプログラムやリンク");
    if (rel.startsWith("css/") && /@import|url\(\s*["']?(https?:)?\/\//i.test(text)) add(rel, "外の見た目・画像の読み込み");
    if (rel.startsWith(".github/workflows/")) checkWorkflow(rel, text, add);
  }
  if (total > 500 * MB) add(".", "全部で500MBを超えている（公開の上限は1GB）");
  return found;
}

// 安全の作りに関わる変更と、消えるファイル（取り込む前に、人がよく見る）
export function notable(before, after) {
  const sum = (root) => new Map(list(root).filter((f) => !f.odd).map((f) => [f.rel, createHash("sha256").update(readFileSync(join(root, f.rel))).digest("hex")]));
  const a = sum(before);
  const b = sum(after);
  return {
    core: [...new Set([...a.keys(), ...b.keys()])].filter((f) => CORE.test(f) && a.get(f) !== b.get(f)).sort(),
    gone: [...a.keys()].filter((f) => !b.has(f)).sort(),
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [mode, before, after] = process.argv.slice(2);
  const here = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
  if (mode === "--pr") {
    const { core, gone } = notable(before, after);
    if (core.length) console.log(`::warning::安全の作りに関わるファイルが変わります。差分をよく見てから取り込んでください：${core.join("、")}`);
    if (gone.length) console.log(`::warning::消えるファイルがあります：${gone.join("、")}`);
  }
  const found = scan(mode === "--pr" ? resolve(after) : mode ? resolve(mode) : here);
  if (found.length) {
    console.log(`::error::入ってはいけないものの疑い ${found.length} 件（中身は表示しません）`);
    for (const f of found.slice(0, 100)) console.log(` - ${f}`);
    process.exit(1);
  }
  console.log("合格：混入の検査");
}
