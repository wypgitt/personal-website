import DeepField from "@/components/DeepField";
import Hero from "@/components/Hero";
import Story from "@/components/sections/Story";
import BuildingNow from "@/components/sections/BuildingNow";
import Range from "@/components/sections/Range";
import Writing from "@/components/sections/Writing";
import OffClock from "@/components/sections/OffClock";
import Talk from "@/components/sections/Talk";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      {/* Fixed background layers + the quiet HUD (canvas starfield, embers,
          the latent world, warm atmosphere, depth rail). */}
      <DeepField />

      <main>
        <Hero />
        <Story />
        <BuildingNow />
        <Range />
        <Writing />
        <OffClock />
        <Talk />
        <Footer />
      </main>
    </>
  );
}
