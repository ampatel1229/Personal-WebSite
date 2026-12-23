import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual, scrypt } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "./store";
const {
  ADMIN_USER: user,
  ADMIN_HASH: hash,
  ADMIN_SALT: salt,
  ADMIN_SECRET: key,
} = process.env;
export const configured = Boolean(
  key &&
  key.length >= 32 &&
  user &&
  hash &&
  salt &&
  (!process.env.VERCEL || redis),
);
const name = "portfolio_session";
const duration = 60 * 60 * 4;
function equal(a: string, b: string) {
  const left = Buffer.from(a),
    right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
function sign(expires: string) {
  return createHmac("sha256", key!).update(expires).digest("hex");
}
export async function loggedIn() {
  if (!configured) return false;
  const [expires, signature] = ((await cookies()).get(name)?.value || "").split(
    ".",
  );
  return Boolean(
    signature &&
    Number(expires) > Date.now() &&
    equal(sign(expires), signature),
  );
}
export async function endSession() {
  (await cookies()).delete(name);
}
const limiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(8, "5 m"),
      prefix: "portfolio:login",
    })
  : null;
let attempts: number[] = [];
export async function login(username: string, password: string) {
  if (!configured || password.length > 512) return false;
  if (limiter) {
    if (!(await limiter.limit("admin")).success) return false;
  } else {
    attempts = attempts.filter((time) => Date.now() - time < 300000);
    if (attempts.length >= 8) return false;
    attempts.push(Date.now());
  }
  const actual = await new Promise<string>((resolve, reject) =>
    scrypt(
      password,
      salt!,
      64,
      { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 },
      (err, buf) => (err ? reject(err) : resolve(buf.toString("hex"))),
    ),
  );
  if (!equal(actual, hash!) || username !== user) return false;
  const expires = String(Date.now() + duration * 1000);
  (await cookies()).set(name, expires + "." + sign(expires), {
    httpOnly: true,
    sameSite: "strict",
    secure: Boolean(
      process.env.VERCEL || process.env.SITE_URL?.startsWith("https:"),
    ),
    path: "/",
    maxAge: duration,
  });
  return true;
}
