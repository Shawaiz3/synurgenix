"use client";
import { Inter } from "next/font/google";
import NEW from "@/public/north_east_white.svg";
import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["500", "300"],
});

const Form = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const formElement = e.currentTarget;
    
    // Check if form is valid
    if (!formElement.checkValidity()) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    
    try {
      // Submit form to Web3Forms
      const formData = new FormData(formElement);
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      // Show success popup
      setShowSuccess(true);
      
      // Reset form fields
      formElement.reset();
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  return (
    <>
      {/* Success Popup */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-4 bg-gradient-to-r from-green-400 to-green-500 rounded-xl shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <svg
                className="w-4 h-4 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white">Success!</p>
              <p className="text-sm text-green-50">Your message has been sent successfully.</p>
            </div>
          </div>
        </motion.div>
      )}

      <form
        method="POST"
        action="https://api.web3forms.com/submit"
        className="w-full"
        onSubmit={handleSubmit}
      >
        {/* Web3Forms Access Key - Replace with your actual access key from web3forms.com */}
        <input
          type="hidden"
          name="access_key"
          value="cb9cf0dd-4979-40c3-bab7-94a4b397cd23"
        />
      <input type="hidden" name="subject" value="Contact-Form Submission" />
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
          First name <span className="text-red-500">*</span>
        </label>
        <div className="mt-2">
          <input
            id="first-name"
            name="first-name"
            type="text"
            placeholder="Enter your first name"
            autoComplete="given-name"
            required
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6"
          />
        </div>
      </div>

      <div className="sm:col-span-3">
        <label
          htmlFor="last-name"
          className="block text-base font-medium text-gray-900"
        >
          Last name <span className="text-red-500">*</span>
        </label>
        <div className="mt-2">
          <input
            id="last-name"
            name="last-name"
            type="text"
            placeholder="Enter your last name"
            autoComplete="family-name"
            required
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6"
          />
        </div>
      </div>
      <div className="sm:col-span-3">
        <label
          htmlFor="email"
          className="block text-base font-medium text-gray-900"
        >
          Email address <span className="text-red-500">*</span>
        </label>
        <div className="mt-2">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            required
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6"
          />
        </div>
      </div>

      <div className="sm:col-span-3">
        <label
          htmlFor="Phone Number"
          className="block text-base font-medium text-gray-900"
        >
          Phone number <span className="text-red-500">*</span>
        </label>
        <div className="mt-2 flex rounded-lg border border-gray-300 focus-within:border-[#FF8157] overflow-hidden">
          {/* Country Code */}
          <select
            name="countryCode"
            className="bg-gray-100 px-3 text-gray-900 text-sm outline-none"
            required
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
            required
            className="flex-1 px-3 py-3 text-base text-gray-900 outline-none placeholder:text-[#6d6d6d] sm:text-sm/6"
          />
        </div>
      </div>

      <div className="sm:col-span-full">
        <label
          htmlFor="subject"
          className="block text-sm/6 font-medium text-gray-900"
        >
          Subject <span className="text-red-500">*</span>
        </label>
        <div className="mt-2">
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="Enter your subject"
            autoComplete="subject"
            required
            className="block w-full rounded-lg bg-white px-3 py-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-[#6d6d6d] focus:outline-2 focus:-outline-offset-2 focus:outline-[#FF8157] sm:text-sm/6"
          />
        </div>
      </div>

      <div className="sm:col-span-full">
        <label
          htmlFor="message"
          className="block text-sm/6 font-medium text-gray-900"
        >
          Message <span className="text-red-500">*</span>
        </label>
        <div className="mt-2">
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Enter your message"
            required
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
    </form>
    </>
  );
};

export default Form;
