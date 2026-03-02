"use client";
import { Anton, Montserrat, Poppins } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const antonSans = Anton({
  variable: "--font-anton-sans",
  subsets: ["latin"],
  weight: ["400"],
});
const monstSans = Montserrat({
  variable: "--font-mont-sans",
  weight: ["400", "600", "500"],
  subsets: ["latin"],
});
const poppins = Poppins({
  variable: "--font-poppins-sans",
  weight: ["600"],
  subsets: ["latin"],
});

const Consultancy = () => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev < 17) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, 80);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-wrap md:flex-nowrap md:justify-center gap-6 md:gap-10 mt-8 md:mt-14 pb-8 xl:pb-0 max-w-7xl mx-auto">
      {/* Left Box - Consultation */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            delay: 0.5,
            ease: "easeOut",
          },
        }}
        whileHover={{
          y: -8,
          transition: { duration: 0.3 },
        }}
        className="flex gap-4 md:gap-6 rounded-2xl overflow-hidden w-full md:w-auto transition-shadow duration-300 hover:shadow-2xl"
        style={{
          background: "linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(229, 231, 235, 0.1) 100%)",
        }}
      >
        <Image
          src="/consult.svg"
          alt="consult"
          width={202}
          height={282}
          className="hidden md:flex object-cover"
        />
        <Image
          src="/consult mobile.svg"
          alt="consult"
          width={109}
          height={205}
          className="md:hidden object-cover"
        />
        <div className="text-white flex flex-col justify-center py-5 md:py-7 pr-5 md:pr-7">
          <p
            className={`${antonSans.className} text-xl md:text-[30px] leading-tight`}
          >
            Get a Free Consultation
          </p>
          <p
            className={`${monstSans.variable} max-w-[280px] pt-3 md:pt-4 text-sm md:text-base leading-relaxed`}
            style={{
              fontFamily: "var(--font-mont-sans)",
            }}
          >
            Let us future-proof your business with tailored IT solutions,
            automation, and round-the-clock support
          </p>

          <div className="mt-4 md:mt-6">
            <Link
              href={"/our-services"}
              className={`${poppins.variable} font-semibold inline-flex items-center justify-center text-white text-sm md:text-base hover:bg-white hover:text-gray-900 hover:scale-105 transition-all duration-300 text-nowrap whitespace-nowrap px-4 md:px-6 py-3 md:py-4 rounded-[10px] border border-white/90`}
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Right Box - Experience & Stats */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            delay: 0.7,
            ease: "easeOut",
          },
        }}
        whileHover={{
          y: -8,
          transition: { duration: 0.3 },
        }}
        className="flex gap-0 rounded-2xl overflow-hidden w-full md:w-auto transition-shadow duration-300 hover:shadow-2xl"
        style={{
          background: "linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(229, 231, 235, 0.1) 100%)",
        }}
      >
        {/* Desktop Experience Image with Text Overlay */}
        <div className="hidden md:flex relative">
          <Image
            src={"/Experiences.png"}
            alt="experiences"
            width={290}
            height={282}
            className="object-cover"
            style={{ borderTopLeftRadius: "16px", borderBottomLeftRadius: "16px" }}
          />
          {/* Text Overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.6,
                delay: 1,
                ease: "easeOut",
              },
            }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <p
              className={`${monstSans.variable} text-white`}
              style={{
                fontFamily: "var(--font-mont-sans)",
                fontWeight: 600,
                fontSize: "clamp(60px, 6.5vw, 93.38px)",
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
              {counter}+
            </p>
            <p
              className={`${monstSans.variable} text-white mt-2`}
              style={{
                fontFamily: "var(--font-mont-sans)",
                fontWeight: 500,
                fontSize: "clamp(20px, 2.2vw, 31.44px)",
                lineHeight: "100%",
                letterSpacing: "0%",
                textAlign: "center",
              }}
            >
              Years of Experiences
            </p>
          </motion.div>
        </div>
        
        {/* Mobile Experience Image */}
        <Image
          src={"/Experiences mobile.svg"}
          alt="experiences"
          width={142}
          height={165}
          className="md:hidden object-cover"
          style={{ borderTopLeftRadius: "16px", borderBottomLeftRadius: "16px" }}
        />
        <Image
          src={"/stats.svg"}
          className="hidden md:flex object-cover"
          alt="stats"
          width={346}
          height={282}
          priority
          style={{ borderTopRightRadius: "16px", borderBottomRightRadius: "16px" }}
        />
        <Image
          src={"/stats mobile.svg"}
          className="md:hidden object-cover"
          alt="stats"
          width={206}
          height={165}
          priority
          style={{ borderTopRightRadius: "16px", borderBottomRightRadius: "16px" }}
        />
      </motion.div>
    </div>
  );
};

export default Consultancy;
