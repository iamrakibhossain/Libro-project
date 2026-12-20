import { useState } from 'react'

// existing data/books.js e je gradient style gula ache, shei theke kicu preset
// - free text gradient class lekha jhamela, tai swatch pick kore dewa
export const GRADIENT_PRESETS = [
  { label: 'Midnight', value: 'from-[#0f172a] via-[#1e293b] to-[#0f172a]' },
  { label: 'Ocean', value: 'from-[#0c4a6e] via-[#0369a1] to-[#082f49]' },
  { label: 'Crimson', value: 'from-[#0f172a] via-[#331010] to-[#0f172a]' },
  { label: 'Indigo', value: 'from-[#1e1b4b] via-[#312e81] to-[#1e1b4b]' },
  { label: 'Forest', value: 'from-[#14532d] via-[#166534] to-[#052e16]' },
  { label: 'Slate', value: 'from-[#292524] via-[#44403c] to-[#1c1917]' },
  { label: 'Rose', value: 'from-[#831843] via-[#9d174d] to-[#500724]' },
  { label: 'Amber', value: 'from-[#3b1d0b] via-[#713f12] to-[#1c1005]' },
]

const emptyForm = {
  title: '',
  author: '',
  category: '',
  isbn: '',
  coverUrl: '',
  description: '',
  totalCopies: 1,
  availableCopies: 1,
  publishedYear: new Date().getFullYear(),
  isNew: false,
  gradient: GRADIENT_PRESETS[0].value,
}

function BookFormModal({ initialBook, onSave, onClose, saving }) {
  const [form, setForm] = useState(
    initialBook
      ? { ...emptyForm, ...initialBook }
      : emptyForm
  )

  const isEdit = Boolean(initialBook)

  const handleChange = (field) => (e) => {
    const value =
      e.target.type === 'checkbox'
        ? e.target.checked
        : e.target.type === 'number'
        ? Number(e.target.value)
        : e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
  }

  return (
    <div className="fixed inset-0 z-100 bg-ink/40 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg bg-cream rounded-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-medium text-2xl">
            {isEdit ? 'Edit Book' : 'Add New Book'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            data-cursor="click"
            className="text-muted text-sm"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">Title</label>
              <input required value={form.title} onChange={handleChange('title')}
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none" />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">Author</label>
              <input required value={form.author} onChange={handleChange('author')}
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none" />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">Category</label>
              <input required value={form.category} onChange={handleChange('category')}
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none" />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">ISBN</label>
              <input value={form.isbn} onChange={handleChange('isbn')}
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none" />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">Published Year</label>
              <input type="number" value={form.publishedYear} onChange={handleChange('publishedYear')}
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none" />
            </div>

            <div className="col-span-2">
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">Cover Image URL</label>
              <input value={form.coverUrl} onChange={handleChange('coverUrl')} placeholder="https://..."
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none" />
            </div>

            <div className="col-span-2">
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">Description</label>
              <textarea rows={3} value={form.description} onChange={handleChange('description')}
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none resize-none" />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">Total Copies</label>
              <input type="number" min={0} value={form.totalCopies} onChange={handleChange('totalCopies')}
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none" />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wide text-muted mb-1.5">Available Copies</label>
              <input type="number" min={0} value={form.availableCopies} onChange={handleChange('availableCopies')}
                className="w-full border border-cream-border rounded-lg px-3 py-2 text-sm bg-cream-alt2 outline-none" />
            </div>

            <div className="col-span-2">
              <label className="block text-xs uppercase tracking-wide text-muted mb-2">Cover Gradient (fallback)</label>
              <div className="flex flex-wrap gap-2">
                {GRADIENT_PRESETS.map((g) => (
                  <button
                    key={g.label}
                    type="button"
                    data-cursor="click"
                    onClick={() => setForm((prev) => ({ ...prev, gradient: g.value }))}
                    className={`h-8 w-8 rounded-full bg-linear-to-br ${g.value} ring-offset-2 ${
                      form.gradient === g.value ? 'ring-2 ring-ink' : ''
                    }`}
                    title={g.label}
                  />
                ))}
              </div>
            </div>

            <label className="col-span-2 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isNew} onChange={handleChange('isNew')} />
              Mark as "New"
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            data-cursor="click"
            className="w-full bg-ink text-cream px-6 py-3 rounded-lg text-sm disabled:opacity-50 mt-2"
          >
            {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Book'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookFormModal
