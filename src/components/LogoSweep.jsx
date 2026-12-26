import { motion } from 'framer-motion'
import green from '../assets/logo-green.webp'
import red from '../assets/logo-red.webp'

const ease = [0.65, 0, 0.35, 1]

// Green sweeps in from the bottom left, then red from the top left.
// speed > 1 plays it faster.
export default function LogoSweep({ speed = 1 }) {
  return (
    <div className="intro-logo">
      <motion.img
        src={green}
        alt=""
        initial={{ clipPath: 'polygon(0% 0%, 0% 0%, -100% 100%, -100% 100%)' }}
        animate={{ clipPath: 'polygon(0% 0%, 200% 0%, 100% 100%, -100% 100%)' }}
        transition={{ duration: 1.1 / speed, delay: 0.1 / speed, ease }}
      />
      <motion.img
        src={red}
        alt=""
        initial={{ clipPath: 'polygon(-100% 0%, -100% 0%, 0% 100%, 0% 100%)' }}
        animate={{ clipPath: 'polygon(-100% 0%, 100% 0%, 200% 100%, 0% 100%)' }}
        transition={{ duration: 1.1 / speed, delay: 0.7 / speed, ease }}
      />
    </div>
  )
}
