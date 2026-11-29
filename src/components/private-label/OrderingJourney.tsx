import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { routes } from "@/lib/site";

const stages = [
  {
    icon: "draw",
    title: "Share Your Requirements",
    text: "Share your design references, technical pack, physical sample or original footwear concept. We discuss your intended collection, order quantities, size assortment, design preferences and branding requirements.",
    footnote: "Your Brief",
  },
  {
    icon: "palette",
    title: "Design & Material Selection",
    text: "Together, we establish the footwear design, leather selection, colours, soles, finishing details, accessories and branding. Material availability, technical feasibility, specifications and pricing are confirmed before proceeding.",
    footnote: "Specifications Agreed",
  },
  {
    icon: "content_cut",
    title: "Sample Development",
    text: "Our workshop creates a physical sample based on the agreed design and specifications, allowing you to evaluate materials, construction and finish before committing to bulk production.",
    footnote: "Your Sample",
  },
  {
    icon: "verified",
    title: "Sample Review & Approval",
    text: "Review the sample for design accuracy, fit, leather quality, finishing and construction details. Any necessary refinements are discussed and agreed before production begins.",
    footnote: "Your Approval",
  },
  {
    icon: "inventory_2",
    title: "Made-to-Order Production",
    text: "Following sample approval and confirmation of commercial arrangements, our craftsmen begin producing your order using hand-executed Goodyear welt construction. Each pair is made according to the approved design and agreed specifications.",
    footnote: "Made to Order",
  },
  {
    icon: "fact_check",
    title: "Production Supervision & Quality Inspection",
    text: "Our team remains involved throughout manufacturing, from pattern cutting and leather preparation to construction and final finishing. Mahikaar team inspect the completed order against the approved sample and specifications.",
    footnote: "Throughout Production",
    href: `${routes.manufacturing}#quality-review`,
  },
  {
    icon: "local_shipping",
    title: "Final Review & Dispatch",
    text: "Following the final quality review, your completed order is prepared for shipment. Packaging, shipping arrangements and dispatch details are confirmed for each project.",
    footnote: "Arranged per Order",
  },
];

export function OrderingJourney() {
  return (
    <section
      id="how-it-works"
      className="w-full bg-surface section-standard scroll-mt-20"
    >
      <Container>
        <div className="measure-body mb-10 lg:mb-12 space-y-4">
          <p className="type-eyebrow uppercase text-secondary">How It Works</p>
          <h2 className="type-headline-lg text-on-surface tracking-tight">
            From Enquiry to Dispatch
          </h2>
          <p className="type-body-md text-on-surface-variant leading-relaxed">
            A structured seven-stage process, from your initial brief to the
            finished order. Each stage is coordinated with your brand to ensure
            clarity in specifications, production and quality expectations.
          </p>
        </div>

        <ol className="space-y-0">
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className="min-w-0 border-t border-outline-variant py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
            >
              <span className="md:col-span-1 type-headline-md text-secondary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="md:col-span-8 min-w-0">
                <h3 className="type-headline-sm text-on-surface mb-3">
                  {stage.title}
                </h3>
                <p className="type-body-md text-on-surface-variant measure-body">
                  {stage.text}
                </p>
                {stage.href && (
                  <Link
                    href={stage.href}
                    className="editorial-link mt-4 inline-flex min-h-12 items-center type-body-sm"
                  >
                    Our quality inspection
                  </Link>
                )}
              </div>
              <div className="md:col-span-3 type-body-sm text-secondary md:pt-1">
                {stage.footnote}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
