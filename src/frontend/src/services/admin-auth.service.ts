const BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';

export async function login(username: string, password: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/api/admin/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error('Usuário ou senha incorretos.');
  }
}

export async function logout(): Promise<void> {
  try {
    await fetch(`${BASE_URL}/api/admin/auth/session`, {
      method: 'DELETE',
      credentials: 'include',
    });
  } catch {
    // Silently ignore — session may already be gone
  }
}

export async function checkSession(): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/api/admin/animals`, {
      credentials: 'include',
    });
    return response.ok;
  } catch {
    return false;
  }
}
