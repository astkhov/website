import { useEffect, useRef } from 'react'

interface Props {
  src: string
  alt: string
  onStep: (step: number) => void
  onClose: () => void
}

/** Full-screen image viewer. The native modal dialog handles focus and the Escape key. */
export function Lightbox({ src, alt, onStep, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    ref.current?.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Просмотр"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') onStep(-1)
        if (e.key === 'ArrowRight') onStep(1)
      }}
    >
      <img src={src} alt={alt} />
      <button type="button" className="lightbox__close" aria-label="Закрыть" onClick={onClose}>
        ×
      </button>
      <button type="button" className="lightbox__prev" aria-label="Назад" onClick={() => onStep(-1)}>
        ‹
      </button>
      <button type="button" className="lightbox__next" aria-label="Вперед" onClick={() => onStep(1)}>
        ›
      </button>
    </dialog>
  )
}
