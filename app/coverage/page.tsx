import Expanding from "@/components/coverage/expanding/expanding";
import HeroCoverage from "@/components/coverage/hero-coverage";
import Region from "@/components/coverage/region/region";
import AFRICA from "@/public/africa.webp";
import AFRICAMOB from "@/public/africaMobile.webp";
import ASIA from "@/public/asia.webp";
import ASIAMOB from "@/public/asiaMobile.webp";
import EU from "@/public/europe.webp";
import EU_MOB from "@/public/europeMobile.webp";
import AMERICAS from "@/public/americas.webp";
import AMERICASMOB from "@/public/americasMobile.webp";
import Grow from "@/components/shared/grow";

const Coverage = () => {
  return (
    <div>
      <HeroCoverage />
      <Expanding />
      <Region title="Africa" img={AFRICA} imgMobile={AFRICAMOB} />
      <Region title="Asia-Pacific" img={ASIA} imgMobile={ASIAMOB} />
      <Region title="Europe" img={EU} imgMobile={EU_MOB} />
      <Region title="Americas" img={AMERICAS} imgMobile={AMERICASMOB} />
      <Grow image="promo.webp" />
    </div>
  );
};

export default Coverage;
