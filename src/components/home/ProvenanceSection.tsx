import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const qualityMatrix = [
  {
    term: "Handcrafted Construction",
    detail: "Traditional shoemaking techniques carried out by skilled craftsmen.",
    icon: "pan_tool",
  },
  {
    term: "Goodyear Welted",
    detail: "Hand-executed welted construction, with an emphasis on precision and structural integrity.",
    icon: "straighten",
  },
  {
    term: "Considered Materials",
    detail: "Leather types, textures and finishes selected according to each design's requirements.",
    icon: "layers",
  },
  {
    term: "Your Brand Identity",
    detail: "Private-label branding and customisation aligned with your collection.",
    icon: "eco",
  },
];

const metrics = [
  { value: "12 Pairs", label: "Minimum per Design & Colour" },
  { value: "2–3 Weeks", label: "Sample Development" },
  { value: "2–4 Weeks", label: "Bulk Production" },
  { value: "Goodyear Welted by Hand", label: "Construction" },
];

type ProvenanceSectionProps = {
  /** "h1" when this section opens a page (About), "h2" when it sits inside one (Home). */
  headingLevel?: "h1" | "h2";
  /** The homepage shows the story only; the About page also shows the details panel and key figures. */
  compact?: boolean;
};

export function ProvenanceSection({
  headingLevel: Heading = "h2",
  compact = false,
}: ProvenanceSectionProps ) {
  if (compact) {
    return (
      <section className="w-full bg-surface-container-low section-standard">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-5 space-y-5 min-w-0">
            <Eyebrow>Our Workshop</Eyebrow>
            <Heading className="type-headline-lg text-on-surface measure-headline">
              Made by Our Own Shoemaking Team.
            </Heading>
          </div>
          <div className="lg:col-span-7 space-y-5 min-w-0">
            <p className="type-body-lg text-on-surface-variant measure-intro">
              Mahikaar is a footwear workshop in Lahore, Pakistan. Our own shoemaking team
              stays involved from pattern cutting to the finished shoe.
            </p>
            <p className="type-body-md text-on-surface-variant measure-body">
              Each pair is made by hand to the agreed specification. We confirm materials,
              finishes and customisation before production begins, with clear communication
              throughout your order.
            </p>
          </div>
        </Container>
      </section>
    );
  }
  return (
    <section className="w-full bg-surface section-standard">
      <Container>
        <div className="measure-body space-y-6">
          <Eyebrow>About Mahikaar</Eyebrow>
          <Heading className="type-headline-xl text-on-surface measure-headline">
            Rooted in Craftsmanship. Made for Your Brand.
          </Heading>
          <p className="type-body-lg text-on-surface-variant measure-intro">
            Mahikaar brings traditional shoemaking craftsmanship to contemporary footwear
            brands, boutiques and retailers seeking made-to-order Goodyear welted leather
            footwear. Based in Lahore, Pakistan, we work with skilled craftsmen who construct
            footwear by hand, combining established techniques, carefully selected materials
            and attention to detail.
          </p>
          <p className="type-body-md text-on-surface-variant">
            Our role extends beyond coordinating production. We remain involved throughout the
            process, from reviewing design requirements and material selection to overseeing
            workmanship and final inspection. Our focus is straightforward: to deliver footwear
            that reflects your brand&apos;s design, specifications and expectations.
          </p>
        </div>

        <div className="mt-12 lg:mt-16 space-y-6">
          <h2 className="type-headline-md text-on-surface">What Defines Our Footwear</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-8">
            {qualityMatrix.map((item) => (
              <div key={item.term} className="min-w-0 border-t border-outline-variant pt-5 space-y-3">
                <dt className="type-headline-sm text-on-surface">{item.term}</dt>
                <dd className="type-body-sm text-on-surface-variant">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 lg:mt-16 space-y-6">
          <h2 className="type-headline-md text-on-surface">Planning Your Order</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-8">
            {metrics.map((metric) => (
              <div key={metric.label} className="min-w-0 space-y-2">
                <dt className="type-body-sm text-on-surface-variant">{metric.label}</dt>
                <dd className="type-headline-sm text-on-surface">{metric.value}</dd>
              </div>
            ))}
          </dl>
          <p className="type-body-sm text-on-surface-variant measure-body">
            Timelines are indicative. Sample development follows confirmation of the design and
            materials, while bulk production begins after sample approval, agreement of
            specifications and commercial arrangements. Production schedules depend on design
            complexity, material availability and seasonal demand.
          </p>
        </div>
      </Container>
    </section>
  );
}
