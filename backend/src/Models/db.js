const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

dotenv.config();

let pool;

async function initDb() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: "root",
      password: process.env.DB_PASSWORD,
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
    console.log(`Database '${process.env.DB_NAME}' is ready`);

    pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: "root",
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    console.log("MySQL pool created");
    return pool;
  } catch (error) {
    console.error("Error in Database:", error.message);
  }
}

const dbReady = initDb();

module.exports = {
  dbReady,
  getPool: () => pool,
};