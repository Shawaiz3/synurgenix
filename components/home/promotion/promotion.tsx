"use client";

import Name from "@/components/shared/name";
import { Anton, Inter } from "next/font/google";
import NE from "@/public/north_east.svg";
import Link from "next/link";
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
  weight: ["600"],
});

const Promotion = () => {
  return (
    <section
      className="py-12 md:py-24 bg-no-repeat bg-cover bg-center px-6 md:px-0"
      style={{ backgroundImage: 'url("/promo bg.svg")' }}
    >
      <motion.div
        className="flex items-center flex-col text-center mb-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Name
          name="GROW YOUR BUSINESS TODAY  🚀"
          isWhiteVariant
          src="setw.svg"
          isPromotion
        />
        <motion.h2
          className={`text-[27px] max-w-5xl leading-10 md:leading-22 md:text-7xl mt-6 mb-2 uppercase text-white ${antonSans.className}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Smart IT Solutions for Future-Ready Businesses
        </motion.h2>
        <motion.p
          className={`text-base md:text-xl text-white text-center max-w-xs md:max-w-2xl ${interSans.className} font-semibold leading-6 md:leading-8`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          From cloud infrastructure to on-demand IT support, we help you grow.
          24/7 helpdesk, infrastructure management, and expert staffing.
        </motion.p>
      </motion.div>
      <motion.div
        className="flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <motion.div
          whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}
          whileTap={{ scale: 0.98 }}
          className="rounded-xl"
        >
          <Link
            className={`bg-white text-[#0A3C87] text-nowrap gap-1 items-center font-bold max-w-fit mt-4 px-5 py-3 rounded-xl flex ${interSans.className}`}
            href={"/"}
          >
            Let's Optimize Your IT
            <Image src={NE} alt="arrow" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Promotion;
