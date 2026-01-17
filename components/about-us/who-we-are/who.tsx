"use client";
import Name from "@/components/shared/name";
import { Anton, Inter } from "next/font/google";
import WHOWE from "@/public/who we are.svg";
import VISION from "@/public/vision.svg";
import ROCKET from "@/public/rocket.svg";
import WhoCard from "./who-card";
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

const Who = () => {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:py-24">
      <div className="space-y-8 lg:space-y-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p 
              className={`${interSans.className}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "0px",
                color: "#002A68",
                marginBottom: "24px",
              }}
            >
              Who We Are
            </motion.p>
            <motion.h2
              className={`uppercase ${antonSans.className}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontWeight: 400,
                fontSize: "72px",
                lineHeight: "82px",
                letterSpacing: "2px",
                color: "#002A68",
                marginBottom: "32px",
              }}
            >
              About us
            </motion.h2>
          </motion.div>
          <motion.p
            className={`text-[#6d6d6d] ${interSans.className} max-w-[650px]`}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: "30px",
              letterSpacing: "0px",
            }}
          >
            With a strategic blend of innovation, expertise, and unwavering
            dedication, we serve as the trusted IT backbone for organizations of
            all sizes, ensuring their operations run smoothly, securely, and
            efficiently.
          </motion.p>
        </div>
        <motion.div 
          className="flex flex-col lg:flex-row gap-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <WhoCard
            title="Our Foundation"
            icon={VISION}
            description="We proudly boast a global network of over 3,300 highly skilled and certified engineers, ensuring local expertise and cultural understanding for international clients."
          />
          <WhoCard
            title="Our Commitment"
            isOrange
            icon={ROCKET}
            description="We understand that IT challenges can arise at any time, which is why Synurgenix offers robust, multilingual 24/7 support tailored to international business needs."
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Who;
