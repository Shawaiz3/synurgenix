"use client";

import Name from "@/components/shared/name";
import { Anton, Inter, Poppins } from "next/font/google";
import Link from "next/link";
import SolutionsList from "./solutions-list";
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
const poppins = Poppins({
  variable: "--font-poppins-sans",
  weight: ["600"],
  subsets: ["latin"],
});

const Solutions = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 md:py-24 px-5">
      <motion.div
        className="flex items-center flex-col text-center md:mb-15 mb-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Name name="Why Choose Synurgenix?" src="ste.svg" customColor="#FF8157" />
        </motion.div>
        <motion.h2
          className={`text-[27px] md:text-[72px] mt-6 mb-2 uppercase text-[#002A68] ${antonSans.className} md:leading-[82px] tracking-[2px]`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Your Vision, Our Innovation
        </motion.h2>
        <motion.p
          className={`text-base md:text-xl text-[#6D6D6D] text-center max-w-xs md:max-w-xl ${interSans.className}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Partner with Synurgenix to build an IT infrastructure that not only supports your current operations but also propels your business into the future.
        </motion.p>
      </motion.div>
      <SolutionsList />
    </section>
  );
};

export default Solutions;
