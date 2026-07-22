"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";

function encode(data: Record<string, string>): string {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

export default function RSVP() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [attending, setAttending] = useState("yes");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload: Record<string, string> = { "form-name": "rsvp" };
    formData.forEach((value, key) => {
      payload[key] = value.toString();
    });

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(payload),
      });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="rsvp" className="relative py-24 px-4 bg-beige/30">
      <SectionHeading
        eyebrow="Kindly Reply"
        title="RSVP"
        subtitle="We would be delighted to have you celebrate with us. Please respond on or before November 1, 2026."
      />

      <div className="max-w-lg mx-auto bg-ivory border border-gold/30 rounded-sm shadow-soft p-8 sm:p-10 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              className="flex flex-col items-center text-center py-10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircle2 className="text-caramel" size={56} aria-hidden="true" />
              </motion.div>
              <h3 className="font-heading text-2xl text-mocha mt-6">Thank You</h3>
              <p className="font-body text-sm text-taupe mt-2">
                Your RSVP has been received. We can&apos;t wait to celebrate with you.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              name="rsvp"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-5"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <input type="hidden" name="form-name" value="rsvp" />
              <p className="hidden">
                <label>
                  Don&apos;t fill this out: <input name="bot-field" />
                </label>
              </p>

              <div>
                <label htmlFor="name" className="font-body text-xs tracking-[0.2em] uppercase text-taupe">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 w-full bg-transparent border-b border-taupe/40 focus:border-caramel outline-none py-2 font-body text-mocha placeholder:text-taupe/50"
                  placeholder="Juan Dela Cruz"
                />
              </div>

              <fieldset>
                <legend className="font-body text-xs tracking-[0.2em] uppercase text-taupe mb-2">
                  Will You Attend?
                </legend>
                <div className="flex gap-4">
                  {["yes", "no"].map((option) => (
                    <label
                      key={option}
                      className="flex-1 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="attending"
                        value={option}
                        checked={attending === option}
                        onChange={() => setAttending(option)}
                        className="peer sr-only"
                      />
                      <span className="block text-center py-2.5 rounded-full border border-taupe/40 font-body text-sm capitalize text-mocha peer-checked:bg-mocha peer-checked:text-ivory peer-checked:border-mocha transition-colors">
                        {option === "yes" ? "Joyfully Accept" : "Regretfully Decline"}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {attending === "yes" && (
                <div>
                  <label htmlFor="guests" className="font-body text-xs tracking-[0.2em] uppercase text-taupe">
                    Number of Guests
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    className="mt-2 w-full bg-transparent border-b border-taupe/40 focus:border-caramel outline-none py-2 font-body text-mocha"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label htmlFor="message" className="font-body text-xs tracking-[0.2em] uppercase text-taupe">
                  Message for the Couple
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  className="mt-2 w-full bg-transparent border-b border-taupe/40 focus:border-caramel outline-none py-2 font-body text-mocha resize-none placeholder:text-taupe/50"
                  placeholder="Share your well wishes..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3.5 rounded-full bg-mocha text-ivory font-body text-xs tracking-[0.3em] uppercase hover:bg-mocha/90 transition-colors disabled:opacity-60"
                whileTap={{ scale: 0.97 }}
              >
                {status === "submitting" ? "Sending..." : "Send RSVP"}
              </motion.button>

              {status === "error" && (
                <p className="text-xs text-center text-red-700">
                  Something went wrong. Please try again.
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
