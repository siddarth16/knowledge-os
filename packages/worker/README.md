# Knowledge OS Worker

Cloudflare Worker built with Hono framework.

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Or from root:
pnpm dev:worker
```

Visit http://localhost:8787/health to verify the worker is running.

## Deployment

```bash
# Deploy to Cloudflare Workers
pnpm deploy

# Or from root:
pnpm deploy:worker
```

## Resource Setup

Before deployment, create the required Cloudflare resources:

```bash
# Create D1 database
wrangler d1 create knowledge_os

# Create KV namespace
wrangler kv namespace create CACHE

# Create R2 bucket
wrangler r2 bucket create knowledge-files

# Create Queue
wrangler queues create ingest-queue
```

After creating resources, update `wrangler.toml` with the returned IDs and uncomment the binding configurations.

## Environment Variables

- `ALLOWED_ORIGINS`: Comma-separated list of allowed CORS origins (configured in wrangler.toml)

## Bindings

- `DB`: D1 database for application data
- `CACHE`: KV namespace for caching
- `FILES`: R2 bucket for file storage
- `INGEST_QUEUE`: Queue for processing ingestion tasks