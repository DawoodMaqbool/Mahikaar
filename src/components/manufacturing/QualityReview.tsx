import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const stages = [
  {
    title: "Pattern & Material Preparation",
    points: [
      "Pattern and design accuracy",
      "Correct leather selection",
      "Cutting precision",
      "Component consistency",
    ],
  },
  {
    title: "Upper Preparation & Stitching",
    points: [
      "Leather panel alignment",
      "Stitching consistency and workmanship",
      "Brogue perforations and decorative detailing",
      "Overall upper construction",
    ],
  },
  {
    title: "Lasting & Welt Construction",
    points: [
      "Shoe shape and proportions",
      "Lasting consistency",
      "Welt stitching and visible workmanship",
      "Alignment with approved specifications",
    ],
  },
  {
    title: "Sole & Heel Finishing",
    points: [
      "Sole attachment",
      "Heel positioning and alignment",
      "Edge and waist finishing",
      "Overall construction and finishing quality",
    ],
  },
  {
    title: "Final Inspection",
    points: [
      "Consistency between left and right shoes",
      "Overall shape and appearance",
      "Leather surface and finishing",
      "Branding and size accuracy",
      "Conformity with the approved sample and agreed specifications",
    ],
  },
];

export function QualityReview() {
  return (
    <section
      id="quality-review"
      className="w-full bg-surface section-standard scroll-mt-24"
    >
      <Container className="space-y-12">
        <div className="measure-body space-y-4">
          <Eyebrow>Our Quality Inspection</Eyebrow>
          <h2 className="type-headline-lg text-on-surface">
            Attention to Detail at Every Stage
          </h2>
          <p className="type-body-md text-on-surface-variant leading-relaxed">
            Quality is considered throughout the shoemaking process, not only
            when a pair is complete. Our workshop reviews workmanship during
            production, while the Mahikaar team remains involved in checking
            construction details and consistency with the approved
            specifications.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-12">
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className="min-w-0 border-t border-outline-variant pt-6 space-y-4"
            >
              <span className="type-headline-md text-secondary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="type-headline-sm text-on-surface">
                {stage.title}
              </h3>
              <ul className="space-y-2 type-body-sm text-on-surface-variant leading-relaxed">
                {stage.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1 h-1 rounded-full bg-secondary shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
