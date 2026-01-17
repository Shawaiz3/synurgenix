"use client";

import Name from "@/components/shared/name";
import { Anton, Inter } from "next/font/google";
import NewsList from "./news-list";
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

const News = () => {
  return (
    <section
      className="py-12 md:py-24 bg-no-repeat bg-cover bg-center min-h-[850px] md:min-h-[930px] px-6 md:px-0"
      style={{ backgroundImage: 'url("/news bg.webp")' }}
    >
      <motion.div
        className="flex items-center flex-col text-center md:mb-15 mb-7"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Why choose us Label - White with Box and SVG */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Link href="/about">
            <Name name="Why choose us" isWhiteVariant src="setw.svg" />
          </Link>
        </motion.div>

        {/* News & InSights Heading - White */}
        <motion.h2
          className="uppercase"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: 'clamp(36px, 8vw, 72px)',
            fontWeight: 400,
            lineHeight: '1.14',
            letterSpacing: '2px',
            color: '#FFFFFF',
            marginTop: '25px',
            marginBottom: '16px',
          }}
        >
          News & InSights
        </motion.h2>

        <motion.p
          className={`text-base md:text-xl text-white text-center max-w-xs md:max-w-xl ${interSans.className}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          At Synurgenix, we specialize in providing comprehensive IT solutions
          tailored to your business needs.
        </motion.p>
      </motion.div>
      <NewsList />
    </section>
  );
};

export default News;
