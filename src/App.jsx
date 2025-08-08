import React from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Explore from './pages/Explore.jsx'
import Signin from './pages/Signin.jsx'
import Signup from './pages/Signup.jsx'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <><Navbar /> <Home /></>
    },
    {
      path: '/services',
      element: <><Navbar /> <Services /></>
    },
    {
      path: '/explore',
      element: <><Navbar /> <Explore /></>
    },
    {
      path: '/signin',
      element: <><Navbar /> <Signin /></>
    },
    {
      path: '/signup',
      element: <><Navbar /> <Signup /></>
    },

  ])

  return (
    <div className="">
      <RouterProvider router={router} />
    </div>
  )
}

export default App
