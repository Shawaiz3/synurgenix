"use client";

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

const Grow = ({ image }: { image: string }) => {
  return (
    <section
      className="py-12 md:py-24 bg-no-repeat bg-cover bg-center md:min-h-[700px] px-6 md:px-0"
      style={{ backgroundImage: `url(/${image})` }}
      aria-label="Call to action section"
    >
      <motion.div
        className="flex items-center flex-col text-center mb-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* GROW YOUR BUSINESS TODAY Label */}
        <motion.div
          className={interSans.className}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            height: '56px',
            borderRadius: '10px',
            border: '2px solid #FFFFFF',
            paddingTop: '12px',
            paddingRight: '24px',
            paddingBottom: '12px',
            paddingLeft: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            fontWeight: 600,
            lineHeight: '100%',
            letterSpacing: '0px',
            color: '#FFFFFF',
            backgroundColor: 'transparent',
            whiteSpace: 'nowrap',
            marginBottom: '24px',
          }}
        >
          GROW YOUR BUSINESS TODAY 🚀
        </motion.div>

        {/* Get a Free Consultation Heading */}
        <motion.h2
          className={`uppercase text-center ${antonSans.className}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          style={{
            fontSize: 'clamp(32px, 7vw, 65px)',
            fontWeight: 400,
            lineHeight: '1.38',
            letterSpacing: '2px',
            color: '#FFFFFF',
            marginBottom: '24px',
            maxWidth: '684px',
          }}
        >
          Get a Free Consultation or Request a Demo
        </motion.h2>

        {/* Description */}
        <motion.p
          className={`text-center ${interSans.className}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            fontSize: 'clamp(18px, 2.5vw, 20px)',
            fontWeight: 600,
            lineHeight: '1.5',
            letterSpacing: '0px',
            color: '#FFFFFF',
            maxWidth: '828px',
            marginBottom: '8px',
          }}
        >
          Discover how Synurgenix can transform your IT landscape and drive your
          business forward. Contact us today for a free consultation or request
          a demo—let our experts design a tailored IT strategy that empowers
          your digital future.
        </motion.p>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        className="flex justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
      >
        <Link
          className={`transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent ${interSans.className}`}
          href="/contact-us"
          aria-label="Let's Optimize Your IT - Contact us"
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '12px',
            paddingTop: '12px',
            paddingRight: '20px',
            paddingBottom: '12px',
            paddingLeft: '20px',
            fontSize: '18px',
            fontWeight: 600,
            lineHeight: '26px',
            letterSpacing: '0px',
            color: '#002A68',
            marginTop: '32px',
            whiteSpace: 'nowrap',
          }}
        >
          Let&apos;s Optimize Your IT
          <Image src={NE} alt="" aria-hidden="true" />
        </Link>
      </motion.div>
    </section>
  );
};

export default Grow;
