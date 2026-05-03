# Multi-Zone Next.js Microfrontends

A production-ready microfrontends architecture using Next.js zones.

## Architecture

This project demonstrates a multi-zone Next.js architecture with:

- **Host App (port 3000)**: Main gateway that routes requests to different zones
- **Dashboard Zone (port 3001)**: Handles `/dashboard/*` routes
- **Settings Zone (port 3002)**: Handles `/settings/*` routes
- **Shared UI Package**: Common components used across all zones

## Quick Start

```bash
# Install dependencies
npm install

# Start all zones in development mode
npm run dev
```

This starts:
- Host app at http://localhost:3000
- Dashboard zone at http://localhost:3001
- Settings zone at http://localhost:3002

## Project Structure

```
multi-zones-nextjs/
├── apps/
│   ├── host/           # Main gateway app
│   ├── zone-dashboard/ # Dashboard microfrontend
│   └── zone-settings/  # Settings microfrontend
└── packages/
    └── ui/             # Shared UI components
```

## How It Works

1. **Host App**: Uses Next.js rewrites to proxy requests to appropriate zones
2. **Zones**: Independent Next.js apps that handle specific URL prefixes
3. **Shared Package**: Common components via npm workspace

### Routing Flow

- `/` → Host app (main page)
- `/dashboard/*` → Proxied to Dashboard zone (port 3001)
- `/settings/*` → Proxied to Settings zone (port 3002)

## Available Scripts

```bash
npm run dev              # Start all zones
npm run dev:host         # Start only host
npm run dev:zone-dashboard  # Start only dashboard
npm run dev:zone-settings   # Start only settings
npm run build            # Build all zones
npm run start            # Start host in production mode
```

## Production Deployment

For production:
1. Build each zone: `npm run build`
2. Deploy each zone on separate servers/containers
3. Configure a reverse proxy (nginx, etc.) to route requests to appropriate zones