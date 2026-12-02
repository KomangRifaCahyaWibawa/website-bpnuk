import { motion, useReducedMotion } from 'motion/react'

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  amount = 0.18,
  once = true,
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once, amount, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
