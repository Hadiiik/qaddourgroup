import Image from "next/image";
import Hero from "./components/sections/Hero";
import TrustBar from "./components/sections/TrustBar";
import WhyQaddour from "./components/sections/WhyQaddour";
import Products from "./components/sections/Products";
import Wholesale from "./components/sections/Wholesale";
import HowWeWork from "./components/sections/HowWeWork";
import { ArticlesSection } from "./components/sections/ArticlesSection";
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Products />
      <ArticlesSection />
      <WhyQaddour />
      <Wholesale />
      {/* <HowWeWork/> */}
    </>
  );
}
