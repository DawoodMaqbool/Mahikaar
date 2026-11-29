import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { routes } from "@/lib/site";

export function ContactHero() {
  return (
    <section className="w-full bg-surface section-standard">
      <Container>
        <div className="measure-body space-y-6">
          <h1 className="type-headline-xl text-on-surface measure-headline">Speak With Our Team</h1>
          <p className="type-body-lg text-on-surface-variant measure-intro">
            Have a question about made-to-order footwear, custom designs or private-label
            manufacturing? Get in touch with our team to discuss your requirements, explore
            production possibilities or learn more about working with Mahikaar.
          </p>
          <div className="space-y-4 pt-2">
            <p className="type-body-sm text-on-surface-variant">
              For a specific footwear project, you can share your details directly through our quotation form.
            </p>
            <Link href={routes.quote} className="action-primary">Request a Quote</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
