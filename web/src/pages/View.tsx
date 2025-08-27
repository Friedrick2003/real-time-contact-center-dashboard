import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Box, Heading, Table, Thead, Tbody, Tr, Th, Td } from '@chakra-ui/react'
import { io } from 'socket.io-client'

export default function View(){
  const [contacts,setContacts] = useState<any[]>([])
  useEffect(()=>{
    axios.get('http://localhost:4000/api/contacts').then(r=>setContacts(r.data.rows))
    const s = io('http://localhost:4000')
    s.on('contacts:init', (rows:any[]) => setContacts(rows))
    s.on('contacts:created', (c:any)=> setContacts(prev=>[c,...prev]))
    s.on('contacts:updated', (c:any)=> setContacts(prev=>prev.map(p=>p.id===c.id?c:p)))
    s.on('contacts:deleted', ({id}:{id:string})=> setContacts(prev=>prev.filter(p=>p.id!==id)))
    return ()=>{ s.disconnect() }
  },[])
  return <Box p={6}>
    <Heading size='md' mb={4}>Public Live View</Heading>
    <Table variant='simple'>
      <Thead><Tr><Th>Name</Th><Th>Company</Th><Th>Tags</Th><Th>Updated</Th></Tr></Thead>
      <Tbody>
        {contacts.map(c=>(
          <Tr key={c.id}>
            <Td>{c.name}</Td>
            <Td>{c.company}</Td>
            <Td>{c.tags}</Td>
            <Td>{new Date(c.lastUpdated).toLocaleString()}</Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  </Box>
}
