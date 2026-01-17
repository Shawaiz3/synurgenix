"use client";
import { ProcessCardProps } from "@/utils/types";
import { Inter } from "next/font/google";
import PA from "@/public/keyarrow.svg";
import Image from "next/image";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["400"],
});

const Process = ({ description, icon, title, isLast, index = 0 }: ProcessCardProps & { index?: number }) => {
  return (
    <motion.div 
      className="flex w-full sm:w-auto"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div 
        className="flex flex-col text-center items-center text-white max-w-xs sm:max-w-2xs mx-auto"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, delay: index * 0.1 + 0.2 }}
          className="w-16 h-16 md:w-auto md:h-auto"
        >
          <Image src={icon} alt={title} className="w-full h-full" />
        </motion.div>

        <h3 className="text-lg md:text-2xl font-bold mt-4 md:mt-7 mb-2 md:mb-4 text-white">{title}</h3>
        <p className={`${interSans.className} font-normal text-xs md:text-sm text-white/70 px-2`}>
          {description}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Process;
