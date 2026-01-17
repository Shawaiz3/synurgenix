"use client";

import Link from "next/link";
import NEW from "@/public/north_east_white.svg";
import Image from "next/image";
import { Inter } from "next/font/google";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["600", "400"],
});

const LetOptimizeLink = ({ href, isWhiteVariant }: { href?: string; isWhiteVariant?: boolean }) => {
  const baseClasses = `text-nowrap gap-2 mt-7 items-center font-semibold max-w-fit px-6 py-3.5 rounded-[10px] flex transition-all duration-300 ${interSans.className}`;
  
  if (isWhiteVariant) {
    return (
      <Link
        className={`${baseClasses} bg-white text-[#002A68] border-[1px] border-white hover:bg-[#002A68] hover:text-white hover:border-[#002A68] hover:shadow-lg active:scale-[0.98]`}
        href={href ?? "/contact-us"}
      >
        {href ? "Learn More" : "Let's Optimize Your IT"}
        <Image src={NEW} alt="arrow" className="brightness-0 transition-all duration-300" style={{ filter: 'invert(1) brightness(0.3)' }} />
      </Link>
    );
  }

  return (
    <Link
      className={`${baseClasses} border-[1px] border-[#002A68] text-[#002A68] hover:bg-[#002A68] hover:text-white hover:shadow-lg active:scale-[0.98]`}
      href={href ?? "/contact-us"}
    >
      {href ? "Learn More" : "Let's Optimize Your IT"}
      <Image src={NEW} alt="arrow" className="brightness-0 transition-all duration-300" style={{ filter: 'invert(1) brightness(0.3)' }} />
    </Link>
  );
};

export default LetOptimizeLink;
