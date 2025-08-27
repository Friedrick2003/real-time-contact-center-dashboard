import express from 'express'
import { db } from '../lib/db'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
const router = express.Router()
const SECRET = process.env.JWT_SECRET || 'dev_secret'

router.post('/login', async (req, res) => {
  const { username, password } = req.body
  if (!username || !password) return res.status(400).json({ error: 'username+password required' })
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username)
  if (!user) return res.status(401).json({ error: 'invalid' })
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({ error: 'invalid' })
  const token = jwt.sign({ sub: user.id, username: user.username }, SECRET, { expiresIn: '12h' })
  res.json({ token })
})

export function requireAuth(req:any, res:any, next:any){
  const h = req.headers.authorization
  if (!h?.startsWith('Bearer ')) return res.status(401).json({ error: 'no auth' })
  const token = h.split(' ')[1]
  try{
    const payload:any = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret')
    req.user = payload
    next()
  }catch(e){
    res.status(401).json({ error: 'invalid token' })
  }
}

export default router
