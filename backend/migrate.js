// backend/migrate.js
const fs = require("fs");
const path = require("path");
const { pool } = require("./config/db");

async function runMigration() {
  try {
    console.log("Reading schema.sql...");
    const schemaPath = path.join(__dirname, "config", "schema.sql");
    const sql = fs.readFileSync(schemaPath).toString();

    console.log("Executing schema in PostgreSQL...");
    await pool.query(sql);

    console.log("Database migration successful! TransitOps tables are ready.");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
}

runMigration();
