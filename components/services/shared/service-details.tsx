"use client";
import Name from "@/components/shared/name";
import { Anton, Inter } from "next/font/google";
import INFRA from "@/public/infrastructure.webp";
import Image from "next/image";
import { ServiceDetailsProps } from "@/utils/types";
import LetOptimizeLink from "./let-optimize-link";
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

const ServiceDetails = ({
  name,
  description,
  title,
  img,
  href,
  withBG,
  isWhiteVariant,
  nameColor,
}: ServiceDetailsProps) => {
  return (
    <section
      style={{
        backgroundImage: withBG ? 'url("/ourservicesbg2.webp")' : undefined,
      }}
      className={`${withBG ? "bg-no-repeat bg-center bg-cover" : ""} overflow-hidden`}
    >
      <div className="mx-auto max-w-7xl py-8 md:py-24 px-5 xl:px-0">
        <div className="flex lg:flex-row flex-col gap-8 xl:gap-14 items-center">
          <motion.div 
            className={`flex flex-col ${withBG ? "order-2" : ""} lg:w-[58%]`}
            initial={{ opacity: 0, x: withBG ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Name
              name={name}
              src={withBG ? "setw.svg" : "ste.svg"}
              isWhiteVariant={isWhiteVariant}
              customColor={nameColor}
            />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`text-[27px] md:text-[72px] mt-4 md:mt-6 mb-2 md:mb-4 uppercase ${
                withBG ? "text-white" : "text-[#002A68]"
              } ${antonSans.className} md:leading-[82px] tracking-[2px]`}
            >
              {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className={`text-base md:text-[22px] md:min-h-[105px] ${
                withBG ? "text-white/80" : "text-[#6d6d6d]"
              } ${interSans.className} font-normal md:leading-[35px]`}
            >
              {description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <LetOptimizeLink href={href} isWhiteVariant={isWhiteVariant} />
            </motion.div>
          </motion.div>
          <motion.div 
            className={`lg:w-[42%] ${withBG ? "order-1" : ""}`}
            initial={{ opacity: 0, x: withBG ? -50 : 50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={img ?? INFRA}
                alt={name}
                sizes="(max-width: 768px) 100vw, 42vw"
                loading="lazy"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwYABQoC/z3zYoAAAAASUVORK5CYII="
                style={{
                  width: "100%",
                  height: "auto",
                  ...(withBG ? { backgroundColor: "rgba(0, 42, 104, 0.5)" } : {}),
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetails;
