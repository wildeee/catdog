import bcrypt from 'bcryptjs';

// Para gerar ADMIN_PASSWORD_HASH: node -e "require('bcryptjs').hash('admin', 10).then(console.log)"
const DEFAULT_ADMIN_USERNAME = 'admin';
const DEFAULT_ADMIN_PASSWORD_HASH = '$2b$10$eTa0UKdbEkp1bK6n5.DIsuUXVIN.tGEh.XYv1y3esDWeTw7opDGL6';

export async function verifyAdminCredentials(username: string, password: string): Promise<boolean> {
  const adminUsername = process.env.ADMIN_USERNAME ?? DEFAULT_ADMIN_USERNAME;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH ?? DEFAULT_ADMIN_PASSWORD_HASH;

  if (username !== adminUsername) {
    return false;
  }

  return bcrypt.compare(password, adminPasswordHash);
}
