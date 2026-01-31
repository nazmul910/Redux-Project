import React from 'react'
import Navbar from './Layout/Navbar'
import { Outlet } from 'react-router-dom'

function AppLayout() {
  return (
    <div>
      
      <Outlet/>
    </div>
  )
}

export default AppLayout
