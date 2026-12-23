import "server-only";
import { Redis } from "@upstash/redis";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { defaults, schema, type Content } from "./schema";
import { randomUUID } from "node:crypto";
export const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? Redis.fromEnv()
    : null;
const key = "portfolio:v1";
const directory = process.cwd() + "/.portfolio";
const file = directory + "/content.json";
export async function readContent() {
  try {
    const stored = redis
      ? await redis.get(key)
      : process.env.VERCEL
        ? null
        : JSON.parse(await readFile(file, "utf8"));
    return stored ? schema.parse(stored) : defaults;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return defaults;
    throw error;
  }
}
export async function saveContent(data: Content) {
  if (redis) {
    await redis.set(key, data);
    return;
  }
  if (process.env.VERCEL) throw Error("Missing Redis");
  await mkdir(directory, { recursive: true });
  const tmp = directory + "/" + randomUUID();
  await writeFile(tmp, JSON.stringify(data, null, 2));
  await rename(tmp, file);
}
