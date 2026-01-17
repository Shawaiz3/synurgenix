import { StatProps } from "@/utils/types";
import { Anton, Inter } from "next/font/google";
import SlotCounter from "react-slot-counter";
const antonSans = Anton({
  variable: "--font-anton-sans",
  subsets: ["latin"],
  weight: ["400"],
});
const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["300"],
});

const Stat = ({ title, description }: StatProps) => {
  return (
    <div className="mt-6 lg:mt-12 flex flex-col gap-1 md:gap-2 items-center px-2">
      {/* Stats Number - "500+" etc */}
      <div
        className={`uppercase text-[#FF8157] ${antonSans.className} text-4xl md:text-6xl lg:text-[92px] leading-tight md:leading-[1.1] lg:leading-[100px] tracking-[1px] md:tracking-[2px] text-center`}
      >
        <SlotCounter
          value={title}
          charClassName="font-anton"
          animateOnVisible={{
            triggerOnce: false,
            rootMargin: "0px 0px -100px 0px",
          }}
        />
      </div>

      {/* Stats Description - "Projects Completed" etc */}
      <p
        className={`${interSans.className} text-sm md:text-lg lg:text-2xl font-light leading-5 md:leading-7 lg:leading-[40px] text-center text-[#6D6D6D]`}
      >
        {description}
      </p>
    </div>
  );
};

export default Stat;
