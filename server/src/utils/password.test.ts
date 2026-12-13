import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from './password.js';

describe('password hashing', () => {
  it('verifies only the original password', async () => {
    const encoded = await hashPassword('a-very-long-private-password');
    await expect(verifyPassword('a-very-long-private-password', encoded)).resolves.toBe(true);
    await expect(verifyPassword('a-different-private-password', encoded)).resolves.toBe(false);
  });

  it('rejects malformed hashes without throwing', async () => {
    await expect(verifyPassword('password-value', 'not-a-password-hash')).resolves.toBe(false);
  });
});
