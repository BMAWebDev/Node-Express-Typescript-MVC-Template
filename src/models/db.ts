import knex from 'knex';

const db = knex({
  client: 'mysql2',
  connection: process.env.DB_URL,
});

export default db;
