# The Missing History

Penny narrates every film. The recorded take is in penny.mp3. The script in lines.json follows the same order as the audio. The cut points in build.py sit in the pauses between commands. Keep these three files in sync. The walkthrough is a staged upload.js session with output excerpts from agit 1.26.2. The command reference uses the original terminal recordings in vhs/.

Install the site dependencies first. From this directory with Python 3, FFmpeg and Node installed, run the following to rebuild locally.

```sh
npm install
npx remotion render index.jsx Retry retry-silent.mp4 --concurrency=4 --crf=17
python3 build.py
```

Generated MP4s stay in out/. The build also refreshes the posters and captions in public/. Check sync against the three chapter times on the homepage. Use the existing recording for subsequent edits unless the script changes.

Run `node publish.mjs` to verify the local encodes against their public content addresses. To publish approved new encodes, use `node publish.mjs --upload` with Wrangler authenticated. The script only uploads missing content-addressed keys and writes the manifest after verifying checksums and byte ranges. It never prunes existing files.

The agengit-media bucket is served through agengit-media.mattriley.tools. Keep the r2.dev endpoint disabled. The matching Terraform root is stacks/prod/cloudflare/agengit-media in the infra repository. The old /vhs/ URLs redirect to immutable objects. The site serves posters, English WebVTT captions and transcripts on its own origin.
