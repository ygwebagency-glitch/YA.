import {
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";

import { authConfig } from "./auth.config";
import { newPasswordSchema } from "./auth.validation";

const config = authConfig.password;

function deriveKey(
  password: string,
  salt: Buffer
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(
      password,
      salt,
      config.keyLength,
      {
        N: config.cost,
        r: config.blockSize,
        p: config.parallelization,
        maxmem: config.maxMemory,
      },
      (error, key) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(key);
      }
    );
  });
}

export async function hashPassword(
  password: string
): Promise<string> {
  newPasswordSchema.parse(password);

  const salt = randomBytes(config.saltLength);
  const key = await deriveKey(password, salt);

  return [
    "scrypt-v1",
    salt.toString("hex"),
    key.toString("hex"),
  ].join(":");
}

export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  if (
    password.length < 1 ||
    password.length > config.maximumLength
  ) {
    return false;
  }

  const parts = storedHash.split(":");

  if (parts.length !== 3) {
    return false;
  }

  const [version, saltHex, keyHex] = parts;

  if (
    version !== "scrypt-v1" ||
    !/^[a-f0-9]{64}$/i.test(saltHex) ||
    !/^[a-f0-9]{128}$/i.test(keyHex)
  ) {
    return false;
  }

  try {
    const salt = Buffer.from(saltHex, "hex");
    const expected = Buffer.from(keyHex, "hex");

    const actual = await deriveKey(password, salt);

    return timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}