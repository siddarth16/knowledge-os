import { Hono } from 'hono';
import { cors } from 'hono/cors';

type Bindings = {
  DB: D1Database;
  CACHE: KVNamespace;
  FILES: R2Bucket;
  INGEST_QUEUE: Queue;
  ALLOWED_ORIGINS: string;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use('*', cors({
  origin: (origin) => {
    const allowedOrigins = ['http://localhost:3000', 'https://knowledge-os.pages.dev'];
    return allowedOrigins.includes(origin) || origin === undefined;
  },
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

app.get('/health', (c) => {
  return c.text('ok');
});

export default app;