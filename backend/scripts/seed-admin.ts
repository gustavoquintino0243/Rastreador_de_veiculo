import { config } from 'dotenv';
import * as bcrypt from 'bcrypt';
import mysql from 'mysql2/promise';

config();

async function seedAdmin() {
  const connection = await mysql.createConnection({
    host: process.env.DATABASE_HOST ?? 'localhost',
    port: Number(process.env.DATABASE_PORT ?? 3306),
    user: process.env.DATABASE_USER ?? 'root',
    password: process.env.DATABASE_PASSWORD ?? 'root',
    database: process.env.DATABASE_NAME ?? 'vehicle_tracking',
  });

  try {
    const [existingUsers] = await connection.execute<mysql.RowDataPacket[]>(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      ['admin@sistema.com'],
    );

    const passwordHash = await bcrypt.hash('admin123', 10);

    if (existingUsers.length > 0) {
      await connection.execute(
        `UPDATE users
         SET name = ?, password_hash = ?, role = 'ADMIN', status = 'ATIVO', updated_at = NOW()
         WHERE email = ?`,
        ['Administrador do Sistema', passwordHash, 'admin@sistema.com'],
      );

      console.log('Administrador atualizado com sucesso: admin@sistema.com / admin123');
      return;
    }

    await connection.execute(
      `INSERT INTO users (
        name, email, password_hash, phone, mobile, cpf, address, city, state, zipcode, role, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ADMIN', 'ATIVO', NOW(), NOW())`,
      [
        'Administrador do Sistema',
        'admin@sistema.com',
        passwordHash,
        '(11) 3000-0000',
        '(11) 99999-9999',
        '12345678901',
        'Avenida Paulista, 1000',
        'Sao Paulo',
        'SP',
        '01310-100',
      ],
    );

    console.log('Administrador criado com sucesso: admin@sistema.com / admin123');
  } finally {
    await connection.end();
  }
}

seedAdmin().catch((error) => {
  console.error('Erro ao executar seed de admin:', error);
  process.exit(1);
});
