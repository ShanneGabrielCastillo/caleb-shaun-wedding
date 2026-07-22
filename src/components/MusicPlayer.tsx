"use client";

import { motion } from "framer-motion";
import { Music, Pause, Volume2, VolumeX } from "lucide-react";
import { useBackgroundMusic } from "@/hooks/useBackgroundMusic";
import { useEffect } from "react";

interface MusicPlayerProps {
  autoStart?: boolean;
}

export default function MusicPlayer({ autoStart = false }: MusicPlayerProps) {
  const { isPlaying, isMuted, play, toggle, toggleMute } = useBackgroundMusic("/music/song.mp3");

  useEffect(() => {
    if (autoStart) {
      play();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
    >
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute background music" : "Mute background music"}
        className="w-10 h-10 rounded-full bg-ivory/90 backdrop-blur border border-taupe/40 shadow-soft flex items-center justify-center text-mocha hover:bg-ivory transition-colors"
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        className="w-12 h-12 rounded-full bg-mocha shadow-soft flex items-center justify-center text-ivory hover:bg-mocha/90 transition-colors"
      >
        <motion.span
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 6, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
          className="flex items-center justify-center"
        >
          {isPlaying ? <Pause size={18} /> : <Music size={18} />}
        </motion.span>
      </button>
    </motion.div>
  );
}
