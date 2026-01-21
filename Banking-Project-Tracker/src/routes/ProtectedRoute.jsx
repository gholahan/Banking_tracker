import { AuthContext  } from '@/Context/AuthContext'
import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
 const {currentUser} = useContext(AuthContext)

if(!currentUser) {
   return <Navigate to="/welcome" replace/>
}

 return <Outlet/>
}

export default ProtectedRoute