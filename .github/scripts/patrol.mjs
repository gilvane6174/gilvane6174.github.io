/*
 * 公開中のサイトの見回り（1日1回。patrol.yml）。読むだけで、どこにも書き込まない。開くのは自分のサイトだけ
 *   main の中身と、公開中のファイルが1つずつ同じかを見比べる（書き換え・公開の失敗に気づくため）
 *   大きな動画は、毎日ダウンロードしないように、大きさだけを見比べる
 */
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";

const SITE = "https://gilvane6174.github.io/";
const BIG = 2 * 1024 * 1024;
const WAIT = 10 * 60 * 1000; // 公開の途中や一時的な不調で知らせないように、10分おいてもう一度見る

const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter((f) => f && !f.startsWith("."));

async function differs(file) {
  const size = statSync(file).size;
  const big = size > BIG;
  const res = await fetch(SITE + file, { method: big ? "HEAD" : "GET", redirect: "error", cache: "no-store", headers: big ? { "accept-encoding": "identity" } : {}, signal: AbortSignal.timeout(30000) });
  if (!res.ok) return `読めない（${res.status}）`;
  if (big) return Number(res.headers.get("content-length")) === size ? "" : "大きさが違う";
  return Buffer.compare(Buffer.from(await res.arrayBuffer()), readFileSync(file)) ? "中身が違う" : "";
}

async function round() {
  const bad = [];
  for (const file of files) {
    const why = await differs(file).catch(() => "つながらない");
    if (why) bad.push(`${file}：${why}`);
  }
  return bad;
}

let bad = await round();
if (bad.length) {
  console.log(`1回目：${bad.length} 件（10分おいて、もう一度見ます）`);
  await new Promise((done) => setTimeout(done, WAIT));
  bad = await round();
}
for (const b of bad.slice(0, 20)) console.log(`::error title=公開サイトの見回り::${b}`);
if (bad.length) process.exit(1);
console.log(`合格：公開中の ${files.length} ファイルが main と同じ`);
