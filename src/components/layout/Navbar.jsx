import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { getUser } from "../../store/actions/authActions"

import { logoutUser } from "../../store/actions/authActions"

const Navbar = () => {

  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      const resposne = await dispatch(logoutUser()).unwrap();
      navigate("/login");
    } catch (error) {
      console.error(error)
    }
  }

  const fetchUser = async () => {
    try {
      const response = await dispatch(getUser()).unwrap();
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    if (!user) {
      fetchUser();
    }
  }, []);

  return (
    <div className="navbar bg-base-300 ">
      <div className="flex-1 ">
        <Link to="/feed" className="btn btn-ghost text-xl ">👨💻 Dev-Tinder</Link>
      </div>
      <div className="flex gap-2 mx-5">
        {user && <div className="dropdown dropdown-end">
          {user?.firstName && <span className="mr-2">{user?.firstName.charAt(0).toUpperCase() + user?.firstName.slice(1)}</span>}
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src={user.photoUrl || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} />
            </div>

          </div>

          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li>
              <Link to="/profile" className="justify-between">
                Profile
                <span className="badge">New</span>
              </Link>
            </li>
            <li><Link to="/connections">Connections</Link></li>
            <li><Link to="/requests">Requests</Link></li>
            <li><a onClick={handleLogout}>Logout</a></li>
          </ul>
        </div>}
      </div>
    </div>)
}

export default Navbar