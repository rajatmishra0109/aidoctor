import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  password: "shashank",
  host: "localhost",
  port: 5432,
  database: "healthcare_db"
});

export default pool;