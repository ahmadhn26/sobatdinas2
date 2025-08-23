const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupDatabase() {
  try {
    // Database configuration
    const config = {
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      multipleStatements: true
    };

    console.log('Connecting to MySQL...');
    const connection = await mysql.createConnection(config);

    // Read the SQL file
    const sqlPath = path.join(__dirname, '..', 'sobat_dinas_complete.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');

    console.log('Executing SQL script...');
    await connection.execute(sqlContent);

    console.log('Database setup completed successfully!');
    await connection.end();
  } catch (error) {
    console.error('Error setting up database:', error);
    if (error.code === 'ECONNREFUSED') {
      console.log('Make sure MySQL server is running and accessible.');
    }
  }
}

setupDatabase();