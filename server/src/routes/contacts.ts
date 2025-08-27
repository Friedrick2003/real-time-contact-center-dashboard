import express from 'express'
import { db } from '../lib/db'
import { v4 as uuidv4 } from 'uuid'
import { z } from 'zod'
import { requireAuth } from './auth'
import { notifyCreated, notifyUpdated, notifyDeleted } from '..'

const router = express.Router()

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  company: z.string().optional(),
  tags: z.array(z.string()).optional(),
  notes: z.string().optional()
})

router.get('/', (req, res) => {
  const page = Number(req.query.page || 1)
  const limit = Number(req.query.limit || 20)
  const offset = (page-1)*limit
  const total = db.prepare('SELECT count(*) as c FROM contacts').get().c
  const rows = db.prepare('SELECT * FROM contacts ORDER BY lastUpdated DESC LIMIT ? OFFSET ?').all(limit, offset)
  res.json({ page, limit, total, rows })
})

router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id)
  if (!row) return res.status(404).json({ error: 'not found' })
  res.json(row)
})

router.post('/', requireAuth, (req, res) => {
  const parsed = contactSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.errors })
  const id = uuidv4()
  const now = Date.now()
  const tags = (parsed.data.tags || []).join(',')
  db.prepare('INSERT INTO contacts (id,name,email,phone,company,tags,notes,lastUpdated) VALUES (?,?,?,?,?,?,?,?)')
    .run(id, parsed.data.name, parsed.data.email || null, parsed.data.phone || null, parsed.data.company || null, tags, parsed.data.notes || null, now)
  const contact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(id)
  notifyCreated(contact)
  res.status(201).json(contact)
})

router.put('/:id', requireAuth, (req, res) => {
  const parsed = contactSchema.partial().safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.errors })
  const existing = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'not found' })
  const updated = { ...existing, ...parsed.data, tags: parsed.data.tags ? parsed.data.tags.join(',') : existing.tags, lastUpdated: Date.now() }
  db.prepare('UPDATE contacts SET name=?,email=?,phone=?,company=?,tags=?,notes=?,lastUpdated=? WHERE id=?')
    .run(updated.name, updated.email, updated.phone, updated.company, updated.tags, updated.notes, updated.lastUpdated, req.params.id)
  const contact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id)
  notifyUpdated(contact)
  res.json(contact)
})

router.delete('/:id', requireAuth, (req, res) => {
  const existing = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'not found' })
  db.prepare('DELETE FROM contacts WHERE id = ?').run(req.params.id)
  notifyDeleted(req.params.id)
  res.json({ ok: true })
})

export default router
