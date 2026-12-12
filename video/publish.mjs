import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const keys = Object.keys(JSON.parse(await readFile("video/lines.json", "utf8")));
const manifest = {};
const origin = "https://agengit-media.mattriley.tools";
for (const key of keys) {
  if (!/^[a-z]+$/.test(key)) throw Error(key);
  const file = "video/out/" + key + ".mp4";
  const data = await readFile(file);
  if (!data.includes(Buffer.from("soun"))) throw Error("Missing audio " + key);
  const sha = createHash("sha256").update(data).digest("hex");
  const path = "films/" + key + "-" + sha.slice(0, 16) + ".mp4";
  manifest[key] = { url: origin + "/" + path, sha256: sha, bytes: data.length };
}
const upload = process.argv.includes("--upload");
if (!upload) console.log("Checking already published films. Pass --upload to publish new objects.");
const queue = Object.entries(manifest);
async function publish() {
  while (queue.length) {
    const [name, { url, sha256, bytes }] = queue.shift();
    const headers = await fetch(url, { method: "HEAD" });
    if (headers.status === 404 && upload) {
      execFileSync(
        "node_modules/.bin/wrangler",
        [
          "r2",
          "object",
          "put",
          "agengit-media/" + new URL(url).pathname.slice(1),
          "--file",
          "video/out/" + name + ".mp4",
          "--remote",
          "--content-type",
          "video/mp4",
          "--cache-control",
          "public, max-age=31536000, immutable",
        ],
        { stdio: "inherit" },
      );
    } else if (!headers.ok) throw Error(url + " " + headers.status);
    const get = await fetch(url);
    if (
      !get.ok ||
      get.headers.get("content-type") !== "video/mp4" ||
      createHash("sha256")
        .update(Buffer.from(await get.arrayBuffer()))
        .digest("hex") !== sha256
    )
      throw Error("Content mismatch " + name);
    const range = await fetch(url, { headers: { Range: "bytes=0-9" } });
    if (
      range.status !== 206 ||
      range.headers.get("content-range") !== "bytes 0-9/" + bytes ||
      (await range.arrayBuffer()).byteLength !== 10
    )
      throw Error("Range mismatch " + name);
    console.log("Verified", name);
  }
}
await publish();
if (upload) await writeFile("src/films.json", JSON.stringify(manifest, null, 2) + "\n");
