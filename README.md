# Zero-Gravity Kanban Board

Zero-Gravity Kanban Board is a playful Next.js app that visualizes your tasks in a physics-based world. Tasks float, bounce, and interact with gravity—"done" tasks even float upward! Powered by Matter.js and Prisma, it offers a unique, interactive Kanban experience.

## Website Preview
![Zero-Gravity Kanban Preview](preview.png)

## Prerequisites
Before running the app, fill in the required environment variables (e.g., `DATABASE_URL` for Prisma/SQLite) into `.env.local` file. Alternatively, set the environment variables in your production environment before starting the app.

## Features
- Add, complete, and delete tasks with a fun physics UI
- "Done" tasks float up and can be incinerated
- Urgent tasks bounce less and appear darker
- Double-click a task to mark as done/active
- Beautiful, animated UI with playful design
- Powered by Next.js, Matter.js, Prisma, and Tailwind CSS

## Tutorial Video
[![Zero-Gravity Kanban Tutorial](THUMBNAIL_URL)](VIDEO_LINK)

## How to Use
1. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```
2. Open [http://localhost:3000](http://localhost:3000) in your browser.
3. Add tasks, mark them done, and watch them float!

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
