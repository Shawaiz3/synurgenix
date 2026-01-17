"use client";
import { Anton, Inter } from "next/font/google";
import { motion } from "motion/react";
const antonSans = Anton({
  variable: "--font-anton-sans",
  subsets: ["latin"],
  weight: ["400"],
});
const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});
const HeroTitle = () => {
  return (
    <div className="pt-6 md:pt-12">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            type: "spring",
            damping: 20,
            stiffness: 100,
            mass: 0.5,
          },
        }}
        whileHover={{
          scale: 1.02,
          textShadow: "0 4px 12px rgba(0,0,0,0.3)",
          transition: { duration: 0.3 },
        }}
        whileTap={{ scale: 0.98 }}
        className={`text-3xl leading-tight md:text-5xl text-center md:text-[75px] uppercase ${antonSans.className} max-w-lg md:max-w-7xl mx-auto text-white md:tracking-[3px] md:leading-[100px]`}
      >
        Scalable <span className="text-[#FF8157]">IT Solutions</span> for
        international business success
      </motion.p>
      <motion.p
        initial={{ opacity: 0, filter: "blur(4px)" }}
        animate={{
          opacity: 1,
          filter: "blur(0px)",
          transition: {
            duration: 0.8,
            delay: 0.3,
            ease: "easeOut",
          },
        }}
        className={`${interSans.className} text-white text-center mx-auto`}
        style={{
          fontFamily: "var(--font-inter-sans)",
          fontWeight: 400,
          fontSize: "clamp(16px, 2vw, 28px)",
          lineHeight: "clamp(24px, 3vw, 40px)",
          letterSpacing: "0px",
          maxWidth: "clamp(300px, 85vw, 926px)",
          paddingTop: "clamp(16px, 2vw, 32px)",
        }}
      >
        Empowering international businesses with seamless IT infrastructure, 24/7 global support, and expert IT resource allocation
      </motion.p>
    </div>
  );
};

export default HeroTitle;
