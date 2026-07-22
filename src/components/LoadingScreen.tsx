"use client";

import { motion, AnimatePresence } from "framer-motion";
import Monogram from "./Monogram";

interface LoadingScreenProps {
  show: boolean;
}

export default function LoadingScreen({ show }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Monogram className="w-20 h-20 text-mocha" />
          </motion.div>
          <motion.p
            className="mt-6 font-heading tracking-[0.3em] text-xs uppercase text-taupe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Preparing your invitation
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
