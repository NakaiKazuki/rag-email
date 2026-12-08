'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import {
  Check,
  ListFilter,
  MoreVertical,
  Pencil,
  Pin,
  Plus,
  Shapes,
  Trash2,
  X
} from 'lucide-react'

import NotebookCard from '@/components/parts/card'

export interface Notebook  {
  id: number
  icon: string
  title: string
  date: string
  sources: number
  pinned: boolean
  collection?: string
}

const initialNotebooks: Notebook[] = [
  {
    id: 1,
    icon: '1f469-200d-1f4bb',
    title: 'Kazuki Nakai Career Notes',
    date: '2026/06/14',
    sources: 1,
    pinned: false
  },
  {
    id: 2,
    icon: '1f4c8',
    title: 'Historical Research and Analysis',
    date: '2026/06/24',
    sources: 1,
    pinned: false
  },
  {
    id: 3,
    icon: '1f4c8',
    title: 'Statistical Trends in Japan',
    date: '2026/06/30',
    sources: 1,
    pinned: false
  }
]


type Dialog =
  | { type: 'edit'; id: number }
  | { type: 'collection'; id: number }
  | { type: 'create' }
  | null

export function Notebooks() {
  const [notebooks, setNotebooks] = useState(initialNotebooks)
  const [openMenu, setOpenMenu] = useState<number | null>(null)
  const [dialog, setDialog] = useState<Dialog>(null)
  const [filter, setFilter] = useState('newest')
  const [title, setTitle] = useState('')
  const [collection, setCollection] = useState('仕事')
  const [collections] = useState(['仕事', '学習', '個人'])

  const sortedNotebooks = [...notebooks].sort((a, b) => {
    if (filter === 'pinned') {
      return Number(b.pinned) - Number(a.pinned)
    }

    const dateA = new Date(a.date.replaceAll('/', '-')).getTime()
    const dateB = new Date(b.date.replaceAll('/', '-')).getTime()

    return filter === 'oldest' ? dateA - dateB : dateB - dateA
  })

  const selectedNotebook =
    dialog && 'id' in dialog
      ? notebooks.find((n) => n.id === dialog.id)
      : undefined

  const closeDialog = () => {
    setDialog(null)
    setTitle('')
  }

  const openEdit = (notebook: Notebook) => {
    setTitle(notebook.title)
    setDialog({ type: 'edit', id: notebook.id })
    setOpenMenu(null)
  }

  const saveTitle = () => {
    if (dialog?.type !== 'edit' || !title.trim()) return

    setNotebooks((prev) =>
      prev.map((n) => (n.id === dialog.id ? { ...n, title: title.trim() } : n))
    )
    closeDialog()
  }

  const createNotebook = () => {
    if (!title.trim()) return

    const now = new Date()
    const date = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0')
    ].join('/')

    setNotebooks((prev) => [
      {
        id: Math.max(0, ...prev.map((n) => n.id)) + 1,
        icon: '1f4d3',
        title: title.trim(),
        date,
        sources: 0,
        pinned: false
      },
      ...prev
    ])

    closeDialog()
  }

  const saveCollection = () => {
    if (dialog?.type !== 'collection') return

    setNotebooks((prev) =>
      prev.map((n) => (n.id === dialog.id ? { ...n, collection } : n))
    )
    closeDialog()
  }

  const deleteNotebook = (id: number) => {
    if (!window.confirm('このノートブックを削除しますか？')) return

    setNotebooks((prev) => prev.filter((n) => n.id !== id))
    setOpenMenu(null)
  }

  const togglePin = (id: number) => {
    setNotebooks((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    )
    setOpenMenu(null)
  }

  const handleMenuToggle = (id: number) => {
    setOpenMenu((prev) => (prev === id ? null : id))
  }

  return (
    <main className="min-h-screen px-3.25 py-6 font-sans max-[620px]:px-3.5 max-[620px]:py-5">
      <section aria-labelledby="page-title">
        <header className="mb-4 flex items-center justify-between gap-4 max-[620px]:items-start">
          <div className="flex min-w-0 items-center gap-3.5 max-[620px]:gap-2">
            <h1
              className="whitespace-nowrap font-medium text-2xl leading-[1.3] max-[620px]:text-[19px]"
              id="page-title"
            >
              最近のノートブック
            </h1>

            <select
              aria-label="ノートブックの並び替え"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="max-w-27.5 rounded-lg bg-transparent px-1 py-2 text-muted-foreground text-sm outline-none hover:bg-accent"
            >
              <option value="newest">新しい順</option>
              <option value="oldest">古い順</option>
              <option value="pinned">固定優先</option>
            </select>
            <ListFilter size={17} className="text-muted-foreground" />
          </div>

          <button
            type="button"
            onClick={() => {
              setTitle('')
              setDialog({ type: 'create' })
            }}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-5.5 bg-primary px-3.25 py-2 font-medium text-primary-foreground hover:opacity-90 max-[620px]:px-2.5 max-[620px]:text-xs"
          >
            <Plus size={20} />
            新しいノートブック
          </button>
        </header>

        <div className="flex flex-wrap items-start gap-2 max-[620px]:gap-2.5">
          {sortedNotebooks.map((notebook) => (
            <NotebookCard
              key={notebook.id}
              notebook={notebook}
              menuOpen={openMenu === notebook.id}
              onMenuToggle={() => handleMenuToggle(notebook.id)}
              onEdit={() => openEdit(notebook)}
              onCollection={() => {
                setCollection(notebook.collection || collections[0])
                setDialog({ type: 'collection', id: notebook.id })
                setOpenMenu(null)
              }}
              onPin={() => togglePin(notebook.id)}
              onDelete={() => deleteNotebook(notebook.id)}
            />
          ))}
        </div>
      </section>

      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            className="w-full max-w-100 rounded-2xl border border-border bg-card bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 id="dialog-title" className="font-semibold text-lg">
                {dialog.type === 'edit'
                  ? 'タイトルを編集'
                  : dialog.type === 'collection'
                    ? 'コレクションに追加'
                    : '新しいノートブック'}
              </h2>
              <button
                type="button"
                onClick={closeDialog}
                aria-label="閉じる"
                className="rounded-full p-2 hover:bg-accent"
              >
                <X size={18} />
              </button>
            </div>

            {dialog.type === 'collection' ? (
              <>
                <label className="mb-2 block text-sm" htmlFor="collection">
                  コレクション
                </label>
                <select
                  id="collection"
                  value={collection}
                  onChange={(e) => setCollection(e.target.value)}
                  className="mb-5 w-full rounded-lg border border-input bg-background p-3"
                >
                  {collections.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={saveCollection}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary p-3 text-primary-foreground hover:opacity-90"
                >
                  <Check size={17} />
                  保存
                </button>
              </>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (dialog.type === 'edit') saveTitle()
                  else createNotebook()
                }}
              >
                <label className="mb-2 block text-sm" htmlFor="notebook-title">
                  ノートブック名
                </label>
                <input
                  id="notebook-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                  placeholder="ノートブック名を入力"
                  className="mb-5 w-full rounded-lg border border-input bg-background p-3 outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  type="submit"
                  disabled={!title.trim()}
                  className="w-full rounded-lg bg-primary p-3 text-primary-foreground hover:opacity-90 disabled:opacity-50"
                >
                  保存
                </button>
              </form>
            )}

            {dialog.type === 'collection' && selectedNotebook?.collection && (
              <p className="mt-3 text-muted-foreground text-xs">
                現在のコレクション: {selectedNotebook.collection}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

export default Notebooks
