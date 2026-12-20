import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllBooks, addBook, updateBook, deleteBook } from '../../firebase/books'
import { logoutAdmin } from '../../firebase/auth'
import { books as staticBooks } from '../../data/books'
import BookFormModal from '../../components/admin/BookFormModal'

function AdminDashboard() {
  const navigate = useNavigate()
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [saving, setSaving] = useState(false)
  const [importing, setImporting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const loadBooks = async () => {
    setLoading(true)
    const data = await getAllBooks()
    setBooks(data)
    setLoading(false)
  }

  useEffect(() => {
    loadBooks()
  }, [])

  const handleLogout = async () => {
    await logoutAdmin()
    navigate('/admin/login')
  }

  const openAddModal = () => {
    setEditingBook(null)
    setModalOpen(true)
  }

  const openEditModal = (book) => {
    setEditingBook(book)
    setModalOpen(true)
  }

  const handleSave = async (formData) => {
    setSaving(true)
    try {
      if (editingBook) {
        const { id: _id, createdAt: _createdAt, ...rest } = formData
        await updateBook(editingBook.id, rest)
      } else {
        const { id: _id, createdAt: _createdAt, ...rest } = formData
        await addBook(rest)
      }
      setModalOpen(false)
      await loadBooks()
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Ei book ta delete korte chao? Eta ar ferot ashbe na.')) return
    setDeletingId(id)
    try {
      await deleteBook(id)
      await loadBooks()
    } finally {
      setDeletingId(null)
    }
  }

  // ekbar-e static data/books.js theke shob book Firestore e push kore dey
  // shudhu tokhoni dekhabe jokhon collection ekdom khali
  const handleImportSample = async () => {
    setImporting(true)
    try {
      for (const book of staticBooks) {
        const { id: _id, ...rest } = book
        await addBook(rest)
      }
      await loadBooks()
    } finally {
      setImporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="px-6 md:px-16 pt-10 pb-24">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-heading font-medium text-3xl md:text-4xl">Admin Dashboard</h1>
            <p className="text-muted text-sm mt-1">{books.length} book(s) in library</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={openAddModal}
              data-cursor="click"
              className="bg-ink text-cream px-5 py-2.5 rounded-lg text-sm"
            >
              + Add Book
            </button>
            <button
              onClick={handleLogout}
              data-cursor="click"
              className="border border-cream-border px-5 py-2.5 rounded-lg text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-muted text-sm">Loading books...</p>
        ) : books.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted text-sm mb-4">Kono book pawa jaini Firestore e.</p>
            <button
              onClick={handleImportSample}
              disabled={importing}
              data-cursor="click"
              className="bg-ink text-cream px-6 py-3 rounded-lg text-sm disabled:opacity-50"
            >
              {importing ? 'Importing...' : `Import ${staticBooks.length} Sample Books`}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted border-b border-cream-border">
                  <th className="py-3 pr-4 font-medium">Cover</th>
                  <th className="py-3 pr-4 font-medium">Title</th>
                  <th className="py-3 pr-4 font-medium">Author</th>
                  <th className="py-3 pr-4 font-medium">Category</th>
                  <th className="py-3 pr-4 font-medium">Copies</th>
                  <th className="py-3 pr-4 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id} className="border-b border-cream-border/50">
                    <td className="py-3 pr-4">
                      <div className={`h-14 w-10 rounded bg-linear-to-br ${book.gradient} overflow-hidden`}>
                        {book.coverUrl && (
                          <img src={book.coverUrl} alt="" className="h-full w-full object-cover" />
                        )}
                      </div>
                    </td>
                    <td className="py-3 pr-4 font-medium">{book.title}</td>
                    <td className="py-3 pr-4 text-muted">{book.author}</td>
                    <td className="py-3 pr-4 text-muted">{book.category}</td>
                    <td className="py-3 pr-4 text-muted">{book.availableCopies}/{book.totalCopies}</td>
                    <td className="py-3 pr-4">
                      <div className="flex gap-3 justify-end">
                        <button
                          onClick={() => openEditModal(book)}
                          data-cursor="click"
                          className="text-ink underline underline-offset-4"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(book.id)}
                          disabled={deletingId === book.id}
                          data-cursor="click"
                          className="text-red-600 underline underline-offset-4 disabled:opacity-50"
                        >
                          {deletingId === book.id ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <BookFormModal
          initialBook={editingBook}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
          saving={saving}
        />
      )}
    </div>
  )
}

export default AdminDashboard
