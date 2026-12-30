# Red Bit Growth Lab

**[Open the live TLE case study](https://redbit-tle.pages.dev/)** · [Try the challenge](https://redbit-tle.pages.dev/#challenge) · [Explore the content studio](https://redbit-tle.pages.dev/#studio)

**From Wrong Answer to Right Community.** An independent social media portfolio by [@RedBit_sunny](https://x.com/RedBit_sunny), built around a campaign proposal for TLE Eliminators.

![Red Bit campaign homepage with the playable challenge entry point](review/desktop.png)

[Mobile view](review/mobile.png) · [Content studio](review/desktop-studio.png) · [Full page](review/desktop-full.png) · [18-second teaser](public/teaser.mp4)

## The TLE case study

What happens after a learner sees a wrong answer? This campaign gives them a small test case to break, a chance to explain it and a reason to come back two days later.

1. **Choose a moment.** In a [sample of 30 public livestreams](public/streams.csv) observed on 22 December 2026, nine Codeforces discussions accounted for 27,195 of 53,097 cumulative views. That made post-contest discussion a useful starting point. [Sampling limits](research/sources.md) explain what the snapshot can tell us.
2. **Make the idea playable.** Three challenges let readers try an answer and see the reasoning. [Round 1138 B](creative/round-1138.md) becomes seven pieces of copy across X, Instagram, YouTube, LinkedIn and Discord.
3. **Host the conversation.** The studio includes original memes, a six-slide carousel, a short video and examples of how to reply when a learner gets stuck. A [30-day schedule](creative/calendar.csv) connects those pieces to a daily routine.
4. **Measure a return.** The proposed [experiments](creative/experiments.md) count reasoned attempts and returning participants. The campaign has no claimed engagement lift or sales results.

The site runs on TypeScript and Vite. It has no backend, tracking scripts or login. All challenge answers stay in the browser.

## Reuse for another brand

Start from a copy of this case, keeping the original intact. [The agent handoff](AGENTS.md) maps the research, scripts, assets, technical checks and release steps. Replace the audience assumptions and evidence first. Update the content, links and checks together before publishing under a new identity.

## How the site gets its data

```mermaid
flowchart LR
  A[Sampled stream counters] --> B[Python checks and export]
  C[Calendar and seven scripts] --> B
  B --> D[Two CSV downloads]
  B --> E[Checked-in data.json]
  E --> F[Vite bundle]
  V[visuals.json] --> F
  F --> G[Browser quiz and calendar filters]
```

Run `python tools/data.py --check` before building. The check compares all three exports to their sources without rewriting them. This prevents tests from repairing stale files after Vite has already bundled them. The browser suite writes local screenshots to review/rebuilt/ so the original review images stay intact. Counts are a dated sample. The site has no live analytics feed.

## Local review

Use Node 22.12+ and npm. Python 3.10+ runs the offline content checks. The production build consumes checked-in content and needs only Node and npm.

```sh
npm ci
npm run dev
npm run check
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

For browser tests, install the matching Chromium build with `npx playwright install chromium`. Run `npm test` after building. The suite runs the retained [technical checks](creative/verify.py), rechecks the source data, then serves dist on loopback port 4197. It exercises navigation, challenge feedback, all content selectors, media playback, schedule filtering and the playbook in desktop and mobile Chromium. It generates [screenshots](review/) and scans public artifacts for common secret patterns and local paths. External status checks are separate. A successful X response can still show a login page.

## Editing and verification

- [Research](research/) holds the dated observations and limitations. Only the 30 public stream rows are exported to [the source table](public/streams.csv). Cumulative counts vary with time. Proposed KPI thresholds have no measured outcomes.
- [Creative](creative/) includes the original playbook, refined calendar, [reply and product copy](creative/desk.json), [source chapter and adaptations](creative/round-1138.md) and [three application options](creative/application.md). The personal X handle is user-confirmed. The BloopWorld authorship statement is supplied by the applicant.
- Edit calendar.csv and round-1138.md in creative, then run `python tools/data.py` and rebuild. This refreshes src/data.json and the two public CSVs. Keep copy reviewed and trusted. Content files are build inputs.
- [Artwork](public/) includes five 1080-square memes and six 1080 × 1350 carousel slides. Use slide1 through slide6 in order. Caption and solution are in [studio.md](creative/studio.md). The [silent teaser](public/teaser.mp4) is a standalone 18-second 720 × 1280 H.264 cut. The original 30-second filming plan is a separate option.
- The skeleton illustration was generated for this pitch. Other graphics use original layout, typography and copy. The locally installed free font families are Anton, Space Grotesk and IBM Plex Mono. The source PNG lives in review/wa.png. Run `node tools/render.mjs` with Chromium and the bundled FFmpeg binary to regenerate the assets locally. No external media service is needed for a rebuild.

## Cloudflare Pages handoff

The campaign is live at [redbit-tle.pages.dev](https://redbit-tle.pages.dev/). GitHub stores the reusable source. Pages serves a separately uploaded static release. Pushing documentation changes does not redeploy the site.

On 22 December 2026 the live desktop and mobile Chromium checks passed, including video playback. All 27 public files matched the local build byte for byte. The six external links returned HTTP 200 at verification time. See [the final application drafts](creative/release-posts.md).

The [Pages configuration](wrangler.jsonc) uses the project name `redbit-tle`. Run `npm run build` and use only the contents of `dist` for [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/). Keep the source repository and publication approvals separate. No functions or runtime secrets are needed.

For a deployed case, set the `REVIEW_URL` environment variable to the confirmed HTTPS pages.dev origin and run `node tools/test.mjs` after the local build. The same browser checks run against that origin. Live screenshots go to `review/live`. Verify the six external destinations separately.
