import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { authRouter } from './auth.js'
import { templatesRouter } from './templates.js'

const app = express()
const PORT = process.env.PORT || 4000

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: false,
  }),
)
app.use(express.json())

const router = express.Router()

authRouter(router)
app.use('/api', router)
app.use('/api', templatesRouter())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// Centralized error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err)
  res
    .status(500)
    .json({ message: 'Unexpected server error. Please try again later.' })
})

app.listen(PORT, () => {
  console.log(`Mini SaaS API listening on http://localhost:${PORT}`)
})

