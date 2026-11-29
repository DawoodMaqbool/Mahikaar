import { Container } from "@/components/ui/Container";

const additionalOptions = [
  {
    icon: "layers",
    title: "Sole Type & Colour",
    text: "Sole specifications and colour options selected to complement your footwear design.",
  },
  {
    icon: "gesture",
    title: "Thread Colour & Type",
    text: "Stitching details customised to coordinate with or contrast against the selected leather.",
  },
  {
    icon: "hardware",
    title: "Buckles & Accessories",
    text: "Selected buckles and accessories to suit the design and construction requirements.",
  },
  {
    icon: "palette",
    title: "Leather & Colour Choices",
    text: "Leather types, colours and finishes selected according to the intended collection.",
  },
  {
    icon: "inventory_2",
    title: "Branded Packaging",
    text: "Custom shoe boxes and dust bags may be arranged separately, subject to available options and agreed costs.",
  },
  {
    icon: "tune",
    title: "Other Design Adjustments",
    text: "Additional design refinements can be discussed according to technical feasibility and production requirements.",
  },
];

export function Customisation() {
  return (
    <section
      id="customisation"
      className="w-full bg-surface section-standard scroll-mt-20"
    >
      <Container className="space-y-12">
        <div className="measure-body space-y-4">
          <span className="type-eyebrow uppercase text-secondary">
            Branding &amp; Design
          </span>
          <h2 className="type-headline-lg text-on-surface">
            Private Label &amp; Customisation
          </h2>
          <p className="type-body-md text-on-surface-variant">
            Your footwear collection should reflect your brand&apos;s identity. We
            accommodate client branding and selected design customisations, from
            leather and stitching choices to sole finishes and accessories.
            Specifications are reviewed and agreed before production.
          </p>
        </div>

        <div className="border-t border-outline-variant pt-6 measure-body">
          <div className="space-y-1">
            <span className="type-eyebrow uppercase text-secondary block">
              Included in the Usual Price
            </span>
            <h3 className="type-headline-sm text-on-surface">
              Client Logo Application
            </h3>
            <p className="type-body-sm text-on-surface-variant leading-relaxed">
              Your brand&apos;s logo can be incorporated into the footwear at no
              additional charge under our usual pricing. Placement and
              application methods, including insole branding, are confirmed
              according to the design.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="type-body-md font-medium text-on-surface">
            Additional Options, Confirmed per Project
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-10">
            {additionalOptions.map((item) => (
              <div
                key={item.title}
                className="border-t border-outline-variant pt-6 min-w-0 space-y-3"
              >
                <p className="type-eyebrow uppercase text-secondary">
                  {item.title === "Branded Packaging" ? "Branding" : item.title === "Leather & Colour Choices" ? "Materials" : "Footwear Design"}
                </p>
                <h4 className="type-headline-sm text-on-surface">
                  {item.title}
                </h4>
                <p className="type-body-sm text-on-surface-variant leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="measure-body type-body-sm text-on-surface-variant leading-relaxed">
          Standard customisations are generally accommodated within the usual
          pricing. Specialist materials, branded packaging and exceptional
          requirements may involve additional costs, confirmed before
          production.
        </p>
      </Container>
    </section>
  );
}
