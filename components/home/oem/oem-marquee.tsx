import Image from "next/image";
import Marquee from "react-fast-marquee";
import Blancco from "@/public/blancco.svg";
import MICRO from "@/public/microsoft.svg";
import EMC from "@/public/emc.svg";
import ENK from "@/public/enkahu.svg";
import DLINK from "@/public/dlink1.svg";
import FUJI from "@/public/fuji.svg";
import Fortinet from "@/public/fortinet.svg";
import Cisco from "@/public/cisco.svg";
import Ibm from "@/public/ibm.svg";
import Imac from "@/public/imac.svg";
import Crestron from "@/public/crestron.svg";

const OemMarquee = () => {
  return (
    <Marquee>
      <Image className="mx-10" src={Cisco} alt="cisco" />
      <Image className="mx-10" src={Ibm} alt="ibm" />
      <Image className="mx-10" src={MICRO} alt="microsoft" />
      <Image className="mx-10" src={Imac} alt="imac" />
      <Image className="mx-10" src={Crestron} alt="crestron" />
      <Image className="mx-10" src={EMC} alt="emc" />
      <Image className="mx-10" src={ENK} alt="enkahu" />
      <Image className="mx-10" src={DLINK} alt="dlink" />
      <Image className="mx-10" src={FUJI} alt="fuji" />
      <Image className="mx-10" src={Blancco} alt="blancco" />
      <Image className="mx-10" src={Fortinet} alt="fortinet" />
    </Marquee>
  );
};

export default OemMarquee;
