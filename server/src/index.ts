import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import http from 'http'
import { Server } from 'socket.io'
import { initDb, db } from './lib/db'
import authRouter, { requireAuth } from './routes/auth'
import contactsRouter from './routes/contacts'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api', authRouter)
app.use('/api/contacts', contactsRouter)

app.get('/api/sample', (_req, res) => {
  const rows = db.prepare('SELECT * FROM contacts ORDER BY lastUpdated DESC LIMIT 200').all()
  res.json(rows)
})

const httpServer = http.createServer(app)
const io = new Server(httpServer, { cors: { origin: '*' } })

function emit(ev: string, payload: any){ io.emit(ev, payload) }

io.on('connection', (socket) => {
  console.log('ws connected', socket.id)
  const rows = db.prepare('SELECT * FROM contacts ORDER BY lastUpdated DESC LIMIT 50').all()
  socket.emit('contacts:init', rows)
})

export function notifyCreated(contact:any){ emit('contacts:created', contact) }
export function notifyUpdated(contact:any){ emit('contacts:updated', contact) }
export function notifyDeleted(id:string){ emit('contacts:deleted', { id }) }

const port = process.env.PORT || 4000
initDb()
httpServer.listen(port, ()=> console.log('api listening', port))
