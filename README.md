# TruckerCompare Starter

A minimal Next.js (App Router + TypeScript) scaffold for a transport quotes comparison marketplace.

## Quick start

```bash
pnpm i  # or npm i / yarn
pnpm db:push  # sets up the database schema (requires DATABASE_URL in .env)
pnpm dev
```

Visit http://localhost:3000 then post a job at `/request/new`.
Submit a quote via `POST /api/quotes` (use a REST client) or wire a simple carrier UI later.

## API examples

Create request (handled by UI form):
```http
POST /api/requests
{"pickup":"Harare","dropoff":"Bulawayo","date":"2025-11-01","weightKg":1000,"commodity":"Palletised goods"}
```

Submit quote:
```http
POST /api/quotes
{"requestId":"<REQUEST_ID>","companyName":"Fast Haulage","totalCents":450000,"baseCents":400000,"fuelCents":50000,"etaHours":18,"vehicleType":"TRUCK_10T"}
```

Accept quote:
```http
POST /api/quotes/<QUOTE_ID>/accept
```

## Notes
- This seed uses Prisma with Postgres; swap for your cloud DB as needed.
- Authentication, payments, verification, and real-time updates are left as integrations.
- Tailwind utilities and a few minimal UI helpers are included.
