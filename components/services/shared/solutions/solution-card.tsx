"use client";

import { SolutionCardProps } from "@/utils/types";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["700"],
});

const SolutionCard = ({ title, description, icon }: SolutionCardProps) => {
  return (
    <motion.div
      className={`bg-white ${interSans.className} grow items-center flex flex-col border w-full sm:max-w-sm rounded-[20px] border-black/10 py-8 md:py-11 px-4`}
      whileHover={{ 
        y: -8, 
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        transition: { duration: 0.3 }
      }}
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
        className="w-20 h-20 md:w-[110px] md:h-[110px]"
      >
        <Image src={icon} alt={title} width={110} height={110} className="w-full h-full" />
      </motion.div>
      <p className={`text-lg md:text-[22px] font-bold text-black mt-4 md:mt-5.5 text-center`}>
        {title}
      </p>
      <p className="text-sm md:text-base text-[#161C2D] text-center max-w-2xs mt-2">
        {description}
      </p>
    </motion.div>
  );
};

export default SolutionCard;
