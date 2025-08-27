import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Box, Button, Input, Heading } from '@chakra-ui/react'

export default function Login(){
  const [u,setU] = useState('admin')
  const [p,setP] = useState('password123')
  const nav = useNavigate()
  async function submit(){
    const res = await axios.post('http://localhost:4000/api/login', { username: u, password: p })
    localStorage.setItem('token', res.data.token)
    nav('/admin')
  }
  return <Box p={6}>
    <Heading size='md' mb={4}>Admin Login</Heading>
    <Input placeholder='username' value={u} onChange={e=>setU(e.target.value)} mb={2}/>
    <Input placeholder='password' value={p} onChange={e=>setP(e.target.value)} mb={2} />
    <Button onClick={submit}>Login</Button>
  </Box>
}
