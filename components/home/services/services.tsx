"use client";

import { Anton, Inter } from "next/font/google";
import ServicesList from "./servicesList";
import { motion } from "motion/react";
import Link from "next/link";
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

const Services = () => {
  return (
    <section
      className=" py-12 md:py-24 bg-no-repeat bg-cover bg-center min-h-[850px] md:min-h-[1060px] px-6 md:px-0"
      style={{ backgroundImage: 'url("/services bg.webp")' }}
    >
      <motion.div
        className="flex items-center flex-col text-center md:mb-15 mb-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Our Services Label */}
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
            color: '#FFFFFF',
            marginBottom: '32px',
          }}
        >
          Our Services
        </motion.div>

        {/* Our Core Services Heading */}
        <motion.h2
          className="uppercase"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: 'clamp(36px, 8vw, 72px)',
            fontWeight: 400,
            lineHeight: '1.14',
            letterSpacing: '2px',
            color: '#FFFFFF',
            marginBottom: '16px',
          }}
        >
          Our Core Services
        </motion.h2>

        <motion.p
          className={`text-base md:text-xl text-white/70 text-center max-w-xs md:max-w-xl ${interSans.className}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Synurgenix offers a comprehensive portfolio of managed IT services
          designed to meet the diverse needs of modern international businesses.
        </motion.p>
      </motion.div>
      <ServicesList />
    </section>
  );
};

export default Services;
