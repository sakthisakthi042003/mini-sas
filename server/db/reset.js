import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const dbPath = path.join(__dirname, 'mini-saas.sqlite3')

if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath)
  console.log('Existing database removed.')
} else {
  console.log('No existing database found.')
}

