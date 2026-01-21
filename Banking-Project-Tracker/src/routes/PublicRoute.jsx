import { Navigate, Outlet } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '@/context/AuthContext'

const PublicRoute = () => {
  const { currentUser, loading } = useContext(AuthContext)

  if(currentUser){
   return <Navigate to="/" replace/>
}
  return <Outlet />
}

export default PublicRoute
