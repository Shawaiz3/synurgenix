"use client";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import MobileNavbar from "./nav-mobile";
import { useState, useEffect } from "react";
import HB from "@/public/hamburger menu.svg";
import Logo from "@/public/logoupdated.svg";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});
const Navbar = () => {
  const pathName = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <nav
        className={`mx-auto px-5 xl:px-0 max-w-7xl flex items-center justify-between py-2 md:py-3 ${interSans.className} transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        <Link href="/">
        <Image src={Logo} alt="logo" className="h-12 sm:h-16 md:h-22 w-auto" />
        </Link>
        {/* <h1 className="text-3xl font-bold text-white">Logo</h1> */}
        <div className="lg:flex hidden gap-10 text-white text-lg font-medium items-center">
          <Link
            href={"/"}
            className={`transition-all duration-200 hover:scale-105 ${
              pathName === "/" ? "bg-[#0A3C87] px-6 py-2 rounded-2xl" : null
            }`}
          >
            Home
          </Link>
          <Link
            href={"/about"}
            className={`transition-all duration-200 hover:scale-105 ${
              pathName === "/about"
                ? "bg-[#0A3C87] px-6 py-2 rounded-2xl"
                : null
            }`}
          >
            About
          </Link>
          <Link
            className={`transition-all duration-200 hover:scale-105 ${
              pathName === "/our-services"
                ? "bg-[#0A3C87] px-6 py-2 rounded-2xl"
                : null
            }`}
            href={"/our-services"}
          >
            Services
          </Link>
          {/* <Link href={"/blog"}>Blog</Link> */}
          <Link
            href={"/coverage"}
            className={`transition-all duration-200 hover:scale-105 ${
              pathName === "/coverage"
                ? "bg-[#0A3C87] px-6 py-2 rounded-2xl"
                : null
            }`}
          >
            Our Coverage
          </Link>
        </div>
        <Link
          href={"/contact-us"}
          className="gap-3 hidden md:flex bg-white px-6 py-3 rounded-xl text-[#0A3C87] transition-all duration-200 hover:scale-105 hover:shadow-lg"
        >
          Contact us{" "}
          <Image src={"/north_east.svg"} alt="arrow" width={24} height={24} />
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
        >
          <Image
            src={HB}
            alt="menu"
            className="w-6 h-6"
          />
        </button>
      </nav>
      <MobileNavbar isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default Navbar;
