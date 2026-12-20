# Publishing in Visual Lab

Edit the ordered `publications` array in `src/data/visualLab.ts`. The first record is featured. Keep a film first for inline screening. Every record generates a detail page at `/visual-lab/<slug>/` and a sitemap entry. Add only approved work because every record is included in a release build.

1. Give the work a unique, stable lowercase slug, title, summary, notes and topics. Pick categories from the eight supported names. The first is the display label. Filters appear only for categories with published work.
2. Supply credit and links to the original creators, licenses, scientific evidence and further reading as appropriate. The first featured film link is its companion article. Use `related` for existing publication slugs, or an empty array.
3. For local films, add a single approved MP4, accessible poster and synchronized WebVTT under a per-film directory in `public/`. Use root-relative URLs. Include the transcript, duration in seconds, verified specs, ISO upload date and optionally chapter pairs in ascending seconds starting at zero. Use a 1920 × 1080 poster for the current social template. Verify repository and deployment size constraints before committing media.
4. For experiments, use `experiment` with a descriptive label and destination. Supply an image for the preview. For externally hosted explainers, link to their authorized page through a labeled link. No third-party player is loaded.
5. Start with `astro dev --background`. Inspect the collection, detail route, links, both themes and keyboard operation. Check captions and chapter offsets. Run `npm run build`, verify the sitemap and structured data, and inspect the staged file list before a separately authorized release. Do not stage QA outputs.
