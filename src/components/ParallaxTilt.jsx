import React from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

export default function ParallaxTilt({ children, className='', strength=15 }){
  const ref = React.useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useTransform(y, [ -50, 0, 50 ], [ strength, 0, -strength ])
  const ry = useTransform(x, [ -50, 0, 50 ], [ -strength, 0, strength ])

  function onMove(e){
    const rect = ref.current.getBoundingClientRect()
    const px = e.clientX - rect.left - rect.width/2
    const py = e.clientY - rect.top - rect.height/2
    x.set(Math.max(-50, Math.min(50, px)))
    y.set(Math.max(-50, Math.min(50, py)))
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={()=>{ x.set(0); y.set(0) }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
