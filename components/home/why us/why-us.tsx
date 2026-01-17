"use client";

import { Anton, Inter, Poppins } from "next/font/google";
import CardList from "./cardsList";
import Link from "next/link";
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

const WhyUs = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 md:py-24 px-5">
      <motion.div
        className="flex items-center flex-col text-center md:mb-15 mb-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Partner with Synurgenix Label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '16px',
            fontWeight: 600,
            lineHeight: '100%',
            letterSpacing: '0px',
            color: '#FF8157',
            marginBottom: '25px',
          }}
        >
          Partner with Synurgenix
        </motion.div>

        {/* Why Partner with Synurgenix Heading */}
        <motion.h2
          className="uppercase text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: 'clamp(36px, 8vw, 72px)',
            fontWeight: 400,
            lineHeight: '1.14',
            letterSpacing: '2px',
            color: '#002A68',
            marginBottom: '40px',
            maxWidth: '552px',
          }}
        >
          Why Partner with Synurgenix?
        </motion.h2>
      </motion.div>
      <CardList />
      <motion.div
        className="flex items-center justify-center mt-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Link
          href={"/contact-us"}
          className="transition-all duration-300 ease-out hover:bg-[#002A68] hover:text-white hover:scale-105 hover:shadow-lg active:scale-95"
          style={{
            width: '275px',
            height: '56px',
            borderRadius: '10px',
            border: '1px solid #002A68',
            paddingTop: '12px',
            paddingRight: '24px',
            paddingBottom: '12px',
            paddingLeft: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Inter, sans-serif',
            fontSize: '16px',
            fontWeight: 600,
            lineHeight: '100%',
            letterSpacing: '0px',
            color: '#002A68',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            backgroundColor: 'transparent',
          }}
        >
          Schedule a Free Consultation
        </Link>
      </motion.div>
    </section>
  );
};

export default WhyUs;
