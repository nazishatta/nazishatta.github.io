# Nazish Atta | Data Science, AI & Research

[nazishatta.com](https://nazishatta.com/) is an Astro static academic and technical portfolio for Nazish Atta, focused on data science, AI/ML research, healthcare AI, trustworthy and explainable AI, and data engineering.

## Local Development

Requires Node.js 22.23.4 or newer and npm.

```sh
npm ci
astro dev --background
```

The site runs at `http://localhost:4321/`. Use `astro dev status`, `astro dev logs`, and `astro dev stop` to manage the background server.

## Production Build

```sh
npm run build
npm run preview
```

The static output is generated in `dist/`. Astro is configured with `base: '/'` and `site: 'https://nazishatta.com'`. The canonical URLs, social metadata, structured data, [sitemap](https://nazishatta.com/sitemap.xml), [crawler instructions](https://nazishatta.com/robots.txt), and [RSS feed](https://nazishatta.com/rss.xml) use this origin.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds on pushes to `main` and manual dispatch, then publishes `dist/` through the Pages artifact/deploy actions. In repository settings, choose **Pages > Build and deployment > Source > GitHub Actions**.

## Verified Work

- **Where Do Accurate CNNs Fail?** is a group capstone about CNN error patterns, novelty detection, and guided retraining with self-organizing maps on MNIST and Fashion-MNIST. The final paper and poster are available in [fall-2026-group5](https://github.com/nazishatta/fall-2026-group5); software v1.0.0 is archived on [Zenodo](https://doi.org/10.5281/zenodo.24875729), with the all-versions DOI at [10.5281/zenodo.24875728](https://doi.org/10.5281/zenodo.24875728). The archive identifies this as computer software, not a peer-reviewed article.
- **Beyond Accuracy: Toward Trustworthy and Interpretable AI for Heart Rhythm Detection from ECG Signals** is a research project whose repository reports a poster presentation at the 2026 CCAS Research Showcase at GWU and a manuscript in preparation. The website does not present it as a published paper.
- [Google Scholar](https://scholar.google.com/citations?user=0A291J0AAAAJ) lists the ECG showcase presentation.
- ORCID provides the supplied biography, education, and student affiliation. ORCID labels these entries self-asserted; dates are not reproduced here.

The portfolio features these ten public technical projects:

1. [Where Do Accurate CNNs Fail?](https://github.com/nazishatta/fall-2026-group5)
2. [Beyond Accuracy: ECG Trustworthiness](https://github.com/nazishatta/Beyond-Accuracy-ECG-Trustworthiness)
3. [Clinical AI Research Atlas](https://github.com/nazishatta/clinical-ai-research-atlas)
4. [HazardScope USA](https://github.com/nazishatta/hazardscope-usa)
5. [U.S. Accident Severity MLOps](https://github.com/nazishatta/Accident-Severity-MLOps)
6. [PolicyMind AI](https://github.com/nazishatta/PolicyMind-AI-RAG-Powered-Document-Intelligence-Platform)
7. [Airbnb Analytics Pipeline](https://github.com/nazishatta/AIRBNB-DBT-SNOWFLAKE-AWS)
8. [Azure Real-Time Ride Streaming](https://github.com/nazishatta/Azure-Real-Time-Ride-Streaming-Platform)
9. [Explainable Credit Card Fraud Detection](https://github.com/nazishatta/Explainable-Credit-Card-Fraud-Detection-with-Machine-Learning-and-SHAP)
10. [Reddit AI Job Anxiety ML Pipeline](https://github.com/nazishatta/Reddit-AI-Job-Anxiety-ML)

## Articles and Tutorials

`src/content.config.ts` defines typed `insights` and `tutorials` collections. Add a `.md` or `.mdx` file under `src/content/insights/` or `src/content/tutorials/` with the required schema fields: `title`, `description`, `pubDate`, `published`, `category`, `tags`, `thumbnail`, `thumbnailAlt`, `visualProvenance`, `readingTime`, and `citations`. Optional fields are `updatedDate` and `featured`.

Set `published: false` to keep a draft out of indexes, detail routes, and RSS. Set it to `true` only when the item is ready to publish. Markdown supports KaTeX equations (`$...$` and `$$...$$`), and fenced code blocks use Shiki syntax highlighting. Each detail page renders the structured source references from frontmatter. The combined feed is available at `/rss.xml`.

## Assets

When supplied, the real portrait will be read from `public/images/nazish-atta.jpg`; CV and resume downloads are conditionally enabled from `public/documents/nazish-atta-cv.pdf` and `public/documents/nazish-atta-resume.pdf`. Until those files exist, the page displays neither a substitute portrait nor broken download links.

The local ECG comparison chart uses false-negative counts from the ECG repository. Project thumbnails are schematic illustrations. The research links lead to original materials.
