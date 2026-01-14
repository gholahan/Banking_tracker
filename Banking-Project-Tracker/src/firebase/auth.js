import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth"
import { auth } from "./firebase" // form firebase app

export const signUpWithEmail = (email, password) => {
    return createUserWithEmailAndPassword(auth,email,password)
}

export const logInWithEmail = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password)
}

export const logout = () => {
  return signOut(auth)
}
