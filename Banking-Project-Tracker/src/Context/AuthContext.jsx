import { createContext, useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, db } from '@/firebase/firebase'
import { doc, getDoc } from 'firebase/firestore'
import Spinner from '@/Components/Spinner'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [userName, setUserName] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => { 
      setCurrentUser(user);
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid))
        if (userDoc.exists()) {
          setUserName(userDoc.data().fullname)
        }
      } else {
        setUserName(null)
      }
      setLoading(false)
      
    })

    return unsubscribe
  }, [])

  return (
    <AuthContext.Provider value={{ currentUser, userName }}>
      {loading ? (<Spinner/>):(children)}
    </AuthContext.Provider>
  )
}

export default AuthProvider
