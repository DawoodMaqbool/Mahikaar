import { Container } from "@/components/ui/Container";

export function PrivateLabelIntro() {
  return (
    <section className="w-full bg-surface section-standard">
      <Container>
        <div className="measure-body space-y-6">
          <p className="type-eyebrow uppercase text-secondary">
            Private Label
          </p>
          <h1 className="type-headline-xl text-on-surface measure-headline">
            Footwear Made for Your Brand
          </h1>
          <p className="type-body-lg text-on-surface-variant measure-intro">
            We produce made-to-order Goodyear welted footwear for international menswear labels,
            boutiques and premium footwear brands. Combining traditional shoemaking techniques
            with skilled craftsmanship, our workshop constructs footwear by hand according to
            your designs, material preferences and branding requirements.
          </p>
        </div>
      </Container>
    </section>
  );
}
