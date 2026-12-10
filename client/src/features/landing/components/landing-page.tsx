import "../landing.css";
import { Cta } from "./cta";
import { Customise } from "./customise";
import { EyeTracker } from "./eye-tracker";
import { Faq } from "./faq";
import { Features } from "./features";
import { Hero, StackStrip } from "./hero";
import { LandingFooter } from "./landing-footer";
import { LandingHeader } from "./landing-header";
import { Steps } from "./steps";
import { Tagline } from "./tagline";
import { UnderTheHood } from "./under-the-hood";
import { VoiceSection } from "./voice-section";

/** The public marketing page shown at `/` to logged-out visitors. */
export function LandingPage() {
  return (
    <div className="pd-landing">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="bg" aria-hidden="true" />
      <LandingHeader />
      <main id="main">
        <Hero />
        <StackStrip />
        <Features />
        <Tagline />
        <VoiceSection />
        <Steps />
        <UnderTheHood />
        <Customise />
        <Faq />
        <Cta />
        <LandingFooter />
      </main>
      <EyeTracker />
    </div>
  );
}
