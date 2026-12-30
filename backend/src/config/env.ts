import { z } from "zod";
import "dotenv/config";

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_ACESS_EXPIRATION: z.string().default("15m"),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_REFRESH_EXPIRATION: z.string().default("7d"),
  DATABASE_URL: z.string(),
});

export const env = envSchema.parse(process.env);
