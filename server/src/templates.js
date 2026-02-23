import { Router } from 'express'
import { db } from './db.js'
import { requireAuth } from './auth.js'

export function templatesRouter() {
  const router = Router()

  router.get('/templates', async (req, res, next) => {
    try {
      const templates = await db('templates').select('*').orderBy('id', 'asc')
      return res.json(templates)
    } catch (err) {
      return next(err)
    }
  })

  router.get('/templates/:id', async (req, res, next) => {
    try {
      const id = Number(req.params.id)
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'Template id must be a number.' })
      }
      const template = await db('templates').where({ id }).first()
      if (!template) {
        return res.status(404).json({ message: 'Template not found.' })
      }
      return res.json(template)
    } catch (err) {
      return next(err)
    }
  })

  router.post('/favorites/:templateId', requireAuth, async (req, res, next) => {
    try {
      const templateId = Number(req.params.templateId)
      if (Number.isNaN(templateId)) {
        return res.status(400).json({ message: 'Template id must be a number.' })
      }

      const template = await db('templates').where({ id: templateId }).first()
      if (!template) {
        return res.status(404).json({ message: 'Template not found.' })
      }

      const existing = await db('favorites')
        .where({ user_id: req.user.id, template_id: templateId })
        .first()

      if (existing) {
        return res
          .status(200)
          .json({ message: 'Template is already in favorites.', templateId, alreadyFavorite: true })
      }

      await db('favorites').insert({
        user_id: req.user.id,
        template_id: templateId,
      })

      return res.status(201).json({ message: 'Template added to favorites.', templateId })
    } catch (err) {
      if (err.code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({ message: 'Unable to add favorite due to constraint error.' })
      }
      return next(err)
    }
  })

  router.get('/favorites', requireAuth, async (req, res, next) => {
    try {
      const favorites = await db('favorites')
        .join('templates', 'favorites.template_id', 'templates.id')
        .where('favorites.user_id', req.user.id)
        .select(
          'templates.id',
          'templates.name',
          'templates.description',
          'templates.thumbnail_url',
          'templates.category',
        )
        .orderBy('templates.id', 'asc')

      return res.json(favorites)
    } catch (err) {
      return next(err)
    }
  })

  return router
}

