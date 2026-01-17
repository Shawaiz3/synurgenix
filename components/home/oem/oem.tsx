"use client";

import { Anton, Inter } from "next/font/google";
import OemMarquee from "./oem-marquee";
import { motion } from "motion/react";
const antonSans = Anton({
  variable: "--font-anton-sans",
  subsets: ["latin"],
  weight: ["400"],
});
const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["400"],
});

const OEM = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 md:py-24 px-5">
      <motion.div
        className="flex items-center flex-col text-center mb-2 md:mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* OEM Tech IT Support Label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '16px',
            fontWeight: 600,
            lineHeight: '100%',
            letterSpacing: '0px',
            color: '#FF8157',
            marginBottom: '25px',
          }}
        >
          OEM Tech IT Support
        </motion.div>

        {/* OEM Tech IT Support Heading */}
        <motion.h2
          className="uppercase"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: 'clamp(36px, 8vw, 72px)',
            fontWeight: 400,
            lineHeight: '1.14',
            letterSpacing: '2px',
            color: '#002A68',
            marginBottom: '16px',
          }}
        >
          OEM Tech IT Support
        </motion.h2>

        <motion.p
          className={`text-base md:text-xl text-[#6D6D6D] text-center max-w-xs md:max-w-xl ${interSans.className}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          At Synurgenix, we specialize in providing comprehensive IT solutions
          tailored to your business needs
        </motion.p>
      </motion.div>
      <OemMarquee />
    </section>
  );
};

export default OEM;
