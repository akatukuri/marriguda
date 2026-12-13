import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
const keyLength = 64;
const cost = 16_384;
const blockSize = 8;
const parallelization = 1;

function deriveKey(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scryptCallback(
      password,
      salt,
      keyLength,
      { N: cost, r: blockSize, p: parallelization },
      (error, derived) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(Buffer.from(derived));
      },
    );
  });
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');
  const derived = await deriveKey(password, salt);
  return `scrypt$${cost}$${blockSize}$${parallelization}$${salt}$${derived.toString('hex')}`;
}

export async function verifyPassword(password: string, encoded: string): Promise<boolean> {
  const [algorithm, n, r, p, salt, hash] = encoded.split('$');
  if (algorithm !== 'scrypt' || !n || !r || !p || !salt || !hash || !/^[a-f0-9]+$/i.test(hash))
    return false;
  if (
    Number(n) !== cost ||
    Number(r) !== blockSize ||
    Number(p) !== parallelization ||
    hash.length !== keyLength * 2
  )
    return false;
  const expected = Buffer.from(hash, 'hex');
  const actual = await deriveKey(password, salt);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
