import { Container } from "@/components/ui/Container";

const capacity = [
  { label: "Minimum Order", value: "12 Pairs", note: "Per design and colour." },
  { label: "Bulk Production", value: "2–4 Weeks", note: "Following sample approval and confirmation of production arrangements." },
];

const blueprint = [
  {
    icon: "architecture",
    title: "Sizing & Fit",
    text: "Standard UK sizes 6–12, with mixed size assortments and half sizes available. Additional sizing and fit requirements can be discussed for individual projects.",
  },
  {
    icon: "verified",
    title: "Hand-Stitched Welt",
    text: "Traditional Goodyear welted construction, with the welt stitched by hand using established shoemaking techniques.",
  },
  {
    icon: "history_edu",
    title: "Our Workshop",
    text: "Skilled craftsmen carry out each stage of footwear construction, with ongoing supervision and quality review by the Mahikaar team.",
  },
  {
    icon: "diamond",
    title: "Material Selection",
    text: "Carefully selected leathers, textures and finishes, chosen according to each design's requirements and material availability.",
  },
];

export function ManufacturingIntro() {
  return (
    <section className="w-full bg-surface section-standard">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-12">
          <div className="lg:col-span-8 min-w-0 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="type-eyebrow uppercase text-secondary">
                Manufacturing &amp; Craft
              </span>
            </div>
            <h1 className="type-headline-xl text-on-surface measure-headline">
              Where Heritage Meets Craftsmanship
            </h1>
            <p className="type-body-lg text-on-surface-variant measure-intro">
              Rooted in traditional shoemaking techniques, our Goodyear welted footwear is crafted
              by hand with precision, patience and attention to detail. At our workshop, skilled
              craftsmen transform carefully selected leather into finished footwear through a
              series of considered processes. From preparing the first pattern to stitching the
              welt and completing the final polish, each stage reflects the discipline of
              traditional shoemaking. The Mahikaar team remains involved throughout production,
              reviewing construction, finishing and quality against the agreed specifications.
            </p>
          </div>

          <div className="lg:col-span-4 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 lg:self-end">
            {capacity.map((item) => (
              <div
                key={item.label}
                className="border-t border-outline-variant pt-5 min-w-0 flex flex-col gap-2"
              >
                <span className="type-eyebrow uppercase text-secondary">{item.label}</span>
                <span className="type-headline-sm text-on-surface">{item.value}</span>
                <span className="type-body-sm text-on-surface-variant">{item.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-10 pt-6">
          {blueprint.map((item) => (
            <div key={item.title} className="min-w-0 border-t border-outline-variant pt-6 space-y-3">
              <h2 className="type-headline-sm text-on-surface">{item.title}</h2>
              <p className="type-body-sm text-on-surface-variant">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
