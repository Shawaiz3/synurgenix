"use client";
import Name from "@/components/shared/name";
import { Anton, Inter } from "next/font/google";
import EXP from "@/public/expanding.webp";
import EXPMOB from "@/public/expandingMobile.webp";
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

const Expanding = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 md:py-24 px-5 overflow-hidden">
      <motion.div 
        className="flex items-center flex-col text-center md:mb-15 mb-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Name name="Expanding IT Reach" src="ads.svg" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`text-[27px] md:text-7xl mt-6 mb-2 uppercase text-[#002A68] ${antonSans.className}`}
        >
          Expanding IT Reach
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={`text-base md:text-xl text-[#6D6D6D] text-center max-w-xs md:max-w-2xl ${interSans.className}`}
        >
          Whether your business operates locally or globally, our expert teams
          ensure smooth deployments, maintenance, and support—anytime, anywhere.
        </motion.p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        whileHover={{ scale: 1.02 }}
      >
        <Image src={EXP} alt="Expanding IT Reach" className="hidden md:flex" />
        <Image
          src={EXPMOB}
          alt="Expanding IT Reach"
          className="md:hidden mx-auto"
        />
      </motion.div>
    </section>
  );
};

export default Expanding;
