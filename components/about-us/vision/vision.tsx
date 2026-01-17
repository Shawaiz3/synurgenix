"use client";
import Name from "@/components/shared/name";
import { Anton, Inter, Poppins } from "next/font/google";
import V1 from "@/public/vision1.webp";
import V2 from "@/public/vision2.webp";
import Image from "next/image";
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

const Vision = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 md:py-24 px-5">
      <div className="flex items-center flex-col text-center md:mb-15 mb-7">
        <motion.p
          className={`mb-4 ${interSans.className}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            fontWeight: 600,
            fontSize: "16px",
            lineHeight: "100%",
            letterSpacing: "0px",
            color: "#002A68",
          }}
        >
          Our Vision for Your Future
        </motion.p>
        <motion.h2
          className={`max-w-4xl mb-4 md:mb-6 text-center uppercase ${antonSans.className} text-3xl md:text-5xl lg:text-[72px] leading-tight md:leading-[1.14] lg:leading-[82px] tracking-[1px] md:tracking-[2px] text-[#002A68]`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Our Vision for Your Future
        </motion.h2>
        <motion.p
          className={`text-center max-w-xs md:max-w-xl ${interSans.className} text-base md:text-lg lg:text-xl leading-6 md:leading-7 lg:leading-[30px] text-[#6D6D6D]`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Synurgenix is more than just an IT service provider; we are architects
          of digital transformation
        </motion.p>
      </div>
      <motion.div 
        className="flex flex-col items-center xl:flex-row gap-3 mt-12 mb-12"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
        >
          <Image src={V1} alt="our vision" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
        >
          <Image src={V2} alt="our vision" />
        </motion.div>
      </motion.div>
      <motion.div 
        className="flex justify-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link
          href="/contact-us"
          className={`border-2 border-[#002A68] text-[#002A68] text-center text-nowrap px-10 py-4 rounded-lg ${interSans.className} transition-all duration-300 hover:bg-[#002A68] hover:text-white hover:shadow-lg active:scale-95`}
          style={{
            fontWeight: 600,
            fontSize: "16px",
            lineHeight: "100%",
            letterSpacing: "0px",
          }}
        >
          Discover More
        </Link>
      </motion.div>
    </section>
  );
};

export default Vision;
