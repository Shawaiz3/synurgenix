import { NameProps } from "@/utils/types";
import { Inter } from "next/font/google";
import Image from "next/image";
const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["600"],
});

const Name = ({ name, src, isWhiteVariant, isPromotion, customColor }: NameProps & { customColor?: string }) => {
  if (isWhiteVariant) {
    return (
      <span
        className={`text-[16px] md:text-base text-sm leading-5 ${interSans.className} font-semibold text-white inline-block whitespace-nowrap`}
      >
        {name}
      </span>
    );
  }
  return (
    <span
      className={`text-[16px] md:text-base text-sm leading-5 ${interSans.className} font-semibold inline-block whitespace-nowrap`}
      style={{ color: customColor || "#002A68" }}
    >
      {name}
    </span>
  );
};

export default Name;
