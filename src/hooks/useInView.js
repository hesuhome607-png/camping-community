import { useEffect, useRef, useState } from 'react'

const defaultOptions = { rootMargin: '0px 0px -10% 0px' }
const supported = typeof window !== 'undefined' && 'IntersectionObserver' in window

// 요소가 화면에 처음 들어오면 true가 된다. 지원하지 않는 브라우저는 바로 true.
export default function useInView(options = defaultOptions) {
  const ref = useRef(null)
  const [inView, setInView] = useState(!supported)

  useEffect(() => {
    const node = ref.current
    if (!node || inView) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, options)
    observer.observe(node)
    return () => observer.disconnect()
  }, [inView, options])

  return [ref, inView]
}
