import React from 'react'
import { createRoot } from 'react-dom/client'
import { ChakraProvider } from '@chakra-ui/react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Admin from './pages/Admin'
import View from './pages/View'
import Login from './pages/Login'

function App(){
  return (
    <ChakraProvider>
      <BrowserRouter>
        <nav style={{padding:12}}>
          <Link to='/admin' style={{marginRight:12}}>Admin</Link>
          <Link to='/view'>Public View</Link>
        </nav>
        <Routes>
          <Route path='/' element={<View/>}/>
          <Route path='/view' element={<View/>}/>
          <Route path='/admin' element={<Admin/>}/>
          <Route path='/login' element={<Login/>}/>
        </Routes>
      </BrowserRouter>
    </ChakraProvider>
  )
}

createRoot(document.getElementById('root')!).render(<App/>)
