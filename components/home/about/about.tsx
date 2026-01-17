"use client";

import { Anton, Inter } from "next/font/google";
import Team from "@/public/team.svg";
import Image from "next/image";
import Stats from "./stats";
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
  weight: ["600", "400"],
});

const About = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 md:py-24" aria-labelledby="about-heading">
      <div className="flex lg:flex-row flex-col gap-5 xl:gap-12 px-5 xl:px-0">
        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* About Us Label */}
          <motion.p
            className="inline-block w-fit"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '18px',
              fontWeight: 600,
              lineHeight: '100%',
              letterSpacing: '0px',
              color: '#FF8157',
              height: '22px',
            }}
          >
            About Us
          </motion.p>

          {/* About Synurgenix Heading */}
          <motion.h2
            id="about-heading"
            className="uppercase"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontFamily: 'Anton, sans-serif',
              fontSize: 'clamp(36px, 8vw, 72px)',
              fontWeight: 400,
              lineHeight: '1.14',
              letterSpacing: '2px',
              marginTop: '25px',
              color: '#002A68',
            }}
          >
            About Synurgenix
          </motion.h2>

          {/* Description */}
          <motion.p
            className={`${interSans.className} max-w-7xl`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{
              fontSize: 'clamp(16px, 2vw, 18px)',
              fontWeight: 400,
              lineHeight: '1.6',
              color: '#6D6D6D',
              marginTop: '24px',
              marginBottom: '32px',
            }}
          >
            At Synurgenix, we build robust, agile IT foundations to drive global
            business success. As a leading Managed Service Provider (MSP), we
            deliver tailored, cutting-edge solutions backed by 3,300+ expert
            engineers and 24/7 support—ensuring your operations stay secure,
            efficient, and always on.
          </motion.p>

          {/* Discover More Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link href="/about" aria-label="Discover more about Synurgenix">
              <button
                className="transition-all duration-300 ease-out hover:bg-[#002A68] hover:text-white hover:border-[#002A68] hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#002A68] focus:ring-offset-2 text-nowrap whitespace-nowrap"
                style={{
                  width: '160px',
                  height: '56px',
                  borderRadius: '10px',
                  border: '1px solid #002A68',
                  paddingTop: '12px',
                  paddingRight: '24px',
                  paddingBottom: '12px',
                  paddingLeft: '24px',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#002A68',
                  cursor: 'pointer',
                  backgroundColor: 'transparent',
                }}
              >
                Discover More
              </button>
            </Link>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <Image
            src={Team}
            alt="team"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </motion.div>
      </div>
      <Stats />
    </section>
  );
};

export default About;
