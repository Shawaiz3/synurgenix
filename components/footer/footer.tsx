"use client";
import { Inter } from "next/font/google";
import Image from "next/image";
import FB from "@/public/fb.svg";
import Link from "next/link";
import IG from "@/public/Instagram.svg";
import TWITTER from "@/public/Twitter.svg";
import LI from "@/public/Linkedin.svg";
import NEW from "@/public/north_east_white.svg";
import EMAIL from "@/public/Mail.svg";
import FooterLogo from "@/public/footer.svg";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["300", "600"],
});

const Footer = () => {
  return (
    <footer className="overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 mx-auto max-w-7xl px-5 lg:px-0 pt-10 md:pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className={`${interSans.className} font-light text-[#6D6D6D] col-span-1 sm:col-span-2 lg:col-span-2`}
        >
          <Image src={FooterLogo} alt="logo" className="mb-2 w-auto h-10 md:h-auto" />

          <div className="space-y-1.5 md:space-y-2 text-sm md:text-lg">
            <p className="mt-4 md:mt-7">
              1107 335 Webb drive, Missisauga, L5B 4A, Canada
            </p>
            <p>Info@synurgenix.com</p>
            <p>+16138690851</p>
          </div>
          {/* <div className="flex mt-4 gap-3">
            {[LI].map((icon, index) => (
              <Link key={index} href={"https://www.linkedin.com/company/synurgenix/"} className="hover:opacity-80 transition-opacity">
                <Image src={icon} alt="social" className="w-6 h-6 md:w-auto md:h-auto" />
              </Link>
            ))}
          </div> */}
        </motion.div>
        <motion.div 
          className="pt-0 sm:pt-0 lg:pt-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ul className={`${interSans.className} font-light text-[#6D6D6D]`}>
            <li className="text-[#80C41F] text-xl md:text-2xl font-semibold mb-4 md:mb-6">Company</li>
            {[
              { href: "/about", label: "About Us" },
              { href: "/contact-us", label: "Contact Us" },
              { href: "/coverage", label: "Our Coverage" },
              { href: "https://www.linkedin.com/company/synurgenix/", label: "LinkedIn" },
            ].map((item, index) => (
              <li 
                key={index}
                className="text-[#6D6D6D] text-base md:text-lg font-light mb-3 md:mb-4 hover:text-[#002A68] transition-colors"
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div 
          className="pt-0 sm:pt-0 lg:pt-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ul className={`text-[#6D6D6D]`}>
            <li className="text-[#80C41F] text-xl md:text-2xl font-semibold mb-4 md:mb-6">Services</li>
            {[
              { href: "/infrastructure-services", label: "IT Infrastructure" },
              { href: "/wireless-survey", label: "Wireless Survey" },
              { href: "/application-development", label: "Application Deployments" },
              { href: "/fulltime-resources-allocation", label: "Full-Time Resources Allocation" },
            ].map((item, index) => (
              <li
                key={index}
                className={`text-inherit text-base md:text-lg font-light mb-3 md:mb-4 hover:text-[#002A68] transition-colors ${interSans.className}`}
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div 
          className="col-span-1 sm:col-span-2 lg:col-span-1"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p
            className={`text-[#80C41F] text-lg ${interSans.className} font-semibold mb-2 md:mb-4`}
          >
            Stay Updated with Our Insights
          </p>
          <p className="text-[#6D6D6D] text-sm md:text-base pb-4 md:pb-6">
            Join our newsletter for trends, tips, and exclusive offers!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 sm:relative w-full max-w-md">
            <div className="relative flex-1">
              <Image src={EMAIL} alt="email" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full py-3 pl-12 pr-4 border border-[#e7e7e7] rounded-xl sm:rounded-r-none focus:outline-none focus:ring-2 focus:ring-[#86b93e] transition-all duration-300 text-sm md:text-base"
              />
            </div>
            <button
              className={`flex items-center justify-center gap-1.5 h-[46px] sm:h-auto rounded-xl sm:rounded-l-none sm:rounded-r-xl px-5 bg-[#86b93e] text-white text-sm md:text-base font-semibold ${interSans.className} hover:bg-[#7aab38] transition-colors active:scale-[0.98]`}
            >
              Send
              <Image src={NEW} alt="send" className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
      <hr
        style={{ borderColor: "#E7E7E7" }}
        className="max-w-full mx-5 lg:mx-auto lg:max-w-7xl"
      />
      <motion.div 
        className="flex gap-y-4 flex-col md:flex-row items-center justify-center mx-auto max-w-7xl px-5 lg:px-0 py-6 md:py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p
          className={`text-[#6D6D6D] text-sm md:text-lg font-light ${interSans.className} text-center md:text-left`}
        >
          © 2025 Synurgenix. All Rights Reserved.
        </p>
        {/* <ul className={`flex gap-6 md:gap-9 text-[#6D6D6D]`}>
          {[
            { href: "/blog", label: "Blog" },
            { href: "/case-studies", label: "Case Studies" },
            { href: "/faqs", label: "FAQ's" },
          ].map((item, index) => (
            <li
              key={index}
              className={`text-inherit text-sm md:text-lg font-light hover:text-[#002A68] transition-colors ${interSans.className}`}
            >
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul> */}
      </motion.div>
    </footer>
  );
};

export default Footer;
