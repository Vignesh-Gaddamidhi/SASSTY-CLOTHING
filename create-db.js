const { Client } = require('pg');

async function run() {
  // Replace 'postgres' with your actual local PostgreSQL password if changed
  const password = process.env.DB_PASSWORD || 'postgres';
  
  const client = new Client({
    connectionString: `postgresql://postgres:${password}@localhost:5432/postgres`
  });

  try {
    await client.connect();
    console.log("Connected to PostgreSQL server successfully.");
    
    await client.query('CREATE DATABASE sassty_db;');
    console.log("Database 'sassty_db' created successfully.");
  } catch (err) {
    if (err.code === '42P04') {
      console.log("Database 'sassty_db' already exists. Proceeding...");
    } else {
      console.error("Database connection or creation error:", err.message);
    }
  } finally {
    await client.end();
  }
}

run();
