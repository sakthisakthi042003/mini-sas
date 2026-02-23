import knex from 'knex'
import knexConfig from '../knexfile.js'

const db = knex(knexConfig.development)

async function runMigrations() {
  try {
    console.log('Running database migrations...')
    await db.migrate.latest()
    console.log('Migrations completed.')
  } catch (err) {
    console.error('Migration error:', err)
  } finally {
    await db.destroy()
  }
}

runMigrations()

