# Jerrin.Ai: project understanding

This document describes the repository at [`919dff16c294`](https://github.com/ANTOJERRIN/Jerrin.Ai/tree/919dff16c29412384d6e23a4299fcc6198a17d59). It is a source review inspired by the evidence-first approach in [REA](https://github.com/ANTOJERRIN/Reverse-engineer); the REA tool was not run. It describes the code inspected, not a live deployment or a complete audit.

## Problem and purpose

Present Jerrin Anto's portfolio, projects and social content.

## Stack and responsibilities

- **Frontend:** Static HTML, CSS and JavaScript with media assets.
- **Backend:** A serverless JavaScript endpoint fetches LeetCode GraphQL statistics; a Python GitHub Actions job updates a reels feed.
- **Data and database:** No application database identified; `reels.json` is a generated feed file.

## Main workflow

Visitor navigates portfolio panels → browser displays content and requests LeetCode statistics → serverless endpoint validates and caches counts; scheduled or manual GitHub Actions runs update the reels JSON.

## Limits and open questions

LeetCode and Instagram integrations depend on external services and configuration. No live service or scheduled run was tested.

Further investigation should trace additional paths and run relevant checks before treating this overview as exhaustive or relying on deployment behavior.

## Evidence inspected

- [`index.html`](https://github.com/ANTOJERRIN/Jerrin.Ai/blob/919dff16c29412384d6e23a4299fcc6198a17d59/index.html)
- [`script.js`](https://github.com/ANTOJERRIN/Jerrin.Ai/blob/919dff16c29412384d6e23a4299fcc6198a17d59/script.js)
- [`api/leetcode.js`](https://github.com/ANTOJERRIN/Jerrin.Ai/blob/919dff16c29412384d6e23a4299fcc6198a17d59/api/leetcode.js)
- [`.github/workflows/instagram-reels.yml`](https://github.com/ANTOJERRIN/Jerrin.Ai/blob/919dff16c29412384d6e23a4299fcc6198a17d59/.github/workflows/instagram-reels.yml)
