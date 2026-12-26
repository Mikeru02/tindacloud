import pg from "pg";
import pool from "../config/database.js";

export async function checkDatabaseConnection() {
  try {
    await pool.query("SELECT 1");

    console.log("PostgreSQL connected successfully");
    return true;
  } catch (error) {
    console.error("PostgreSQL connection failed");
    console.error(error);
    return false;
  }
}