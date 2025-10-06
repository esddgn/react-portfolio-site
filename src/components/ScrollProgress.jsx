import React from "react";
import { motion, useScroll } from "framer-motion";

/** Ekranın üstünde ince progress bar */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-400 origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
