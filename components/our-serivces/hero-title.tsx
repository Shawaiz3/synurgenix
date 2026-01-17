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
const OurServicesHeroTitle = () => {
  return (
    <div className="pt-12 md:pt-24">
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
        className={`text-4xl leading-tight md:text-[90px] text-center uppercase ${antonSans.className} max-w-lg md:max-w-[501px] mx-auto text-white tracking-[3px] md:leading-[120px]`}
      >
        Our <span className="text-[#FF8157]">services</span>
      </motion.p>
      <p
        className={`text-white text-center text-base md:text-[28px] max-w-xs md:max-w-[882px] ${interSans.className} leading-6 md:leading-[40px] mx-auto`}
      >
        Synurgenix offers a comprehensive portfolio of managed IT services
        designed to meet the diverse needs of modern international businesses
      </p>
    </div>
  );
};

export default OurServicesHeroTitle;
