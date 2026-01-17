"use client";

import { NewsCardProps } from "@/utils/types";
import { Inter } from "next/font/google";
import Image from "next/image";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["700", "600", "400"],
});

const NewsCard = ({ date, description, image, title }: NewsCardProps) => {
  return (
    <motion.article
      className="bg-white/10 backdrop-blur-sm flex max-w-sm pt-3 flex-col pb-8 rounded-2xl px-3"
      whileHover={{ 
        y: -8,
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
      }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="overflow-hidden rounded-xl mb-4"
        whileHover={{ scale: 1.02 }}
      >
        <Image 
          src={image} 
          alt={title} 
          width={363} 
          height={265} 
          className="w-full h-auto object-cover"
        />
      </motion.div>
      <time
        className={`text-base ${interSans.className} font-bold text-[#FF8157]`}
        dateTime={date}
      >
        {date}
      </time>

      <h3
        className={`text-lg md:text-xl mb-1.5 mt-2 text-white ${interSans.className} font-semibold line-clamp-2`}
      >
        {title}
      </h3>
      <p className={`text-base ${interSans.className} text-white/90 font-normal line-clamp-3`}>
        {description}
      </p>
    </motion.article>
  );
};

export default NewsCard;
