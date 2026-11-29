import { Container } from "@/components/ui/Container";

const terms = [
  {
    label: "Minimum Order",
    value: "12 Pairs",
    text: "Per design/article and colour.",
  },
  {
    label: "Sizes",
    value: "UK 6–12 Standard",
    text: "Mixed sizes and half sizes are available within an order. Other sizing requirements can be discussed.",
  },
  {
    label: "Sample Development",
    value: "Approximately 2–3 Weeks",
    text: "Following confirmation of the design and materials.",
  },
  {
    label: "Bulk Production",
    value: "Approximately 2–4 Weeks",
    text: "Following sample approval and confirmation of production arrangements, subject to workshop capacity and seasonal demand.",
  },
];

export function CommercialTerms() {
  return (
    <section id="minimum-orders" className="w-full bg-surface-container-low section-standard scroll-mt-20">
      <Container className="space-y-12">
        <div className="measure-body space-y-4">
          <span className="type-eyebrow uppercase text-secondary">
            Order Terms
          </span>
          <h2 className="type-headline-lg text-on-surface">
            Minimum Orders &amp; Production Timelines
          </h2>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-10">
          {terms.map((term) => (
            <div key={term.label} className="min-w-0 border-t border-outline-variant pt-6 space-y-3">
              <dt className="type-eyebrow uppercase text-secondary">
                {term.label}
              </dt>
              <dd className="space-y-2">
                <span className="block type-headline-sm text-on-surface">{term.value}</span>
                <span className="block type-body-sm text-on-surface-variant leading-relaxed">
                  {term.text}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="measure-body space-y-3 type-body-sm text-on-surface-variant leading-relaxed">
          <p>
            Bulk production begins once the specifications, sample and commercial arrangements are
            approved and the required advance payment has been received.
          </p>
          <p>
            All timelines are indicative and depend on design complexity, material availability and
            seasonal demand. Shipping arrangements and delivery expectations are confirmed for each
            order.
          </p>
        </div>
      </Container>
    </section>
  );
}
