import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const PARAMS = { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

function derive(password: string, salt: Buffer) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, 32, PARAMS, (error, key) =>
      error ? reject(error) : resolve(key),
    ),
  );
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt);
  return `scrypt$${salt.toString("hex")}$${key.toString("hex")}`;
}

/** Always does the slow work, so timing does not reveal whether an account exists. */
export async function verifyPassword(password: string, stored: string | null | undefined) {
  const [scheme, salt, key] = (stored ?? "").split("$");
  const valid = scheme === "scrypt" && Boolean(salt) && key?.length === 64;
  const actual = await derive(password, valid ? Buffer.from(salt, "hex") : Buffer.alloc(16));
  return timingSafeEqual(actual, valid ? Buffer.from(key, "hex") : Buffer.alloc(32)) && valid;
}
