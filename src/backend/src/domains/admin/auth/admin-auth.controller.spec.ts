import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { app } from '../../../index';
import * as adminAuthService from './admin-auth.service';

vi.mock('./admin-auth.service');

describe('POST /api/admin/auth/login', () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it('returns 200 and sets session cookie when credentials are valid', async () => {
    vi.mocked(adminAuthService.verifyAdminCredentials).mockResolvedValue(true);

    const response = await request(app)
      .post('/api/admin/auth/login')
      .send({ username: 'admin', password: 'admin' });

    expect(response.status).toBe(200);
    expect(response.headers['set-cookie']).toBeDefined();
    expect(response.body.message).toBe('Autenticado com sucesso.');
  });

  it('returns 401 when credentials are invalid', async () => {
    vi.mocked(adminAuthService.verifyAdminCredentials).mockResolvedValue(false);

    const response = await request(app)
      .post('/api/admin/auth/login')
      .send({ username: 'admin', password: 'wrong' });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Usuário ou senha incorretos.');
  });

  it('returns 400 when body fields are missing', async () => {
    const response = await request(app)
      .post('/api/admin/auth/login')
      .send({});

    expect(response.status).toBe(400);
  });
});

describe('DELETE /api/admin/auth/session', () => {
  it('returns 200 even without an active session (idempotent logout)', async () => {
    const response = await request(app)
      .delete('/api/admin/auth/session');

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Sessão encerrada.');
  });
});

describe('GET /api/admin/animals without session', () => {
  it('returns 401 when no session cookie is present', async () => {
    const response = await request(app)
      .get('/api/admin/animals');

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Não autenticado.');
  });
});
