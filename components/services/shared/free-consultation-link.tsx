"use client";

import Image from "next/image";
import Link from "next/link";
import NE from "@/public/north_east.svg";
import { Inter } from "next/font/google";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const FreeConsultationLink = () => {
  return (
    <motion.div
      className="mb-8 md:mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Link
        className={`bg-white text-[#0A3C87] text-nowrap gap-1 items-center font-bold max-w-fit mt-4 px-5 py-3 rounded-xl flex transition-all duration-300 hover:bg-[#002A68] hover:text-white hover:shadow-lg active:scale-[0.98] ${interSans.className}`}
        href={"/contact-us"}
      >
        Free Consultation
        <Image src={NE} alt="arrow" className="transition-all duration-300" />
      </Link>
    </motion.div>
  );
};

export default FreeConsultationLink;
