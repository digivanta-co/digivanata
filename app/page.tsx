import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { RdHeadingFx, ScrollProgress } from "@/components/redesign/primitives";
import RdHero from "@/components/redesign/RdHero";
import GoogleReviews from "@/components/GoogleReviews";
import RdMarquee from "@/components/redesign/RdMarquee";
import RdStory from "@/components/redesign/RdStory";

// Below-the-fold sections: still server-rendered (ssr defaults to true, so the
// HTML + SEO content ships), but their client JS is code-split into separate
// chunks that load/hydrate after the critical above-the-fold work.
const RdIntro = dynamic(() => import("@/components/redesign/RdIntro"));
const RdWhyNeed = dynamic(() => import("@/components/redesign/RdWhyNeed"));
const RdServices = dynamic(() => import("@/components/redesign/RdServices"));
const RdJourney = dynamic(() => import("@/components/redesign/RdJourney"));
const RdBigType = dynamic(() => import("@/components/redesign/RdBigType"));
const RdWhyDigivanta = dynamic(() => import("@/components/redesign/RdWhyDigivanta"));
const RdProcess = dynamic(() => import("@/components/redesign/RdProcess"));
const RdIndustries = dynamic(() => import("@/components/redesign/RdIndustries"));
const RdTools = dynamic(() => import("@/components/redesign/RdTools"));
const RdResults = dynamic(() => import("@/components/redesign/RdResults"));
const RdFaq = dynamic(() => import("@/components/redesign/RdFaq"));
const RdFinalCta = dynamic(() => import("@/components/redesign/RdFinalCta"));
import {
  RD_BIGTYPE_1,
} from "@/lib/redesign-data";
import { OrganizationJsonLd, WebPageJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { SEO_PAGES } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: { absolute: `${SEO_PAGES.home.title} | Digivanta` },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="rd">
      <OrganizationJsonLd />
      <WebSiteJsonLd />
      <WebPageJsonLd
        name={SEO_PAGES.home.title}
        description={SEO_PAGES.home.description}
        path="/"
      />
      <ScrollProgress />
      <RdHeadingFx />
      <RdHero />
      <RdMarquee />
      <RdStory />
      <RdIntro />
      <RdWhyNeed />
      <RdServices />
      <RdJourney />
      <RdBigType words={RD_BIGTYPE_1} accent={[3, 4, 5]} dark />
      <RdWhyDigivanta />
      <RdProcess />
      <RdIndustries />
      <RdTools />
    
      <RdResults />
      <GoogleReviews />
      <RdFaq />
      <RdFinalCta />
    </main>
  );
}
