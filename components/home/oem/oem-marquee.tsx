import Image from "next/image";
import Marquee from "react-fast-marquee";
import blancco from "@/public/blancco.svg";
import MICRO from "@/public/microsoft.svg";
import EMC from "@/public/emc.svg";
import ENK from "@/public/enkahu.svg";
import DLINK from "@/public/dlink1.svg";
import FUJI from "@/public/fuji.svg";

const OemMarquee = () => {
  return (
    <Marquee>
      <Image className="mx-10" src={MICRO} alt="microsoft" />
      <Image className="mx-10" src={EMC} alt="emc" />
      <Image className="mx-10" src={ENK} alt="enkahu" />
      <Image className="mx-10" src={DLINK} alt="dlink" />
      <Image className="mx-10" src={FUJI} alt="fuji" />
      <Image className="mx-10" src={blancco} alt="blancco" />
    </Marquee>
  );
};

export default OemMarquee;
