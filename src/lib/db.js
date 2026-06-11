import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "kba",
  password: "kba123",
  database: "timeline_app",
});

export default pool;