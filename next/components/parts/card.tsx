import { useEffect, useRef } from 'react'
import type { ComponentProps } from 'react'
import {
  MoreVertical,
  Pencil,
  Shapes,
  Trash2
} from 'lucide-react'

import { cn } from '@/lib/utils'
import type { Notebook } from '@/components/notebooks'

const menuItemClass =
  'flex w-full items-center gap-3 whitespace-nowrap px-[18px] py-[9px] text-left text-sm transition-colors hover:bg-accent [&_svg]:size-[17px] [&_svg]:shrink-0'

interface NotebookCardProps extends ComponentProps<'article'> {
  notebook: Notebook
  menuOpen: boolean
  onMenuToggle: () => void
  onEdit: () => void
  onDelete: () => void
}

function NotebookCard({
  notebook,
  menuOpen,
  onMenuToggle,
  onEdit,
  onDelete,
  ...props
}: NotebookCardProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        onMenuToggle()
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onMenuToggle()
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen, onMenuToggle])

  return (
    <article
      {...props}
      className={cn(
        'relative h-46.25 w-68 rounded-2xl border-2 border-zinc-900 bg-card',
        'max-[620px]:h-42.5 max-[620px]:w-[calc(50%-5px)] max-[620px]:rounded-[28px]',
        'max-[370px]:w-full',
        props.className
      )}
    >
      {/* カード内容 */}
      <div className="flex size-full flex-col rounded-[inherit] px-8 pb-6 text-left max-[620px]:px-5 max-[620px]:py-5">

        {/* 上段：メニュー用の余白 */}
        <div className="mb-8 h-9" />

        {/* 下段：ノートブック情報 */}
        <div className="flex w-full min-w-0 flex-col">
          <h2 className="mb-1 block truncate font-medium text-xl max-[620px]:text-base">
            {notebook.title}
          </h2>

          <p className="whitespace-nowrap text-muted-foreground text-sm max-[620px]:text-xs">
            {notebook.date} · {notebook.sources}個のソース
          </p>
        </div>
      </div>

      {/* メニュー */}
      <div ref={menuRef}>
        <button
          type="button"
          aria-label={`${notebook.title}のメニュー`}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          onClick={onMenuToggle}
          className="absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <MoreVertical size={18} />
        </button>

        {menuOpen && (
          <div
            role="menu"
            className="absolute top-14 right-4 z-20 w-51.25 rounded-2xl border border-border bg-white py-2 shadow-lg"
          >
            <button
              role="menuitem"
              type="button"
              onClick={onEdit}
              className={menuItemClass}
            >
              <Pencil />
              タイトルを編集
            </button>

            <div className="my-1 border-t border-border" />

            <button
              role="menuitem"
              type="button"
              onClick={onDelete}
              className={cn(
                menuItemClass,
                'text-destructive hover:bg-destructive/10'
              )}
            >
              <Trash2 />
              削除
            </button>
          </div>
        )}
      </div>
    </article>
  )
}

export default NotebookCard