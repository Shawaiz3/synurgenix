import Hero from "@/components/home/hero/hero";
import About from "@/components/home/about/about";
import Services from "@/components/home/services/services";
import WhyUs from "@/components/home/why us/why-us";
import News from "@/components/home/news/news";
import OEM from "@/components/home/oem/oem";
import Grow from "@/components/shared/grow";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <News />
      <OEM />
      <Grow image="promo.webp" />
    </div>
  );
};

export default Home;
