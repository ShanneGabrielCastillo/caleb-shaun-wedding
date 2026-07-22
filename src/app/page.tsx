"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Envelope from "@/components/Envelope";
import MusicPlayer from "@/components/MusicPlayer";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import Petals from "@/components/Petals";
import InvitationCard from "@/components/InvitationCard";
import Countdown from "@/components/Countdown";
import Timeline from "@/components/Timeline";
import Venue from "@/components/Venue";
import DressCode from "@/components/DressCode";
import Gallery from "@/components/Gallery";
import RSVP from "@/components/RSVP";
import GiftNote from "@/components/GiftNote";
import SnapShare from "@/components/SnapShare";
import ThankYou from "@/components/ThankYou";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen show={loading} />
      <CustomCursor />

      {!loading && (
        <>
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div key="envelope" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                <Envelope onOpen={() => setOpened(true)} />
              </motion.div>
            ) : (
              <motion.main
                key="invitation"
                className="relative custom-cursor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              >
                <ScrollProgress />
                <MusicPlayer autoStart />
                <div className="pointer-events-none fixed inset-0 z-0">
                  <Petals count={8} />
                </div>

                <InvitationCard />
                <Countdown />
                <Timeline />
                <Venue />
                <DressCode />
                <Gallery />
                <RSVP />
                <GiftNote />
                <SnapShare />
                <ThankYou />
              </motion.main>
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
}
