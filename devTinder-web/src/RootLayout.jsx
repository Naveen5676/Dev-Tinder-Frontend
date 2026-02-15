import React from 'react'
import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const RootLayout = () => {
  return (
    <div className='min-h-screen flex flex-col'>
      <div className='sticky top-0 z-10'>
        <Navbar />
      </div>
      <main className='flex-1'>
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  )
}

export default RootLayout