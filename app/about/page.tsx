import HeroAbout from "@/components/about-us/hero-about/hero-about";
import Who from "@/components/about-us/who-we-are/who";
import WhyUsAbout from "@/components/about-us/why-us-about/why-us-about";
import Vision from "@/components/about-us/vision/vision";
import Grow from "@/components/shared/grow";

const AboutPage = () => {
  return (
    <div>
      <HeroAbout />
      <Who />
      <WhyUsAbout />
      <Vision />
      <Grow image="promo.webp" />
    </div>
  );
};

export default AboutPage;
