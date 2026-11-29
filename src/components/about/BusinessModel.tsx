import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { routes } from "@/lib/site";

const points = [
  {
    title: "What We Do",
    text: "We specialise in made-to-order Goodyear welted leather footwear for international menswear brands, boutiques, retailers and private-label businesses. Whether working from one of our reference styles or developing a client's own design, we focus on translating each brief into footwear that reflects the intended collection.",
  },
  {
    title: "How We Work",
    text: "Every project begins with an understanding of your design, materials, fit and branding requirements. Our team coordinates the agreed specifications and remains present throughout production, while skilled craftsmen undertake the shoemaking process. From initial preparation to final finishing, communication and quality oversight remain central to our approach.",
  },
  {
    title: "What You Can Expect",
    text: "A considered and transparent approach to footwear production, with clear communication about materials, specifications and indicative timelines. Mahikaar team review the completed order against the approved sample and agreed requirements before dispatch.",
  },
];

export function BusinessModel() {
  return (
    <section className="w-full bg-surface-container-low section-standard">
      <Container className="space-y-12">
        <div className="measure-body space-y-4">
          <Eyebrow>Working With Mahikaar</Eyebrow>
          <h2 className="type-headline-lg text-on-surface">
            From Your Vision to the Finished Shoe
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-10">
          {points.map((point) => (
            <div
              key={point.title}
              className="min-w-0 border-t border-outline-variant pt-6 space-y-4"
            >
              <h3 className="type-headline-sm text-on-surface">
                {point.title}
              </h3>
              <p className="type-body-md text-on-surface-variant">
                {point.text}
              </p>
            </div>
          ))}
        </div>

        <p className="type-body-sm text-on-surface-variant">
          Explore{" "}
          <Link href={routes.manufacturing} className="editorial-link">
            our manufacturing process
          </Link>{" "}
          or{" "}
          <Link href={routes.privateLabel} className="editorial-link">
            how ordering works
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
