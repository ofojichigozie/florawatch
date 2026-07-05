# FloraWatch Frontend

Mobile-responsive admin dashboard for FloraWatch, built with React, Vite, TypeScript and Tailwind CSS. Admins log in to view live plant sensor
readings and manage recorded data.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- React Router
- Axios (HTTP)
- socket.io-client (live updates)
- sonner (toast notifications)

## Setup

```bash
npm install
cp .env.example .env   # point VITE_API_URL (and optionally VITE_SOCKET_URL) at your backend
npm run dev
```
