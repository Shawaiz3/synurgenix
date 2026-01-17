"use client";
import CardList from "@/components/home/why us/cardsList";
import Name from "@/components/shared/name";
import { whyUsAboutCard } from "@/utils/constants";
import { Anton, Inter, Poppins } from "next/font/google";
import Link from "next/link";
import WhyUsCard from "./why-us-card";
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

const WhyUsAbout = () => {
  return (
    <section
      className=" py-12 md:py-24 bg-no-repeat bg-cover bg-center min-h-[850px] md:min-h-[1060px] px-6 md:px-0"
      style={{ backgroundImage: 'url("/why us about.webp")' }}
    >
      <motion.div 
        className="flex items-center flex-col text-center md:mb-15 mb-7"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href="/our-services">
          <motion.p 
            className={`text-white ${interSans.className}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            style={{
              fontWeight: 600,
              fontSize: "16px",
              lineHeight: "100%",
              letterSpacing: "0px",
              marginBottom: "24px",
            }}
          >
            Our Services
          </motion.p>
        </Link>
        <motion.h2
          className={`uppercase text-white ${antonSans.className} text-2xl md:text-5xl lg:text-[72px] leading-tight md:leading-[1.14] lg:leading-[82px] tracking-[1px] md:tracking-[2px] text-center mb-4`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          Why Choose SynuRgenix?
        </motion.h2>
        <motion.p
          className={`text-center max-w-xs md:max-w-xl ${interSans.className} text-sm md:text-lg lg:text-xl leading-6 md:leading-7 lg:leading-[30px] text-white/70`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          At Synurgenix, we specialize in providing comprehensive IT solutions
          tailored to your business needs.
        </motion.p>
      </motion.div>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {whyUsAboutCard.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ 
              duration: 0.6, 
              delay: 0.6 + (index * 0.1),
              ease: [0.22, 1, 0.36, 1]
            }}
            whileHover={{ 
              y: -8,
              transition: { duration: 0.3 }
            }}
          >
            <WhyUsCard
              description={item.desc}
              icon={item.icon}
              title={item.title}
            />
          </motion.div>
        ))}
      </motion.div>
      <motion.div 
        className="flex items-center justify-center mt-10"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link
          href={"/contact-us"}
          className={`bg-white text-center text-[#002A68] text-nowrap px-10 py-4 rounded-lg ${interSans.className} transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95`}
          style={{
            fontWeight: 600,
            fontSize: "16px",
            lineHeight: "100%",
            letterSpacing: "0px",
          }}
        >
          Schedule a Free Consultation
        </Link>
      </motion.div>
    </section>
  );
};

export default WhyUsAbout;
