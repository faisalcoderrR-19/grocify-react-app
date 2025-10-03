import React from 'react'
import Home from './Components/Home/Home'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Fruits from './Components/Fruits/Fruits'
import Seafood from './Components/Seafood/Seafood'
import Dairy from './Components/Dairy/Dairy'
import AllProducts from './Components/AllProducts/AllProducts'
import Layout from './Components/Layout/Layout'
import AboutUs from './Components/About/AboutUs'
import Process from './Components/Process/Process'
import ContactUs from './Components/ContactUs/ContactUs'




const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/fruits', element: <Fruits /> },
        { path: '/dairy', element: <Dairy /> },
        { path: '/seafood', element: <Seafood /> },
        { path: '/allproducts', element: <AllProducts /> },
        { path: '/aboutus', element: <AboutUs /> },
        { path: '/process', element: <Process /> },
        { path: '/contactus', element: <ContactUs /> }
       
      ]
    }

  ])

  return <RouterProvider router={router} />
}

export default App