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
const HeroAboutHeading = () => {
  return (
    <div className="pt-8 md:pt-25 px-4 md:px-0">
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        className={`text-center uppercase ${antonSans.className} max-w-xs md:max-w-4xl mx-auto text-white text-3xl md:text-6xl lg:text-[90px] leading-tight md:leading-[1.2] lg:leading-[120px] tracking-[1px] md:tracking-[3px]`}
      >
        Your{" "}
        <motion.span 
          className="text-[#FF8157] inline-block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            transition: {
              delay: 0.4,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }
          }}
        >
          Global Partner
        </motion.span>{" "}
        in IT excellence
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            delay: 0.5,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        className={`pt-3 md:pt-4 text-white text-center max-w-xs md:max-w-[820px] ${interSans.className} mx-auto text-base md:text-xl lg:text-[28px] leading-6 md:leading-8 lg:leading-[40px]`}
      >
        Synurgenix is a leading global MSP providing innovative IT solutions to
        empower international businesses in the digital world.
      </motion.p>
    </div>
  );
};

export default HeroAboutHeading;
