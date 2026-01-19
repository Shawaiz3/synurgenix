"use client";
import { Inter } from "next/font/google";
import NEW from "@/public/north_east_white.svg";
import Image from "next/image";
import { motion } from "motion/react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["500", "300"],
});

const Form = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`grid border-1 border-[#E7E7E7] rounded-2xl p-6 max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6 md:col-span-2 ${interSans.className}`}
    >
      <div className="sm:col-span-3">
        <label
          htmlFor="first-name"
          className="block text-base font-medium text-gray-900"
        >
          First name
        </label>
        <div className="mt-2">
          <input
            id="first-name"
            name="first-name"
            type="text"
            placeholder="Enter your first name"
            autoComplete="given-name"
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6"
          />
        </div>
      </div>

      <div className="sm:col-span-3">
        <label
          htmlFor="last-name"
          className="block text-base font-medium text-gray-900"
        >
          Last name
        </label>
        <div className="mt-2">
          <input
            id="last-name"
            name="last-name"
            type="text"
            placeholder="Enter your last name"
            autoComplete="family-name"
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6"
          />
        </div>
      </div>
      <div className="sm:col-span-3">
        <label
          htmlFor="email"
          className="block text-base font-medium text-gray-900"
        >
          Email address
        </label>
        <div className="mt-2">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6"
          />
        </div>
      </div>

      <div className="sm:col-span-3">
        <label
          htmlFor="Phone Number"
          className="block text-base font-medium text-gray-900"
        >
          Phone number
        </label>
        <div className="mt-2 flex rounded-lg border border-gray-300 focus-within:border-[#FF8157] overflow-hidden">
          {/* Country Code */}
          <select
            name="countryCode"
            className="bg-gray-100 px-3 text-gray-900 text-sm outline-none"
          >
            <option value="+1">🇨🇦 +1</option>
            <option value="+1">🇺🇸 +1</option>
            <option value="+44">🇬🇧 +44</option>
            <option value="+61">🇦🇺 +61</option>
            <option value="+92">🇵🇰 +92</option>
            <option value="+91">🇮🇳 +91</option>
          </select>

          <input
            id="Phone Number"
            name="Phone Number"
            type="tel"
            placeholder="Enter your phone"
            autoComplete="tel"
            className="flex-1 px-3 py-3 text-base text-gray-900 outline-none placeholder:text-[#6d6d6d] sm:text-sm/6"
          />
        </div>
      </div>

      <div className="sm:col-span-full">
        <label
          htmlFor="subject"
          className="block text-sm/6 font-medium text-gray-900"
        >
          Subject
        </label>
        <div className="mt-2">
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="Enter your subject"
            autoComplete="subject"
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6"
          />
        </div>
      </div>

      <div className="sm:col-span-full">
        <label
          htmlFor="message"
          className="block text-sm/6 font-medium text-gray-900"
        >
          Message
        </label>
        <div className="mt-2">
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Enter your message"
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6 transition-all duration-300"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(0, 42, 104, 0.3)" }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className={`flex mt-8 items-center justify-center gap-1.5 w-full h-14 rounded-[10px] px-[18px] bg-[#002A68] text-white text-base font-semibold ${interSans.className} hover:bg-[#001d47] transition-colors`}
        >
          Contact Us
          <Image src={NEW} alt="send" />
        </motion.button>
        <p className="text-[#6d6d6d] mt-8 font-light">
          We value your privacy. Your information will be kept confidential and
          only used to respond to your inquiry.
        </p>
      </div>
    </motion.div>
  );
};

export default Form;
