import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { routes } from "@/lib/site";

export function WorkshopAccess() {
  return (
    <section
      id="workshop-visits"
      className="w-full bg-surface-container-low section-standard scroll-mt-24"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <Eyebrow>Direct Interaction</Eyebrow>
            <h2 className="type-headline-lg text-on-surface">
              Experience the Craftsmanship First-Hand
            </h2>
          </div>
          <div className="lg:col-span-7 min-w-0 measure-body space-y-5 type-body-md text-on-surface-variant leading-relaxed">
            <p>
              We believe that the quality of shoemaking is best understood
              through the materials, techniques and finished footwear. For
              international clients, video conversations, workshop photographs,
              production videos and physical samples provide opportunities to
              review our craftsmanship and discuss specific requirements.
            </p>
            <Link
              href={routes.contact}
              className="editorial-link inline-flex min-h-12 items-center type-body-sm"
            >
              Arrange a Conversation
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
