import { describe, it, expect, beforeAll } from 'vitest'
import request from 'supertest'
import express from 'express'
import { initDb, db } from '../lib/db'
import contactsRouter from '../routes/contacts'
import authRouter from '../routes/auth'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'

let app = express()
app.use(express.json())
app.use('/api', authRouter)
app.use('/api/contacts', contactsRouter)

beforeAll(()=>{ initDb(); db.prepare('DELETE FROM contacts').run(); db.prepare('INSERT OR REPLACE INTO users (id,username,passwordHash) VALUES (?,?,?)').run(uuidv4(),'admin',bcrypt.hashSync('password123',8)) })

describe('contacts API', ()=>{
  it('GET /api/contacts returns rows', async ()=>{
    const res = await request(app).get('/api/contacts')
    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('rows')
  })
})
