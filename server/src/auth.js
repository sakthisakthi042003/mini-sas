import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { db } from './db.js'

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key-change-me'
const JWT_EXPIRES_IN = '7d'

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(100),
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export function authRouter(router) {
  router.post('/auth/register', async (req, res, next) => {
    try {
      const { name, email, password } = registerSchema.parse(req.body)

      const existing = await db('users').where({ email }).first()
      if (existing) {
        return res.status(409).json({ message: 'Email is already registered.' })
      }

      const password_hash = await bcrypt.hash(password, 10)
      const [user] = await db('users')
        .insert({ name, email, password_hash })
        .returning(['id', 'name', 'email'])

      return res.status(201).json({
        user,
        message: 'Registration successful. You can now log in.',
      })
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: 'Invalid registration data.',
          issues: err.issues,
        })
      }
      return next(err)
    }
  })

  router.post('/auth/login', async (req, res, next) => {
    try {
      const { email, password } = loginSchema.parse(req.body)

      const user = await db('users').where({ email }).first()
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password.' })
      }

      const validPassword = await bcrypt.compare(password, user.password_hash)
      if (!validPassword) {
        return res.status(401).json({ message: 'Invalid email or password.' })
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })

      return res.status(200).json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      })
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: 'Invalid login data.',
          issues: err.issues,
        })
      }
      return next(err)
    }
  })
}

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader) {
    return res.status(401).json({ message: 'Missing Authorization header.' })
  }

  const [, token] = authHeader.split(' ')
  if (!token) {
    return res.status(401).json({ message: 'Invalid Authorization header format.' })
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = { id: payload.userId }
    return next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' })
  }
}

