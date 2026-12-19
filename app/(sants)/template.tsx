"use client";

import { MotionConfig, motion } from "motion/react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="page-entry"
        initial={{ y: 6 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.36 }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
