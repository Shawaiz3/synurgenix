"use client";
import { ServiceCardProps } from "@/utils/types";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import AR from "@/public/arrow-right.svg";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["700", "500"],
});

const ServiceCard = ({
  description,
  icon,
  number,
  title,
  href,
  index = 0,
}: ServiceCardProps & { index?: number }) => {
  return (
    <motion.article 
      className="bg-white/20 group hover:bg-[#FF8157] w-full h-[420px] sm:h-[450px] md:h-[480px] pb-5 md:pb-6 rounded-2xl px-4 md:px-6 transition-all duration-300 ease-in-out transform hover:scale-[1.02] hover:shadow-2xl flex flex-col"
      //initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.p 
        className="text-right text-7xl sm:text-8xl md:text-9xl transition-all duration-300 ease-in-out text-white/45 group-hover:text-white/80 select-none" 
        aria-hidden="true"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
      >
        {number}
      </motion.p>
      <div className="flex flex-col gap-3 md:gap-4">
        {/* <motion.div 
          className="transition-transform duration-300 group-hover:scale-110"
          initial={{ scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, delay: index * 0.1 + 0.3 }}
        > */}
          <Image src={icon} alt="" width={80} height={80} className="w-16 h-16 md:w-20 md:h-20" aria-hidden="true" />
        {/* </motion.div> */}
        <h3 className={`text-lg md:text-xl ${interSans.className} font-bold text-white h-[48px] md:h-[56px] line-clamp-2`}>
          {title}
        </h3>
      </div>
      <div className="h-[60px] md:h-[72px] overflow-hidden">
        <p className="text-sm md:text-base text-[#E5E7EB] transition-colors duration-300 group-hover:text-white line-clamp-3">{description}</p>
      </div>
      <div className="mt-auto pt-3 md:pt-4">
        <Link
          className={`bg-white hover:bg-[#002A68] hover:text-white focus:bg-[#002A68] focus:text-white transition-all duration-300 ease-in-out text-[#0A3C87] whitespace-nowrap gap-1 items-center font-medium w-32 md:w-40 px-4 md:px-5 py-2.5 md:py-3 rounded-xl flex focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#FF8157] text-sm md:text-base ${interSans.className}`}
          href={href}
          aria-label={`Learn more about ${title}`}
        >
          Learn More
          <Image src={AR} alt="" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
};

export default ServiceCard;
