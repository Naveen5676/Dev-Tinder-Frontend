import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom"
import RootLayout from './RootLayout'
import { authLoader } from "./loaders/authLoaders"


import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Feed from './components/main/Feed'
import Profile from './components/main/Profile'

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Navigate to="/login" />
        },
        {
          path: "/login",
          element: <Login />
        },
        {
          path: "/signup",
          element: <Signup />
        },
        {
          path: "/feed",
          element: <Feed />,
          loader: authLoader
        },
        {
          path: "/profile",
          element: <Profile />,
          loader: authLoader
        }
      ]
    }
  ])

  return (
    <>

      <RouterProvider router={router} />
    </>
  )
}

export default App
