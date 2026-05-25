import Layout from "@/react-app/components/Layout";
import HeroSection from "@/react-app/components/home/HeroSection";
import AboutSection from "@/react-app/components/home/AboutSection";
import ProductCapabilities from "@/react-app/components/home/ProductCapabilities";
import WhyMedroverz from "@/react-app/components/home/WhyMedroverz";
import CallToAction from "@/react-app/components/home/CallToAction";

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <ProductCapabilities />
      <WhyMedroverz />
      <CallToAction />
    </Layout>
  );
}
