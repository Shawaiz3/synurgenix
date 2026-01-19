"use client";
import Name from "@/components/shared/name";
import { Anton, Inter } from "next/font/google";
import IG from "@/public/Instagram.svg";
import TWITTER from "@/public/Twitter.svg";
import LI from "@/public/Linkedin.svg";
import FB from "@/public/fb.svg";
import Form from "./form";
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
  weight: ["600", "400"],
});

const ContactUs = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 md:py-24 overflow-hidden">
      <div className="flex lg:flex-row flex-col justify-between gap-6 md:gap-20 px-5 xl:px-0">
        <motion.div 
          className="flex flex-col basis-1/2"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-[#FF8157] uppercase ${interSans.className}`}
            style={{
              fontWeight: 600,
              fontSize: "16px",
              lineHeight: "100%",
              letterSpacing: "0px",
            }}
          >
            Contact Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`mb-4 uppercase text-[#002A68] font-bold ${antonSans.className} text-2xl md:text-4xl lg:text-[62px] leading-tight md:leading-[1.13] lg:leading-[70px] tracking-[1px] md:tracking-[2px] mt-4 md:mt-6`}
          >
            Have Questions? We're Here to Help!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={`text-[#6D6D6D] ${interSans.className} text-base md:text-lg lg:text-xl leading-6 md:leading-7 lg:leading-[30px] mb-6 md:mb-10`}
          >
            Contact us today to discover how our international IT expertise can benefit your organization and drive your digital transformation.
          </motion.p>
            <motion.div 
              className="flex flex-col gap-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
            <div className="flex gap-8 md:gap-34">
              <div className="space-y-3">
                <p 
                  className={`text-[#6D6D6D] ${interSans.className}`}
                  style={{
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                  }}
                >
                  Message Us
                </p>
                <p 
                  className={`text-[#22242F] ${interSans.className}`}
                  style={{
                    fontWeight: 600,
                    fontSize: "16px",
                    lineHeight: "24px",
                  }}
                >
                  Info@synurgenix.com
                </p>
              </div>
              <div className="space-y-3">
                <p 
                  className={`text-[#6D6D6D] ${interSans.className}`}
                  style={{
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "24px",
                  }}
                >
                  Call Us
                </p>
                <p 
                  className={`text-[#22242F] ${interSans.className}`}
                  style={{
                    fontWeight: 600,
                    fontSize: "16px",
                    lineHeight: "24px",
                  }}
                >
                +16138690851
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <p 
                className={`text-[#6D6D6D] ${interSans.className}`}
                style={{
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "24px",
                }}
              >
                Visit Us
              </p>
              <p 
                className={`text-[#22242F] ${interSans.className}`}
                style={{
                  fontWeight: 600,
                  fontSize: "16px",
                  lineHeight: "24px",
                }}
              >
                1107 335 Webb drive, Missisauga, L5B 4A, Canada
              </p>
            </div>
            <div>
              <p 
                className={`text-[#002A68] ${interSans.className}`}
                style={{
                  fontWeight: 700,
                  fontSize: "18px",
                  lineHeight: "24px",
                  marginBottom: "12px",
                }}
              >
                Follow Us!
              </p>
              <div className="flex mt-2 gap-3.5">
                {[
                  // { icon: TWITTER, alt: "twitter" },
                  // { icon: FB, alt: "facebook" },
                  // { icon: IG, alt: "instagram" },
                  { icon: LI, alt: "linkedin" },
                ].map((social, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Link href={"https://www.linkedin.com/company/synurgenix/"}>
                      <Image src={social.icon} alt={social.alt} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
            </motion.div>
          </motion.div>
        <motion.div 
          className="basis-1/2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <Form />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUs;
