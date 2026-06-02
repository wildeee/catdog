import { beforeEach, describe, expect, it, vi } from 'vitest';
import { verifyAdminCredentials } from './admin-auth.service';

vi.mock('bcryptjs', () => ({
  default: {
    compare: vi.fn(),
  },
}));

import bcrypt from 'bcryptjs';

describe('verifyAdminCredentials', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.ADMIN_USERNAME = 'admin';
    process.env.ADMIN_PASSWORD_HASH = '$hash';
  });

  it('returns true when username and password are correct', async () => {
    vi.mocked(bcrypt.compare).mockResolvedValue(true as never);

    const result = await verifyAdminCredentials('admin', 'admin');

    expect(result).toBe(true);
    expect(bcrypt.compare).toHaveBeenCalledWith('admin', '$hash');
  });

  it('returns false when password is incorrect', async () => {
    vi.mocked(bcrypt.compare).mockResolvedValue(false as never);

    const result = await verifyAdminCredentials('admin', 'wrong-password');

    expect(result).toBe(false);
    expect(bcrypt.compare).toHaveBeenCalledWith('wrong-password', '$hash');
  });

  it('returns false without calling bcrypt.compare when username is wrong', async () => {
    const result = await verifyAdminCredentials('other-user', 'any-password');

    expect(result).toBe(false);
    expect(bcrypt.compare).not.toHaveBeenCalled();
  });
});
