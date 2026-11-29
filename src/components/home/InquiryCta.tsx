import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { routes } from "@/lib/site";

type InquiryCtaProps = {
  headingLevel?: "h1" | "h2";
  /** Target of the Contact Us button. */
  consultationHref?: string;
  /** The Contact page already shows its details directly below, so it hides the Contact Us button. */
  showContactLink?: boolean;
  /** Copy overrides; the defaults are the Home page wording. */
  heading?: string;
  body?: string;
  note?: string;
  footnote?: string;
};

export function InquiryCta({
  headingLevel: Heading = "h2",
  consultationHref = routes.contact,
  showContactLink = true,
  heading = "Start Your Enquiry.",
  body = "Tell us about your range. We will discuss styles, materials, customisation and quantities with you.",
  note = "Not ready with a technical pack? Start with a design reference or a short description.",
  footnote = "Shipping is arranged per order.",
}: InquiryCtaProps) {
  return (
    <section className="w-full bg-ink text-surface section-standard border-t border-outline-variant/20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <Eyebrow tone="dark">B2B Enquiries</Eyebrow>
            <Heading className="type-headline-lg tracking-tight text-surface">
              {heading}
            </Heading>
            <p className="type-body-md text-outline-variant max-w-2xl leading-relaxed">
              {body}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
            <Link
              href={routes.quote}
              className="action-primary action-inverse w-full"
            >
              Request a Quote
            </Link>
            {showContactLink && (
              <Link
                href={consultationHref}
                className="action-secondary action-inverse w-full"
              >
                Contact Us
              </Link>
            )}
            <p className="type-body-sm text-outline-variant leading-relaxed">
              {note}
            </p>
          </div>
        </div>

        <p className="mt-16 pt-8 border-t border-surface/10 text-outline-variant type-body-sm">
          {footnote}
        </p>
      </Container>
    </section>
  );
}
