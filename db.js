//db.js is the bridge between express and postgresql
const { Pool } = require("pg") //importing PostgreSQL's Pool object.
require("dotenv").config() //loading .env

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: {
    rejectUnauthorized: false,
  },
});
module.exports = pool; //return pool or Export the pool object so other files can use it
