import knex from 'knex'
import knexConfig from '../knexfile.js'

const db = knex(knexConfig.development)

async function runSeeds() {
  try {
    console.log('Seeding database...')
    await db.seed.run()
    console.log('Seeding completed.')
  } catch (err) {
    console.error('Seed error:', err)
  } finally {
    await db.destroy()
  }
}

runSeeds()

