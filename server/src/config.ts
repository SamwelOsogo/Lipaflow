import { z } from 'zod';

try {
  process.loadEnvFile();
} catch {
  // no .env file: rely on real environment variables
}

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  DATABASE_URL: z.url(),
});

const result = schema.safeParse(process.env);

if (!result.success) {
  const problems = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);
  console.error(`Invalid environment variables:\n${problems.join('\n')}`);
  process.exit(1);
}

export const config = result.data;