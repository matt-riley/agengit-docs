import films from "../src/films.json";
import lines from "../video/lines.json";
import { GET } from "../src/pages/vhs/[file]";
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, existsSync } from "node:fs";
const read = (p: string) => readFileSync(p, "utf8");
describe("reader journeys", () => {
  it("offers one Homebrew command before manual installation", () => {
    const doc = read("src/pages/docs/getting-started.md");
    expect(doc).toContain("brew install matt-riley/tools/agit");
    expect(doc).not.toContain("brew tap");
    expect(doc.indexOf("brew install")).toBeLessThan(doc.indexOf("without Homebrew"));
  });
  it("connects the staged investigation to a reproducible guide", () => {
    const doc = read("src/pages/docs/trace-a-change.md");
    for (const command of ["recall --path upload.js", "show --files", "diff"])
      expect(doc).toContain("agit " + command);
    expect(read("src/pages/index.astro")).toContain("/docs/trace-a-change");
  });
  it("keeps every command demonstration available with captions and a transcript", () => {
    const dir = "src/pages/docs/commands/";
    const docs = readdirSync(dir)
      .filter((x) => x.endsWith(".md"))
      .map((x) => read(dir + x))
      .join("\n");

    const clips = readdirSync("video/vhs").filter((x) => x.endsWith(".mp4"));
    expect(clips.length).toBe(29);
    expect(docs).not.toMatch(/autoplay/);
    expect(Object.keys(films)).toHaveLength(30);
    for (const file of [...clips, "retry.mp4"]) {
      const key = file.slice(0, -4) as keyof typeof films;
      const { url, sha256, bytes } = films[key];
      expect(url).toBe(
        "https://agengit-media.mattriley.tools/films/" + key + "-" + sha256.slice(0, 16) + ".mp4",
      );
      expect(bytes).toBeGreaterThan(0);
      expect(existsSync("public/films/" + key + ".jpg")).toBe(true);
      const base = key === "retry" ? "/films/" : "/vhs/";
      const text = read("public" + base + key + ".vtt");
      expect(text).toMatch(/^WEBVTT/);
      expect(text).toContain("-->");
      const transcript = [lines[key]].flat().join(" ");
      expect(
        text
          .split("\n")
          .filter((s) => s && !s.includes("-->") && s !== "WEBVTT")
          .join(" "),
      ).toBe(transcript);
      if (key !== "retry") {
        expect(docs).toContain(base + file);
        expect(docs).toContain(base + key + ".vtt");
        expect(docs).toContain(transcript);
      }
    }
  });
});
it("serves the narrated recordings at the original public addresses", async () => {
  const get = (file: string) =>
    GET({
      params: { file },
      redirect: (url: string, status: number) => Response.redirect(url, status),
    } as unknown as Parameters<typeof GET>[0]);
  for (const [name, film] of Object.entries(films)) {
    const response = await get(name + ".mp4");
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe(film.url);
  }
  for (const file of ["foo.mp4", "constructor.mp4", "show.html"])
    expect((await get(file)).status).toBe(404);
});
it("keeps the narrator's name out of published pages and captions", () => {
  for (const dir of ["src/pages", "public"]) {
    for (const file of readdirSync(dir, { recursive: true, encoding: "utf8" })) {
      if (/\.(astro|md|vtt)$/.test(file))
        expect(read(dir + "/" + file), file).not.toMatch(/\bpenny\b/i);
    }
  }
});
