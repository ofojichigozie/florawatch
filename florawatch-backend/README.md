# FloraWatch Backend

Express + TypeScript + MongoDB API for the FloraWatch IoT plant health monitoring system. Handles sensor reading ingestion from the
florawatch-firmware device, admin authentication, and serves data to
the florawatch-frontend dashboard.

## Stack

- Express 4 + TypeScript
- MongoDB / Mongoose
- Socket.io (live reading broadcasts)
- JWT (admin auth) + `x-api-key` (device auth)
- Zod (request validation)

## Setup

```bash
npm install
cp .env.example .env   # fill in your own secrets
npm run seed:admin     # creates the default admin account
npm run seed:readings  # generates 100 sample readings (optional)
npm run dev
```
