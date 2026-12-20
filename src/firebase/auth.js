import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth } from './config'

// Admin login — Firebase console theke manually banano user diye login hobe,
// eikhane kono signup form nei (single admin, no self-registration)
export function loginAdmin(email, password) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function logoutAdmin() {
  return signOut(auth)
}

// AuthContext eita use kore current login state track korbe
export function watchAuthState(callback) {
  return onAuthStateChanged(auth, callback)
}
