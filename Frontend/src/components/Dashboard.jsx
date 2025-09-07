import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { Outlet, useParams } from 'react-router-dom'
import axios from 'axios'

const Dashboard = () => {
  const [User, setUser] = useState(null)
  const { id } = useParams()   // ✅ destructure id

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/auth/userprofile/${id}`)
        console.log(response.data)
        setUser(response.data)
      } catch (error) {
        console.error("Error fetching user:", error)
      }
    }
    fetchUser()
  }, [id])

  return (
    <div className='h-full flex gap-4 w-full bg-zinc-900'>
      <Sidebar />
      <div className='h-full w-[79vw]'>
        <Navbar user={User} />
        <div className='h-[87vh] rounded-lg  w-full mt-3 bg-zinc-800'>
              <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
