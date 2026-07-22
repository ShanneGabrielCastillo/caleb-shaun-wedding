"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import Monogram from "./Monogram";
import { wedding } from "@/data/wedding";

export default function ThankYou() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="thank-you" className="relative py-28 px-4 kraft-texture overflow-hidden">
      <div className="max-w-2xl mx-auto text-center relative">
        <motion.div
          className="w-full aspect-[16/10] rounded-sm overflow-hidden shadow-soft mb-10 border border-ivory/20"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {imgError ? (
            <div className="w-full h-full bg-mocha/20 flex items-center justify-center">
              <ImageOff className="text-ivory/70" size={40} aria-hidden="true" />
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/images/gallery/photo-1.jpg"
              alt={`${wedding.groom.fullName} and ${wedding.bride.fullName} engagement photo`}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <Monogram className="w-14 h-14 mx-auto text-ivory mb-6" goldFoil />
          <h2 className="font-script text-5xl text-ivory">
            {wedding.groom.firstName} &amp; {wedding.bride.firstName}
          </h2>
          <p className="font-body text-ivory/80 text-sm leading-relaxed max-w-md mx-auto mt-6">
            {wedding.thankYouMessage}
          </p>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-ivory/60 mt-10">
            {wedding.hashtag}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
