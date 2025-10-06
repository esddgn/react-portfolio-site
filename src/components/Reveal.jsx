import React from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'

export default function Reveal({ children, delay=0, y=24 }){
  const ref = React.useRef(null)
  const isInView = useInView(ref, { margin: '-10% 0px -10% 0px', once: true })
  const controls = useAnimation()

  React.useEffect(()=>{
    if(isInView) controls.start('show')
  }, [isInView])

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: .7, delay } }
      }}
    >
      {children}
    </motion.div>
  )
}
