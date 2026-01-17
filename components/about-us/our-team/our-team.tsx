"use client";

import CardList from "@/components/home/why us/cardsList";
import Name from "@/components/shared/name";
import { ourTeam } from "@/utils/constants";
import { Anton, Inter, Poppins } from "next/font/google";
import Link from "next/link";
import TeamCard from "./team-card";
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const OurTeam = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 md:pt-24 md:pb-18 px-5">
      <motion.div
        className="flex items-center flex-col text-center md:mb-15 mb-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Name name="Our Team" src="ste.svg" />
        <motion.h2
          className={`text-2xl md:text-5xl lg:text-7xl mt-4 md:mt-6 mb-2 uppercase text-[#1A5FC7] ${antonSans.className} leading-tight`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          MEET OUR TEAM
        </motion.h2>
        <motion.p
          className={`text-base md:text-xl text-[#6D6D6D] text-center max-w-xs md:max-w-xl ${interSans.className}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          At Synurgenix, we specialize in providing comprehensive IT solutions
          tailored to your business needs
        </motion.p>
      </motion.div>
      <motion.div
        className="flex flex-wrap xl:flex-nowrap gap-6 md:gap-8 items-center justify-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {ourTeam.map((member, index) => (
          <motion.div key={member.name} variants={itemVariants}>
            <TeamCard
              image={member.image}
              name={member.name}
              position={member.position}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default OurTeam;
