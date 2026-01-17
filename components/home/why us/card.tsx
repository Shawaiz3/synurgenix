"use client";
import Image from "next/image";
import Check from "@/public/check.svg";
import { CardProps } from "@/utils/types";
import { Inter } from "next/font/google";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["700"],
});

const Card = ({ title, description, index = 0 }: CardProps & { index?: number }) => {
  return (
    <motion.div 
      className="bg-white border max-w-xl rounded-[20px] border-black/10 py-6 md:py-12 pl-4 pr-3 md:pr-9"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -5, 
        boxShadow: "0 20px 40px rgba(0, 42, 104, 0.15)",
        borderColor: "rgba(0, 42, 104, 0.3)"
      }}
    >
      <div className="flex gap-3 md:gap-4 items-start md:items-center mb-2 md:mb-4">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, delay: index * 0.1 + 0.2 }}
          className="flex-shrink-0 mt-1 md:mt-0"
        >
          <Image src={Check} alt="check" className="w-6 h-6 md:w-8 md:h-8" />
        </motion.div>
        <p className={`${interSans.className} text-lg md:text-2xl font-bold text-[#002A68] leading-tight md:leading-[35px]`}>
          {title}
        </p>
      </div>
      <div className="ml-9 md:ml-12 text-sm md:text-lg text-[#161C2D]">
        <p>{description}</p>
      </div>
    </motion.div>
  );
};

export default Card;
