import React, { useEffect } from 'react'
import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import { Outlet, useNavigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { getUser } from './store/actions/authActions'
import Cookies from "js-cookie";

const RootLayout = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user } = useSelector((state) => state.auth)
  const fetchUser = async () => {
    try {

      if (!Cookies.get("token")) {
        navigate("/login");
      }

      const response = await dispatch(getUser()).unwrap();
      console.log(response);

    } catch (error) {
      const msg = error?.message || "Something went wrong";
      console.error(msg)

      navigate("/login")


    }
  }

  // useEffect(() => {
  //   if (!user) {
  //     console.log('user ', user)
  //     fetchUser();
  //   }
  // }, []);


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