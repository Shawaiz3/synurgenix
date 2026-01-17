"use client";

import { WhyUsCardProps } from "@/utils/types";
import { Inter } from "next/font/google";
import Image from "next/image";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["600", "400"],
});

const WhyUsCard = ({ icon, description, title }: WhyUsCardProps) => {
  return (
    <motion.div
      className="rounded-2xl border p-4 md:p-6 bg-white/20 border-white/[0.12] w-full"
      whileHover={{ 
        scale: 1.03, 
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
        transition: { duration: 0.3 }
      }}
    >
      <motion.div
        whileHover={{ rotate: 5, scale: 1.1 }}
        transition={{ duration: 0.3 }}
        className="w-10 h-10 md:w-14 md:h-14"
      >
        <Image src={icon} alt="icon" width={56} height={56} className="w-full h-full" />
      </motion.div>
      <h3 
        className={`text-white mt-3 md:mt-4 mb-3 md:mb-6 ${interSans.className} text-lg md:text-2xl font-semibold leading-tight md:leading-8`}
      >
        {title}
      </h3>
      <p 
        className={`${interSans.className} text-sm md:text-lg leading-5 md:leading-[26px] text-[#D1D1D1]`}
      >
        {description}
      </p>
    </motion.div>
  );
};

export default WhyUsCard;
