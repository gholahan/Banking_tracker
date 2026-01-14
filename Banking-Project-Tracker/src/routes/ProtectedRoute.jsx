import Spinner from '@/components/Spinner'
import { AuthContext  } from '@/Context/AuthContext'
import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
 const {currentUser,loading} = useContext(AuthContext)
if (loading) return <Spinner loading={loading} />;

if(!currentUser) {
   return <Navigate to="/welcome" replace/>
}

 return <Outlet/>
}

export default ProtectedRoute