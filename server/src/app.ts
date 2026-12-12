import express from 'express';
import type { NextFunction, Request, Response } from 'express';
export interface AppDependecies {
  checkDatabase: () => Promise<void>;
}

function isBodyParseError(err: unknown): boolean {
  return (
    typeof err === 'object' && err !== null && 'type' in err && err.type === 'entity.parse.failed'
  );
}

export function createApp(deps: AppDependecies) {
  const app = express();

  app.disable('x-powered-by');
  app.get("/boom",(_req,_res,next) => {
    next(new Error("Unexpected failure"));
  
  }
)
  app.use(express.json({ limit: '100kb' }));

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/ready', async(_req,res) => {
    try{
      await deps.checkDatabase();
      res.json({ status: 'ready' });
    } catch (err) {
      console.error('Readiness check failed', err);
      res.status(503).json({status:'unavailable'});

    }
  });

  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (isBodyParseError(err)) {
      void _next;
      res.status(400).json({ error: 'Invalid JSON' });
      return;
    }
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}