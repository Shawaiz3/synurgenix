import Name from "@/components/shared/name";
import { Anton, Inter } from "next/font/google";
import NE from "@/public/north_east.svg";
import Link from "next/link";
import Image from "next/image";
const antonSans = Anton({
  variable: "--font-anton-sans",
  subsets: ["latin"],
  weight: ["400"],
});
const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["600"],
});

const Promote = () => {
  return (
    <section
      className="py-12 md:py-24 bg-no-repeat bg-cover bg-center md:min-h-[700px] px-6 md:px-0"
      style={{ backgroundImage: 'url("/promo.webp")' }}
    >
      <div className="flex items-center flex-col text-center mb-4">
        <div 
          className={`${interSans.className}`}
          style={{
            height: '56px',
            borderRadius: '10px',
            border: '2px solid #FFFFFF',
            paddingTop: '12px',
            paddingRight: '24px',
            paddingBottom: '12px',
            paddingLeft: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: "16px",
            lineHeight: "100%",
            letterSpacing: "0px",
            color: '#FFFFFF',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            whiteSpace: 'nowrap',
          }}
        >
          GROW YOUR BUSINESS TODAY 🚀
        </div>
        <h2
          className={`max-w-5xl font-bold uppercase text-white ${antonSans.className}`}
          style={{
            fontSize: "72px",
            lineHeight: "88px",
            letterSpacing: "2px",
            marginTop: "24px",
            marginBottom: "16px",
          }}
        >
          Smart IT Solutions for Future-Ready Businesses
        </h2>
        <p
          className={`text-white text-center max-w-xs md:max-w-2xl ${interSans.className}`}
          style={{
            fontWeight: 600,
            fontSize: "20px",
            lineHeight: "32px",
            letterSpacing: "0px",
          }}
        >
          From cloud infrastructure to on-demand IT support, we help you grow.
          24/7 helpdesk, infrastructure management, and expert staffing.
        </p>
      </div>
      <div className="flex justify-center">
        <Link
          className={`bg-white hover:scale-105 transition-all ease-in-out text-[#0A3C87] text-nowrap gap-1 items-center font-bold max-w-fit mt-4 px-5 py-3 rounded-xl flex ${interSans.className}`}
          href={"/"}
        >
          Let's Optimize Your IT
          <Image src={NE} alt="arrow" />
        </Link>
      </div>
    </section>
  );
};

export default Promote;
