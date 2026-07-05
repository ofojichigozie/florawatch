# FloraWatch

FloraWatch is a full-stack IoT plant monitoring system that combines a backend API, a responsive admin dashboard, and ESP8266 firmware for collecting sensor readings.

## Project structure

- [florawatch-backend](florawatch-backend/) — Express and TypeScript API with authentication, validation, MongoDB integration, and live socket updates
- [florawatch-frontend](florawatch-frontend/) — React, Vite, and Tailwind dashboard for viewing plant data
- [florawatch-firmware](florawatch-firmware/) — Arduino sketch for the ESP8266 sensor device

## Quick start

### Backend

```bash
cd florawatch-backend
npm install
cp .env.example .env
npm run dev
```

### Frontend

```bash
cd florawatch-frontend
npm install
cp .env.example .env
npm run dev
```

### Firmware

Follow the setup instructions in [florawatch-firmware/README.md](florawatch-firmware/README.md).

## Environment files

Example environment files are intentionally tracked in the subprojects. Copy them to local `.env` files before running each app.
