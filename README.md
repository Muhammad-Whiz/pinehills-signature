<div align="center">
  <img src="banner.svg" alt="Pine Hills INAHS — Signature" width="100%"/>

# Pine Hills INAHS — Signature

**Signature web experience for Pine Hills Institute of Nursing & Allied Health Sciences, Abbottabad.**

![Next.js](https://img.shields.io/badge/Next.js_16-black?style=for-the-badge&logo=next.js&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white) ![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge) [![Live Demo](https://img.shields.io/badge/LIVE_DEMO-22c55e?style=for-the-badge&logo=vercel&logoColor=white)](https://pinehills-signature-six.vercel.app)
</div>

---

## About

The flagship landing experience for the institute: hero-driven storytelling, program highlights, admissions funnel and campus showcase, backed by a Prisma database and a protected CMS for day-to-day content updates.

## Features

- Signature landing with animated hero and section reveals
- Program highlights with dedicated detail routes
- Admissions information and application entry points
- Campus showcase with gallery sections
- News and announcements with CMS management
- Contact forms feeding the CMS inbox
- Protected admin area for content teams

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) + React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Database** | Prisma ORM (PostgreSQL-ready) |
| **Animations** | Framer Motion transitions |
| **Hosting** | Vercel |

## Live Demo

The production deployment is available here: **[Live Demo](https://pinehills-signature-six.vercel.app)**

## Getting Started

```bash
# install dependencies
bun install   # or: npm install

# run the dev server
bun run dev   # or: npm run dev

# build for production
npm run build
```

### Environment Variables

Create a `.env` file in the project root:

```bash
DATABASE_URL="your-database-connection-string"
```

Then push the schema:

```bash
npm run db:push
```

## Project Structure

```
src/
  app/          # App Router pages and API routes
  components/   # UI components (shadcn/ui based)
  lib/          # helpers, db client, utilities
prisma/         # database schema
public/         # static assets
```

## License

Released under the [MIT License](./LICENSE).
