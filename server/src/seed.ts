import { initDb, db } from './lib/db'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'

function sampleNames(n=150){
  const first = ['Asha','Rohan','Priya','Rahul','Anita','Vikram','Sana','Karan','Ishita','Neeraj','Kavita','Sameer','Rhea','Arjun','Deepa','Maya','Ritu','Sunil','Tania','Vivek']
  const last = ['Shah','Patel','Gupta','Singh','Kumar','Mehta','Jain','Kapoor','Bose','Reddy']
  const comps = ['Acme Inc','Globex','Contoso','Innotech','Starlite','Apex','Nimbus','Bluewave','Pioneer']
  const tags = ['lead','customer','vip','trial','support']
  const res = []
  for (let i=0;i<n;i++){
    const name = first[Math.floor(Math.random()*first.length)] + ' ' + last[Math.floor(Math.random()*last.length)]
    const email = name.toLowerCase().replace(/\s+/g,'.') + (i+1) + '@example.com'
    const phone = '+91' + (9000000000 + Math.floor(Math.random()*99999999)).toString().slice(0,10)
    const company = comps[Math.floor(Math.random()*comps.length)]
    const t = Array.from(new Set([tags[Math.floor(Math.random()*tags.length)], tags[Math.floor(Math.random()*tags.length)]]))
    const notes = 'Seeded contact for demo. ID:'+i
    res.push({ id: uuidv4(), name, email, phone, company, tags: t.join(','), notes, lastUpdated: Date.now() - Math.floor(Math.random()*1000*60*60*24*30) })
  }
  return res
}

function seed(){
  initDb()
  db.prepare('DELETE FROM contacts').run()
  const rows = sampleNames(150)
  const insert = db.prepare('INSERT INTO contacts (id,name,email,phone,company,tags,notes,lastUpdated) VALUES (?,?,?,?,?,?,?,?)')
  for (const r of rows) insert.run(r.id,r.name,r.email,r.phone,r.company,r.tags,r.notes,r.lastUpdated)
  // seed demo user
  const pw = 'password123'
  const hash = bcrypt.hashSync(pw, 8)
  db.prepare('DELETE FROM users').run()
  db.prepare('INSERT OR REPLACE INTO users (id,username,passwordHash) VALUES (?,?,?)').run(uuidv4(),'admin',hash)
  console.log('seeded', rows.length, 'contacts; demo user: admin / password123')
}

seed()
