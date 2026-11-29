import { Container } from "@/components/ui/Container";

const faqs = [
  {
    topic: "Minimum Order Quantity",
    question: "What is your minimum order quantity?",
    answer:
      "Our minimum order is 12 pairs per design/article and colour, with mixed sizes permitted within the batch. Standard UK sizes range from 6–12, including half sizes. Other sizing and fit requirements can be discussed for individual projects.",
  },
  {
    topic: "Lead Times",
    question: "What is the production turnaround?",
    answer:
      "Sample development typically takes 2–3 weeks following confirmation of the design and materials. Bulk production generally takes 2–4 weeks after sample approval, agreement of specifications and receipt of the required advance payment. Timelines are indicative and may vary depending on design complexity, material availability and seasonal demand. Shipping and delivery timelines are confirmed separately for each order.",
  },
  {
    topic: "Leather Options",
    question: "Which leathers can you work with?",
    answer:
      "We offer a range of leather types, textures and finishes, including vegetable-tanned, milled, aniline and pull-up leather. Additional materials, colours and specialist finishes can be discussed according to your design requirements. Availability, suitability and any additional costs are confirmed before production. See the Private Label page for the material options.",
  },
  {
    topic: "Branding & Customisation",
    question: "Can you produce footwear under our brand?",
    answer:
      "Yes. We offer private-label footwear manufacturing, with client logo application included in our usual pricing. Selected customisations, including leather choices, stitching, sole finishes and accessories, can be arranged according to the design. Branded shoe boxes, dust bags and exceptional material requirements can be discussed separately, with any additional costs confirmed in advance.",
  },
  {
    topic: "Enquiry Process",
    question: "What happens after I send an enquiry?",
    answer:
      "Our team reviews your design references, intended quantities, sizing, materials and branding requirements. We then discuss production feasibility, material availability, pricing and indicative timelines. Once the specifications and commercial arrangements are agreed, we proceed with sample development and the subsequent approval process.",
  },
];

export function ContactFaq() {
  return (
    <section className="w-full bg-surface-container-low section-standard">
      <Container className="space-y-10 lg:space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="type-headline-lg text-on-surface">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="type-body-sm text-on-surface-variant max-w-md">
            Find answers to common questions about minimum quantities, production timelines, materials, customisation and the enquiry process.
          </p>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, index) => (
            <article
              key={faq.question}
              className="min-w-0 border-t border-outline-variant py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10"
            >
              <span className="lg:col-span-3 type-eyebrow uppercase text-secondary">
                {String(index + 1).padStart(2, "0")} • {faq.topic}
              </span>
              <div className="lg:col-span-9 min-w-0 space-y-4 measure-body">
              <h3 className="type-headline-sm text-on-surface">
                {faq.question}
              </h3>
              <p className="type-body-md text-on-surface-variant">
                {faq.answer}
              </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
