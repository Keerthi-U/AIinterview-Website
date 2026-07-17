import { useEffect, useRef, useState } from 'react'

/**
 * Reveal-on-scroll hook using IntersectionObserver.
 * Attach the returned `ref` to any element and add the base class
 * ('reveal' / 'reveal-left' / 'reveal-right'); the hook toggles `.active`.
 */
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px', ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}
