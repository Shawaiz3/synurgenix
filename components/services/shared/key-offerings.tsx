"use client";
import Name from "@/components/shared/name";
import { Anton, Inter } from "next/font/google";
import ITC from "@/public/itConsult.svg";
import SP from "@/public/sp.svg";
import IMPL from "@/public/implementation.svg";
import OGS from "@/public/ogs.svg";
import { KeyOfferingProps } from "@/utils/types";
import Process from "../process/process";
import { motion } from "motion/react";

const antonSans = Anton({
  variable: "--font-anton-sans",
  subsets: ["latin"],
  weight: ["400"],
});
const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["600", "400"],
});

const KeyOfferings = ({
  description,
  text1,
  text2,
  text3,
  text4,
  text5,
  title1,
  title2,
  title3,
  title4,
  title5,
}: KeyOfferingProps) => {
  return (
    <section
      className="py-12 md:py-24 bg-no-repeat bg-cover bg-center min-h-[850px] px-6 md:px-0 overflow-hidden"
      style={{ backgroundImage: 'url("/ourProcess.webp")' }}
    >
      <motion.div 
        className="flex items-center flex-col text-center md:mb-15 mb-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Name name="Key Offerings" src="setw.svg" isWhiteVariant />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`text-[27px] md:text-7xl mt-6 mb-2 uppercase text-white ${antonSans.className}`}
        >
          Key Offerings
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={`text-base md:text-xl mb-10 md:mb-0 text-white text-center max-w-xs md:max-w-2xl ${interSans.className}`}
        >
          {description}
        </motion.p>
      </motion.div>
      <motion.div 
        className="flex justify-center flex-wrap gap-y-14 gap-x-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Process icon={OGS} title={title1} description={text1} index={0} />
        <Process icon={ITC} title={title2} description={text2} index={1} />
        <Process icon={SP} title={title3} description={text3} index={2} />
      </motion.div>
      {(title4 || title5) && (
        <motion.div 
          className="flex justify-center flex-wrap gap-y-14 gap-x-8 mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {title4 && text4 && <Process icon={ITC} title={title4} description={text4} index={3} />}
          {title5 && text5 && <Process icon={SP} title={title5} description={text5} index={4} />}
        </motion.div>
      )}
    </section>
  );
};

export default KeyOfferings;
