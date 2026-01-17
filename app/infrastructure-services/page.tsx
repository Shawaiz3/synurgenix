import InfrastructureHero from "@/components/services/infracture-services/hero-infrastracture";
import KeyOfferings from "@/components/services/shared/key-offerings";
import Solutions from "@/components/services/shared/solutions/solutions";
import Grow from "@/components/shared/grow";
import ServiceDetails from "@/components/services/shared/service-details";

const InfrastructureServicePage = () => {
  return (
    <div>
      <InfrastructureHero />
      <ServiceDetails
        name="Building a Digital Foundation"
        title="Where Ideas Evolve into Impact"
        description="At Synurgenix, our Infrastructure Services are meticulously designed to provide the foundational strength your organization needs to operate seamlessly, scale efficiently, and innovate continuously."
        nameColor="#FF8157"
      />
      <KeyOfferings
        description="In today's rapidly evolving digital landscape, a robust and resilient IT infrastructure is the bedrock of business success."
        title1="Infra Support"
        title2="Server and Storage Management"
        title3="Network Management"
        title4="Cloud Infrastructure Services"
        title5="Data Center Services"
        text1="Ensure continuous IT uptime through proactive monitoring, swift incident resolution, and 24/7 global support."
        text2="We manage server solutions: deployment, patching, performance, backups, and scalable storage, on-premise or cloud."
        text3="We manage network infrastructure: design, setup, and maintenance, including LAN/WAN, Wi-Fi, firewalls, and VPNs."
        text4="Our team delivers end-to-end cloud infrastructure services—from strategy and migration to ongoing management across IaaS, PaaS, and SaaS."
        text5="For organizations relying on traditional data centers, Synurgenix offers a full suite of data center services."
      />
      <Solutions />
      <Grow image="promo.webp" />
    </div>
  );
};

export default InfrastructureServicePage;
