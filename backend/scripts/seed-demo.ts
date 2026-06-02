import { config } from 'dotenv';
import * as bcrypt from 'bcrypt';
import mysql from 'mysql2/promise';

config();

async function seedDemo() {
  const connection = await mysql.createConnection({
    host: process.env.DATABASE_HOST ?? 'localhost',
    port: Number(process.env.DATABASE_PORT ?? 3306),
    user: process.env.DATABASE_USER ?? 'root',
    password: process.env.DATABASE_PASSWORD ?? 'root',
    database: process.env.DATABASE_NAME ?? 'vehicle_tracking',
  });

  try {
    const passwordHash = await bcrypt.hash('cliente123', 10);

    await connection.execute(
      `INSERT INTO users (
        name, email, password_hash, phone, mobile, cpf, address, city, state, zipcode, role, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'CLIENTE', 'ATIVO', NOW(), NOW())
      ON DUPLICATE KEY UPDATE updated_at = NOW()`,
      [
        'Cliente Demo',
        'cliente@sistema.com',
        passwordHash,
        '(11) 3333-3333',
        '(11) 98888-7777',
        '98765432100',
        'Rua das Flores, 200',
        'Sao Paulo',
        'SP',
        '01010-010',
      ],
    );

    const [users] = await connection.execute<mysql.RowDataPacket[]>(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      ['cliente@sistema.com'],
    );

    const userId = Number(users[0].id);

    await connection.execute(
      `INSERT INTO vehicles (
        user_id, description, plate, vehicle_type, brand, model, year, color, document_number, tracker_code, status,
        last_latitude, last_longitude, last_speed, last_ignition, last_battery, last_gps_signal, last_location_at,
        created_at, updated_at
      ) VALUES (?, ?, ?, 'CARRO', ?, ?, ?, ?, ?, ?, 'ATIVO', ?, ?, ?, ?, ?, ?, NOW(), NOW(), NOW())
      ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), updated_at = NOW()`,
      [
        userId,
        'Veiculo Demo Cliente',
        'BRA2E19',
        'Toyota',
        'Corolla',
        2022,
        'Prata',
        'DOC-12345',
        'IMEI-DEMO-0001',
        -23.55052,
        -46.633308,
        45,
        1,
        88,
        1,
      ],
    );

    const [vehicles] = await connection.execute<mysql.RowDataPacket[]>(
      'SELECT id FROM vehicles WHERE tracker_code = ? LIMIT 1',
      ['IMEI-DEMO-0001'],
    );

    const vehicleId = Number(vehicles[0].id);

    await connection.execute(
      `INSERT INTO vehicle_locations (
        vehicle_id, latitude, longitude, speed, direction, ignition, battery, gps_signal, located_at, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [vehicleId, -23.55052, -46.633308, 45, 180, 1, 88, 1],
    );

    console.log('Seed demo concluido: cliente@sistema.com / cliente123 e veiculo BRA2E19');
  } finally {
    await connection.end();
  }
}

seedDemo().catch((error) => {
  console.error('Erro ao executar seed demo:', error);
  process.exit(1);
});
