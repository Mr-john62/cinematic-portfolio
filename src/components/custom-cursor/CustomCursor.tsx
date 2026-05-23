'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener('mousemove', moveCursor)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [])

  return (
    <motion.div
      animate={{
        x: position.x - 4,
        y: position.y - 4,
      }}
      transition={{
        type: 'tween',
        ease: 'linear',
        duration: 0.05,
      }}
      className='fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.9)]'
    />
  )
}