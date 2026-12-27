import { Suspense, lazy } from "react";
import type { City } from "@/data/seo";

const Contact = lazy(() => import("@/components/Contact"));

/** Quote form for inner pages, so visitors do not have to go back to the home page. */
const QuoteSection = ({ city, serviceSlug }: { city: City; serviceSlug?: string }) => (
  <Suspense fallback={<div id="contact" className="min-h-[900px]" />}>
    <Contact city={city} serviceSlug={serviceSlug} />
  </Suspense>
);

export default QuoteSection;
