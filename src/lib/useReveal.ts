import { useEffect, useRef, useState } from 'react'

/**
 * Revela um elemento quando ele entra na tela.
 * O HTML pré-renderizado nasce visível: só escondemos depois de o JS carregar,
 * e apenas se o elemento ainda não apareceu e o visitante aceita animações.
 */
export function useReveal<T extends Element>() {
  const ref = useRef<T>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < innerHeight) return

    setHidden(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setHidden(false)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, hidden }
}
