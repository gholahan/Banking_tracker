import { Navigate, Outlet } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '@/context/AuthContext'
import Spinner from '@/Components/Spinner'

const PublicRoute = () => {
  const { currentUser, loading } = useContext(AuthContext)
  if (loading) return <Spinner loading={loading}/>
  if(currentUser){
   return <Navigate to="/" replace/>
}
  return <Outlet />
}

export default PublicRoute
