import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Box, Heading, Table, Thead, Tbody, Tr, Th, Td, Button, Input, HStack } from '@chakra-ui/react'
import { io } from 'socket.io-client'

function authHeaders(){
  const t = localStorage.getItem('token')
  return t ? { Authorization: 'Bearer '+t } : {}
}

export default function Admin(){
  const [contacts,setContacts] = useState<any[]>([])
  const [name,setName] = useState('')
  const [page,setPage] = useState(1)
  useEffect(()=>{
    fetchPage(page)
    const s = io('http://localhost:4000')
    s.on('contacts:init', (rows:any[]) => setContacts(rows))
    s.on('contacts:created', (c:any)=> setContacts(prev=>[c,...prev]))
    s.on('contacts:updated', (c:any)=> setContacts(prev=>prev.map(p=>p.id===c.id?c:p)))
    s.on('contacts:deleted', ({id}:{id:string})=> setContacts(prev=>prev.filter(p=>p.id!==id)))
    return ()=> s.disconnect()
  },[page])
  async function fetchPage(p=1){
    const res = await axios.get('http://localhost:4000/api/contacts?page='+p)
    setContacts(res.data.rows)
  }
  async function create(){
    await axios.post('http://localhost:4000/api/contacts', { name, tags: ['lead'] }, { headers: authHeaders() })
    setName('')
  }
  async function del(id:string){
    await axios.delete('http://localhost:4000/api/contacts/'+id, { headers: authHeaders() })
  }
  return <Box p={6}>
    <Heading size='md' mb={4}>Admin — Manage Contacts</Heading>
    <HStack mb={4}>
      <Input placeholder='Name' value={name} onChange={e=>setName(e.target.value)} />
      <Button onClick={create}>Create</Button>
      <Button onClick={()=>{ localStorage.removeItem('token'); window.location.href='/login' }}>Logout</Button>
    </HStack>
    <Table variant='simple'>
      <Thead><Tr><Th>Name</Th><Th>Email</Th><Th>Company</Th><Th>Actions</Th></Tr></Thead>
      <Tbody>
        {contacts.map(c=>(
          <Tr key={c.id}>
            <Td>{c.name}</Td>
            <Td>{c.email}</Td>
            <Td>{c.company}</Td>
            <Td>
              <Button size='sm' onClick={()=>del(c.id)}>Delete</Button>
            </Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  </Box>
}
