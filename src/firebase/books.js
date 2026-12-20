import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'

const booksRef = collection(db, 'books')

// shobcheye notun book agee dekhabe
export async function getAllBooks() {
  const q = query(booksRef, orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function getBookById(id) {
  const ref = doc(db, 'books', id)
  const snapshot = await getDoc(ref)
  if (!snapshot.exists()) return null
  return { id: snapshot.id, ...snapshot.data() }
}

export function addBook(bookData) {
  return addDoc(booksRef, {
    ...bookData,
    createdAt: serverTimestamp(),
  })
}

export function updateBook(id, bookData) {
  const ref = doc(db, 'books', id)
  return updateDoc(ref, bookData)
}

export function deleteBook(id) {
  const ref = doc(db, 'books', id)
  return deleteDoc(ref)
}
