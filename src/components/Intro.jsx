import { useEffect } from 'react'
import { motion } from 'framer-motion'
import LogoSweep from './LogoSweep'

const SEEN = 'intro-seen'

// Play once per browser tab, and never for people who prefer reduced motion
export function shouldPlayIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem(SEEN)
  } catch {
    return true
  }
}

export default function Intro({ onDone }) {
  useEffect(() => {
    const finish = () => {
      try {
        sessionStorage.setItem(SEEN, '1')
      } catch {
        // storage blocked: the intro just plays again next time
      }
      onDone()
    }
    const timer = setTimeout(finish, 2400)
    window.addEventListener('keydown', finish)
    window.addEventListener('pointerdown', finish)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', finish)
      window.removeEventListener('pointerdown', finish)
    }
  }, [onDone])

  return (
    <motion.div
      className="intro"
      aria-hidden="true"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <LogoSweep />
    </motion.div>
  )
}
