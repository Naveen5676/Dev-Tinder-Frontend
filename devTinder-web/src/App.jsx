import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import RootLayout from './RootLayout'
import Login from './components/Login'

function App() {
  
  const router = createBrowserRouter([
    {
      path:"/",
      element: <RootLayout/>,
      children:[
        {
          path:"/login",
          element:<Login />
        }
      ]
    }
  ])

  return (
    <>
      
      <RouterProvider router={router}/>
    </>
  )
}

export default App
