import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ScrollToTop from "./ScrollToTop";

export default function RouteTransition({ children }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial={{opacity:0,y:15}} animate={{opacity:1,y:0,transition:{duration:.35}}} exit={{opacity:0,y:-10,transition:{duration:.25}}}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

