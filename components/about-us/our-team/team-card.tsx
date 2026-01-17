"use client";

import { TeamCardProps } from "@/utils/types";
import { Anton, Inter } from "next/font/google";
import Image from "next/image";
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

const TeamCard = ({ image, name, position }: TeamCardProps) => {
  return (
    <motion.div
      className="flex flex-col items-center w-full sm:w-auto"
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      <motion.div
        className="overflow-hidden rounded-lg w-full sm:w-auto"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.3 }}
      >
        <Image 
          src={image} 
          alt={name} 
          width={290} 
          height={400} 
          className="w-full sm:w-[290px] h-auto object-cover"
        />
      </motion.div>
      <h2
        className={`mt-4 md:mt-6 mb-1 md:mb-2 uppercase ${antonSans.className} text-xl md:text-[30px] text-[#22242F]`}
      >
        {name}
      </h2>
      <p className={`${interSans.className} text-sm md:text-base text-[#6d6d6d]`}>
        {position}
      </p>
    </motion.div>
  );
};

export default TeamCard;
