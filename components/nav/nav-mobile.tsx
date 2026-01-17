"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dispatch, SetStateAction } from "react";
import Logo from "@/public/logoupdated.svg";
import { Inter } from "next/font/google";
const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["500"],
});

const MobileNavbar = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const pathName = usePathname();

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />
      {/* Drawer content - dark blue theme matching site */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-[280px] bg-gradient-to-b from-[#002A68] to-[#001a42] shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className={`${interSans.className} font-medium h-full flex flex-col`}>
          {/* Header with logo and close button */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <Image src={Logo} alt="logo" className="h-10 w-auto" />
            <button
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Close menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Navigation links */}
          <nav className="flex-1 py-4">
            <ul className="space-y-1">
              <li>
                <Link
                  href={"/"}
                  onClick={() => setIsOpen(false)}
                  className={`${
                    pathName === "/" 
                      ? "bg-white/20 text-white border-l-4 border-[#FF8157]" 
                      : "text-white/80 hover:bg-white/10 hover:text-white border-l-4 border-transparent"
                  } block px-6 py-3.5 transition-all duration-200`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href={"/about"}
                  onClick={() => setIsOpen(false)}
                  className={`${
                    pathName === "/about" 
                      ? "bg-white/20 text-white border-l-4 border-[#FF8157]" 
                      : "text-white/80 hover:bg-white/10 hover:text-white border-l-4 border-transparent"
                  } block px-6 py-3.5 transition-all duration-200`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href={"/our-services"}
                  onClick={() => setIsOpen(false)}
                  className={`${
                    pathName === "/our-services"
                      ? "bg-white/20 text-white border-l-4 border-[#FF8157]"
                      : "text-white/80 hover:bg-white/10 hover:text-white border-l-4 border-transparent"
                  } block px-6 py-3.5 transition-all duration-200`}
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href={"/coverage"}
                  onClick={() => setIsOpen(false)}
                  className={`${
                    pathName === "/coverage" 
                      ? "bg-white/20 text-white border-l-4 border-[#FF8157]" 
                      : "text-white/80 hover:bg-white/10 hover:text-white border-l-4 border-transparent"
                  } block px-6 py-3.5 transition-all duration-200`}
                >
                  Our Coverage
                </Link>
              </li>
            </ul>
          </nav>
          
          {/* Contact button at bottom */}
          <div className="p-6 border-t border-white/10">
            <Link
              href="/contact-us"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-[#FF8157] text-white py-3.5 rounded-xl font-semibold hover:bg-[#e6734d] transition-colors shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileNavbar;
