import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Platform } from "@/components/sections/platform";
import { Capabilities } from "@/components/sections/capabilities";
import { Stages } from "@/components/sections/stages";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Owned } from "@/components/sections/owned";
import { Fit } from "@/components/sections/fit";
import { Faq } from "@/components/sections/faq";
import { Closing } from "@/components/sections/closing";
import { BookCall } from "@/components/kit";

// The page is a stack of screens on the taste-skill kit (public/assets):
// the hero alone on the first, every other section exactly one or two.
// type: software
// deal: hero centred, nav nav-centre (nav-cards re-dealt: no photographs),
//       close close-type, footer footer-columns, rhythm surface-pairs,
//       buttons tonal, mark stack, ground sky, effect painterly-landscape
// moments: marquee-row (#platform, its last row), liquid-type (#owned)
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Problem />
        <Platform />
        <Capabilities />
        <Stages />
        <HowItWorks />
        <Fit />
        <Faq />
        <Owned />
      </main>
      <Closing />
      {/* the phone's action bar: system.js shows it once the hero's button has scrolled away */}
      <nav className="actionbar" aria-label="Quick actions">
        <BookCall position="footer" />
      </nav>
    </>
  );
}
