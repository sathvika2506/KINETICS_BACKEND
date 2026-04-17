const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "KINETICS_DB",
  password: "Vistara@123",
  port: 5432,
});

module.exports = pool;