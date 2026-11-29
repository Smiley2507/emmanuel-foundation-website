'use client'

import { motion, useReducedMotion, type TargetAndTransition, type Variants } from 'framer-motion'
import { ReactNode } from 'react'
import { fadeUp } from '@/lib/animations'

interface Props {
  children: ReactNode
  variants?: Variants
  className?: string
  delay?: number
}

export function AnimateOnScroll({ children, variants = fadeUp, className = '', delay = 0 }: Props) {
  const shouldReduce = useReducedMotion()

  if (shouldReduce) return <div className={className}>{children}</div>

  // Variants from src/lib/animations.ts are plain objects, never resolver functions
  const visible = variants.visible as TargetAndTransition

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={{
        ...variants,
        visible: {
          ...visible,
          transition: {
            ...visible.transition,
            delay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
