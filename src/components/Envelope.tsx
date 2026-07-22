"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Monogram from "./Monogram";
import Petals from "./Petals";
import { wedding } from "@/data/wedding";

interface EnvelopeProps {
  onOpen: () => void;
}

export default function Envelope({ onOpen }: EnvelopeProps) {
  const [stage, setStage] = useState<"closed" | "breaking" | "opening" | "sliding">("closed");

  const handleSealClick = () => {
    if (stage !== "closed") return;
    setStage("breaking");
    setTimeout(() => setStage("opening"), 500);
    setTimeout(() => setStage("sliding"), 1300);
    setTimeout(() => onOpen(), 2200);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden kraft-texture flex items-center justify-center px-4">
      <Petals count={10} />

      <motion.div
        className="relative w-full max-w-md aspect-[3/4] sm:aspect-[4/5]"
        animate={stage === "sliding" ? { y: "-120vh", opacity: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      >
        {/* Envelope body */}
        <div className="absolute inset-0 rounded-sm bg-[#c99a63] shadow-soft border border-[#8a6339]/40">
          <div className="absolute inset-0 kraft-texture rounded-sm opacity-90" />

          {/* Envelope flap (top triangle) */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-[38%] origin-top"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              backgroundColor: "#b2824e",
              transformStyle: "preserve-3d",
            }}
            animate={stage === "opening" || stage === "sliding" ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 kraft-texture opacity-80" />
          </motion.div>

          {/* Invitation card peeking out */}
          <motion.div
            className="absolute left-1/2 top-[18%] -translate-x-1/2 w-[78%] h-[64%] bg-ivory rounded-sm shadow-lg border border-gold/30 flex flex-col items-center justify-center px-6 text-center"
            initial={{ y: 40, opacity: 0 }}
            animate={
              stage === "opening" || stage === "sliding"
                ? { y: -30, opacity: 1 }
                : { y: 40, opacity: 0 }
            }
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          >
            <Monogram className="w-14 h-14 text-mocha mb-3" />
            <p className="font-heading text-mocha text-lg tracking-wide">
              {wedding.groom.firstName} &amp; {wedding.bride.firstName}
            </p>
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-taupe mt-2">
              {wedding.displayDate}
            </p>
          </motion.div>

          {/* Center content when closed */}
          <AnimatePresence>
            {stage === "closed" && (
              <motion.div
                className="absolute inset-x-0 bottom-[14%] flex flex-col items-center text-center px-6"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-heading text-ivory text-2xl tracking-wide drop-shadow-sm">
                  You are Invited
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Wax seal */}
          <AnimatePresence>
            {(stage === "closed" || stage === "breaking") && (
              <motion.button
                type="button"
                onClick={handleSealClick}
                aria-label="Click the wax seal to open your wedding invitation"
                className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 z-20 w-20 h-20 rounded-full bg-mocha shadow-lg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-[#c99a63]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                animate={
                  stage === "breaking"
                    ? { scale: [1, 1.15, 0], rotate: [0, -8, 15], opacity: [1, 1, 0] }
                    : { scale: [1, 1.03, 1] }
                }
                transition={
                  stage === "breaking"
                    ? { duration: 0.5, ease: "easeInOut" }
                    : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <span className="font-script text-ivory text-2xl">CS</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <AnimatePresence>
        {stage === "closed" && (
          <motion.p
            className="absolute bottom-10 font-body text-xs tracking-[0.3em] uppercase text-ivory/80"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            exit={{ opacity: 0 }}
          >
            Click the wax seal
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
