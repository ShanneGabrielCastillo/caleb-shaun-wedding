"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Instagram, Facebook, Copy, Check } from "lucide-react";
import { wedding } from "@/data/wedding";
import SectionHeading from "./SectionHeading";

function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  );
}

export default function SnapShare() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wedding.hashtag);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be unavailable */
    }
  };

  const links = [
    { icon: Instagram, href: wedding.social.instagram, label: "Instagram" },
    { icon: Facebook, href: wedding.social.facebook, label: "Facebook" },
    { icon: TikTokIcon, href: wedding.social.tiktok, label: "TikTok" },
  ];

  return (
    <section id="snap-share" className="relative py-24 px-4 bg-beige/30 text-center">
      <SectionHeading
        eyebrow="Share the Moment"
        title="Snap & Share"
        subtitle="Tag your photos with our wedding hashtag so we can relive the day through your eyes."
      />

      <motion.div
        className="flex justify-center gap-4 mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {links.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-12 h-12 rounded-full border border-taupe/30 flex items-center justify-center text-mocha hover:bg-mocha hover:text-ivory transition-colors"
          >
            <Icon size={20} />
          </a>
        ))}
      </motion.div>

      <motion.button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-mocha text-ivory font-heading text-lg tracking-wide hover:bg-mocha/90 transition-colors"
        whileTap={{ scale: 0.96 }}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
        {wedding.hashtag}
      </motion.button>
    </section>
  );
}
