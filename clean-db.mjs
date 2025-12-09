import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection);

// Desabilitar verificação de chaves estrangeiras
await connection.query('SET FOREIGN_KEY_CHECKS = 0;');

// Obter todas as tabelas
const [tables] = await connection.query('SHOW TABLES;');
const tableNames = tables.map(row => Object.values(row)[0]);

console.log('Tabelas encontradas:', tableNames);

// Dropar todas as tabelas
for (const tableName of tableNames) {
  console.log(`Dropando tabela: ${tableName}`);
  await connection.query(`DROP TABLE IF EXISTS \`${tableName}\`;`);
}

// Reabilitar verificação de chaves estrangeiras
await connection.query('SET FOREIGN_KEY_CHECKS = 1;');

console.log('Banco de dados limpo com sucesso!');
await connection.end();
