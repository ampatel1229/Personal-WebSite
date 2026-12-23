import { randomBytes, scryptSync } from "node:crypto";
import { writeFileSync, readFileSync, existsSync, chmodSync } from "node:fs";
const [user, password] = readFileSync(0, "utf8").split(/\r?\n/);
if (!/^[\w.-]+$/.test(user) || !password || password.length < 8)
  throw Error(
    "Supply a username and password on separate lines (8+ password characters).",
  );
const random = () => randomBytes(32).toString("hex");
const salt = random();
const hash = scryptSync(password, salt, 64, {
  N: 131072,
  r: 8,
  p: 1,
  maxmem: 256 * 1024 * 1024,
}).toString("hex");
const file = ".env.local";
const previous = existsSync(file)
  ? readFileSync(file, "utf8")
      .split("\n")
      .filter((s) => !/^ADMIN_(USER|HASH|SALT|SECRET)=/.test(s))
      .join("\n")
      .trim()
  : "";
writeFileSync(
  file,
  [
    previous,
    "ADMIN_USER=" + user,
    "ADMIN_SALT=" + salt,
    "ADMIN_HASH=" + hash,
    "ADMIN_SECRET=" + random(),
    "",
  ].join("\n"),
  { mode: 0o600 },
);
chmodSync(file, 0o600);
