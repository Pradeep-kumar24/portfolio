import Image from "next/image";
import HomeBanner from "../components/HomeBanner";
import HomeSkills from "@/components/HomeSkills/HomeSkills";
import HomeAbout from "@/components/HomeAbout/HomeAbout";
import HomeStudies from "@/components/HomeStudies/HomeStudies";
import Footer from "@/components/Footer/Footer";
import HomeSkillsCopy from "@/components/HomeSkillsCopy/HomeSkills";
import HomeWorks from "@/components/HomeWorks/HomeWorks";

export default function Home() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black">
      <HomeBanner />
      {/* <HomeSkills /> */}
      <HomeAbout />
      <HomeSkillsCopy />
      <HomeWorks />
      <HomeStudies />
      <Footer />
    </div>
  );
}
