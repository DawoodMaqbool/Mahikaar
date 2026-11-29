import { Icon } from "@/components/ui/Icon";

/*
 * Contact-related panels shared by the Request a Quote sidebar and the Contact page.
 * Each takes an optional className so the parent controls layout (spacing, grid span).
 */

const commitments = [
  {
    title: "Sample Approval",
    text: "Bulk production proceeds only after your team has approved the sample and agreed specifications.",
  },
  {
    title: "Specification Review",
    text: "We review your design references, technical packs, materials and production requirements with you before proceeding, ensuring specifications are clearly understood and agreed.",
  },
  {
    title: "Shipping & Delivery",
    text: "Shipping arrangements, delivery expectations and related details are discussed and confirmed individually for each order.",
  },
];

export function InstitutionalCommitments({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-surface-container p-8 space-y-6 shadow-xs ${className}`}>
      <div className="flex items-center gap-3">
        <Icon name="verified_user" className="text-secondary text-[24px]" />
        <h2 className="type-label-md uppercase tracking-wider text-on-surface">
          Our Commitments
        </h2>
      </div>
      <div className="space-y-6">
        {commitments.map((item) => (
          <div key={item.title} className="space-y-1.5">
            <h3 className="type-headline-sm text-on-surface">{item.title}</h3>
            <p className="type-body-sm text-on-surface-variant leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactDetails({
  className = "",
  showLocation = false,
}: {
  className?: string;
  /** Selects the Contact page wording, which also states where the workshop is; the quote sidebar keeps its own copy. */
  showLocation?: boolean;
}) {
  return (
    <div className={`bg-surface-container-high p-8 space-y-6 shadow-xs ${className}`}>
      <span className="type-label-sm uppercase tracking-[0.2em] text-secondary block">
        Get in Touch
      </span>
      <div className="space-y-3">
        <h2 className="type-headline-sm text-on-surface">Private Label Enquiries</h2>
        <p className="type-body-sm text-on-surface-variant leading-relaxed">
          {showLocation
            ? "Our team handles enquiries directly, coordinating design requirements, production details and communication throughout your project. Our workshop is located in Lahore, Pakistan."
            : "Our team handles private-label enquiries directly, coordinating discussions about designs, materials, production and project requirements."}
        </p>
      </div>
      <div className="space-y-2 pt-2">
        <span className="type-label-sm uppercase tracking-widest text-outline block">
          Email &amp; Phone
        </span>
        <p className="type-body-md text-on-surface font-medium">
          <a href="mailto:b2b@mahikaratelier.com" className="hover:text-secondary transition-colors">
            b2b@mahikaratelier.com
          </a>
        </p>
        <p className="type-body-md text-on-surface font-medium">
          <a href="tel:+924235789840" className="hover:text-secondary transition-colors">
            +92 (42) 3578-9840
          </a>
        </p>
      </div>
      <div id="visits" className="pt-4 bg-surface p-4 shadow-xs space-y-2 scroll-mt-24">
        <h3 className="type-label-md uppercase tracking-wider text-secondary">Photos, Videos &amp; Samples</h3>
        <p className="type-body-sm text-on-surface-variant">
          Video calls, workshop photographs, production videos and physical samples are
          available as ways to review our footwear and discuss requirements.
        </p>
      </div>
    </div>
  );
}
