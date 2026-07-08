# Blog CMS & SEO Backlink Platform - Frontend Demo

This is a Vite + React + Tailwind CSS UI/UX demonstration of the proposed Blog CMS and Backlink Management platform.

## Mock Data Architecture

To simulate a fully populated production environment without a database, the system is fed by `src/mockData.js`. 

### 1. Mock Posts (20 Total)
The system programmatically generates 20 full blog posts containing:
- **Title**: E.g., *The Ultimate Guide to React 2024*
- **Excerpt**: A short summary of the post content.
- **Status**: Iterates through `Published`, `Draft`, and `In Review`.
- **Author**: Automatically assigned to one of the mock users (Jane Doe, John Smith, etc.).
- **Date**: Chronologically simulated dates from 2023.
- **Views**: Published posts have simulated views ranging from 100 to 5100.
- **Category**: Iterates through `Development`, `SEO`, `Design`, `Marketing`.
- **Image**: Fetched dynamically from `picsum.photos` to ensure unique placeholder imagery.
- **SEO Keywords**: Simulated arrays like `['guide', 'tutorial']`.

### 2. Mock Backlinks (25 Total)
To showcase the SEO module, 25 backlinks are generated and linked to the blog posts:
- **Target URL**: The URL on our blog being linked to (e.g., `/blog/1`).
- **Target Title**: The title of the associated blog post.
- **Source Domain**: Simulated domains linking to us (e.g., `techblog5.com`).
- **Status**: Cycles through `Live`, `Planned`, `Lost`, `Contacted`.
- **Type**: `Dofollow`, `Nofollow`, or `Sponsored`.
- **Assigned To**: The user tasked with outreach.

### 3. Dynamic Dashboard Integration
The admin dashboard does NOT use hardcoded numbers. Instead, a `getStats()` function calculates the totals based on the `mockPosts` and `mockBacklinks` arrays. This means the UI flow accurately represents the underlying data state.

## Admin Workflows Simulated
- **Viewing Data**: You can see all 20 posts and 25 backlinks in their respective tables.
- **Creating a Post**: Navigate to `/admin/posts` and click "Create Post" to see the complex tabbed UI for creating a blog (Content Editor, SEO Fields, Media Uploads).
