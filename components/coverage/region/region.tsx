"use client";
import { RegionProps } from "@/utils/types";
import { Inter } from "next/font/google";
import Image from "next/image";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["700"],
});

const Region = ({ title, img, imgMobile }: RegionProps) => {
  return (
    <motion.div 
      className={`${interSans.className} overflow-hidden`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h3 
        className="bg-[#002A68] text-center py-4 md:py-[21px] font-bold text-xl md:text-[30px] leading-[100%] text-white font-[Inter]"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h3>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        whileHover={{ scale: 1.02 }}
      >
        <Image
          src={img}
          className="hidden md:flex py-15 mx-auto max-w-3xl"
          alt={title}
          loading="lazy"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwYABQoC/z3zYoAAAAASUVORK5CYII="
        />
        <Image
          src={imgMobile}
          className="flex md:hidden py-13 mx-auto"
          alt={title}
          loading="lazy"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwYABQoC/z3zYoAAAAASUVORK5CYII="
        />
      </motion.div>
    </motion.div>
  );
};

export default Region;
