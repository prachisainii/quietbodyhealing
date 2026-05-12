'use client'

import { useEffect, useState } from 'react'

export function PageCurtain() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setShow(false), 1000)
    return () => window.clearTimeout(t)
  }, [])

  if (!show) return null
  return <div className="page-curtain entering" aria-hidden="true" />
}
