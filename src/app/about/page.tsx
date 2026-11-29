import { pageMetadata } from "@/lib/seo";
import { BusinessModel } from "@/components/about/BusinessModel";
import { InquiryCta } from "@/components/home/InquiryCta";
import { ProvenanceSection } from "@/components/home/ProvenanceSection";

export const metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <ProvenanceSection headingLevel="h1" />
      <BusinessModel />
      <InquiryCta
        heading="Begin Your Footwear Project"
        body="Whether you are developing a new collection or expanding an existing range, share your ideas, design references or production requirements with our team. We can discuss suitable styles, leather options, branding, quantities and the next steps for your project."
        note="A technical pack is not required for an initial discussion. You can begin with a reference image, existing shoe or a brief description of your concept."
        footnote="Shipping arrangements are confirmed individually for each order."
      />
    </>
  );
}
