# প্রস্তুতি — public site and student dashboard

Bangla Next.js 16 app. The backend is `../prostuti-hub-be`.

```
pnpm install
cp .env.example .env.local
pnpm dev        # http://localhost:3000
```

- `API_URL` is server only. The browser calls `/api/proxy/*`; tokens stay in httpOnly cookies.
- Set `NEXT_PUBLIC_SITE_URL` to the real domain before building (canonical URLs, sitemap).
- Set `TRUST_PROXY=1` on the backend, otherwise all visitors share one rate limit.
- Start the backend before `pnpm build`, so cached pages are built with content.
