This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

On Windows PowerShell, start the development server with the npm command wrapper:

```powershell
npm.cmd run dev
```

On macOS or Linux, start it with:

```bash
npm run dev
```

Open the Local URL printed by Next.js. The default is [http://localhost:3000](http://localhost:3000). If that port is busy, Next.js reports the port it selected.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Wedding countdown

Set `WEDDING_DATE` in `.env.local` to an ISO 8601 date and time with its timezone offset, then restart the development server or rebuild for production. Section 3 uses that timestamp for its timer and displays the wedding date in India Standard Time. The default wedding time is 6 January 2027 at 10:00 AM IST. The timer shows dashes until the card is revealed. It counts down to a future wedding time and shows the time elapsed for a past wedding time.
