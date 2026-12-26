import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import LogoSweep from './LogoSweep'

/*
  A quick logo animation when you change page. The screen is covered while the
  old page leaves (0.3s), so the swap is hidden. It does not run on first load
  (the intro does that) or for reduced motion.
*/
export default function PageWipe() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()
  const first = useRef(true)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setRun((n) => n + 1)
  }, [pathname])

  if (!run || reduced) return null

  return (
    <motion.div
      key={run}
      className="page-wipe"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.2, times: [0, 0.15, 0.8, 1] }}
    >
      <LogoSweep speed={2.2} />
    </motion.div>
  )
}
