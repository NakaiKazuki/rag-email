import Image from 'next/image';
import {useEffect, useRef} from 'react';
import {MoreVertical, Pencil, Pin, Shapes, Trash2} from 'lucide-react';
import {cn} from '@/lib/utils';
import type { Notebook } from '@/components/notebooks';
const menuItemClass =
  'flex w-full items-center gap-3 whitespace-nowrap px-[18px] py-[9px] text-left text-sm transition-colors hover:bg-accent [&_svg]:size-[17px] [&_svg]:shrink-0'

function NotebookCard({
  notebook,
  menuOpen,
  onMenuToggle,
  onEdit,
  onCollection,
  onPin,
  onDelete
}: {
  notebook: Notebook
  menuOpen: boolean
  onMenuToggle: () => void
  onEdit: () => void
  onCollection: () => void
  onPin: () => void
  onDelete: () => void
}) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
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
    <article className="relative h-46.25 w-68 rounded-10 bg-card max-[620px]:h-42.5 max-[370px]:w-full max-[620px]:w-[calc(50%-5px)] max-[620px]:rounded-[28px]">
      <div className="flex size-full flex-col justify-between rounded-[inherit] px-8 py-8.5 text-left max-[620px]:px-5 max-[620px]:py-6">
        <div className="flex items-center gap-2">
          <Image
            alt=""
            width={36}
            height={36}
            src={`https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${notebook.icon}.svg`}
          />
          {notebook.pinned && <Pin size={15} className="text-primary" />}
        </div>

        <div className="flex w-full min-w-0 flex-col">
          <h2 className="mb-1 block truncate font-medium text-xl max-[620px]:text-base">
            {notebook.title}
          </h2>
          <p className="whitespace-nowrap text-muted-foreground text-sm max-[620px]:text-xs">
            {notebook.date} · {notebook.sources}個のソース
          </p>
        </div>
      </div>

      <div ref={menuRef}>
        <button
          type="button"
          aria-label={`${notebook.title}のメニュー`}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          onClick={onMenuToggle}
          className="absolute top-6.25 right-6 z-1 grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <MoreVertical size={18} />
        </button>

        {menuOpen && (
          <div
            role="menu"
            className="absolute top-15.25 right-4 z-1.25 w-51.25 rounded-5 border border-border bg-popover bg-white py-2 shadow-lg"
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

            <button
              role="menuitem"
              type="button"
              onClick={onCollection}
              className={menuItemClass}
            >
              <Shapes />
              コレクションに追加
            </button>

            <button
              role="menuitem"
              type="button"
              onClick={onPin}
              className={menuItemClass}
            >
              <Pin />
              {notebook.pinned ? '固定を解除' : '上部に固定'}
            </button>

            <div className="my-1 border-border border-t" />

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
export default NotebookCard;