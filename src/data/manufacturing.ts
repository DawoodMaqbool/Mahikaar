/**
 * What a piece of stage media actually is. "illustration" is shown with an "Illustration"
 * label so it is never mistaken for a photograph of real production; mark media
 * "workshop" only when it is a genuine Mahikaar workshop photograph or clip.
 */
export type MediaKind = "workshop" | "illustration";

/**
 * An image or short clip shown beside a manufacturing stage. The caption should say what
 * the stage involves. A stage with no `media` renders as text only; no placeholder is
 * shown. See catalogue-review/process-media-guide.md for the folder layout, naming and
 * file-format recommendations.
 */
export type StageMedia =
  | {
      type: "image";
      kind: MediaKind;
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "video";
      kind: MediaKind;
      src: string;
      poster: string;
      alt: string;
      caption?: string;
    };

export type BenchStage = {
  number: string;
  /** Short slug, also used as the media folder name: public/{images,videos}/process/<slug>/ */
  slug: string;
  phase: string;
  title: string;
  /** Short descriptor shown under the title. */
  subtitle: string;
  text: string;
  tags: string[];
  /** First item is the lead; any further items appear as a smaller row beneath it. */
  media?: StageMedia[];
};

export const benchStages: BenchStage[] = [
  {
    number: "01",
    slug: "design-and-preparation",
    phase: "Foundation",
    title: "Design & Preparation",
    subtitle: "Last Selection & Fit Development",
    text: "Every pair begins with the foundations of its shape and fit. Our craftsmen select an appropriate shoe last and prepare the patterns and specifications needed for construction. Established designs may use existing lasts, while additional last development can be considered for specific requirements.",
    tags: ["Last Selection", "Fit Development", "Patterns & Specifications"],
  },
  {
    number: "02",
    slug: "leather-selection",
    phase: "Material Selection",
    title: "Leather Selection",
    subtitle: "Material Selection & Matching",
    text: "The character of a finished shoe begins with the leather. Materials are selected according to the design, intended use, surface character and agreed specifications. Grain, texture, colour and finish are considered to achieve a consistent appearance across the order.",
    tags: ["Leather Selection", "Material Matching"],
    media: [
      {
        type: "image",
        kind: "illustration",
        src: "/images/process/leather-selection.png",
        alt: "Full-grain rolled leather hides, pattern shears, and swatch samples spread over a timber worktable",
        caption:
          "Selecting leather according to the design and agreed specifications.",
      },
    ],
  },
  {
    number: "03",
    slug: "cutting-and-upper-construction",
    phase: "Preparation & Assembly",
    title: "Cutting & Upper Construction",
    subtitle: "Leather Cutting & Upper Preparation",
    text: "Precision in cutting and preparation establishes the foundation for accurate assembly. Leather components are cut according to the approved patterns, with attention to grain direction, shape and consistency. The individual panels are then prepared, aligned and stitched to form the shoe upper.",
    tags: ["Pattern Cutting", "Upper Preparation", "Upper Assembly"],
    media: [
      {
        type: "image",
        kind: "illustration",
        src: "/images/process/stage-03-skiving.jpg",
        alt: "Hands thinning the margin of calf leather with a skiving knife",
        caption: "Skiving leather edges to prepare the upper for assembly.",
      },
    ],
  },
  {
    number: "04",
    slug: "lasting",
    phase: "Shaping",
    title: "Lasting",
    subtitle: "Shaping the Upper by Hand",
    text: "During lasting, the prepared upper is carefully shaped over the selected last. This process establishes the shoe's silhouette, proportions and structure, bringing the original design into its intended three-dimensional form.",
    tags: ["Hand Lasting", "Shape & Proportion"],
    media: [
      {
        type: "image",
        kind: "illustration",
        src: "/images/process/stage-04-lasting.jpg",
        alt: "Leather upper being drafted over a wooden last with lasting pincers",
        caption: "Shaping the leather upper over the last.",
      },
    ],
  },
  {
    number: "05",
    slug: "goodyear-welted-construction",
    phase: "The Craft of Welt Construction",
    title: "Hand-Stitched Goodyear Welt",
    subtitle: "Traditional Hand-Executed Construction",
    text: "At the heart of our craftsmanship is the meticulous process of hand-stitching the Goodyear welt. Using traditional tools and controlled hand movements, our craftsmen stitch the leather welt to the upper and insole assembly. Each stitch requires careful placement and consistent tension to create a secure connection. This construction method contributes to the shoe's structure and durability and allows for resoling when appropriately constructed and maintained.",
    tags: [
      "Goodyear Welted Construction",
      "Hand-Stitched Welt",
      "Traditional Shoemaking Techniques",
    ],
    media: [
      {
        type: "image",
        kind: "illustration",
        src: "/images/process/welt-hand-stitching.png",
        alt: "Hands hand-stitching the leather welt onto a dress shoe with a hand awl and waxed thread",
        caption:
          "A craftsman hand-stitching the leather welt using an awl and thread.",
      },
    ],
  },
  {
    number: "06",
    slug: "sole-and-heel-finishing",
    phase: "Sole Construction",
    title: "Sole & Heel Finishing",
    subtitle: "Assembly, Shaping & Finishing",
    text: "Following welt construction, the outsole and heel components are assembled according to the approved design. The sole edges, waist and heel are shaped and finished with attention to proportion, alignment and the desired appearance.",
    tags: ["Sole Attachment", "Heel Assembly", "Edge & Waist Finishing"],
    media: [
      {
        type: "image",
        kind: "illustration",
        src: "/images/process/stage-07-waist.jpg",
        alt: "Leather outsole being shaped along the waist with an edge tool",
        caption: "Shaping and finishing the leather outsole along the waist.",
      },
    ],
  },
  {
    number: "07",
    slug: "final-finishing-and-inspection",
    phase: "Final Touches",
    title: "Final Finishing & Inspection",
    subtitle: "Finishing and Quality Review",
    text: "The final stage brings together the craftsmanship of the preceding processes. Each pair undergoes finishing, cleaning and polishing according to the approved requirements. The completed footwear is then reviewed for construction, appearance, consistency and overall workmanship. Mahikaar team inspect the completed order before it is prepared for dispatch.",
    tags: ["Final Finishing", "Polishing & Presentation", "Quality Inspection"],
    media: [
      {
        type: "image",
        kind: "illustration",
        src: "/images/process/stage-08-burnishing.jpg",
        alt: "Wax being applied to the toe cap of an oxford to build a polished finish",
        caption:
          "Applying wax and polishing the leather to achieve the desired finish.",
      },
    ],
  },
];

export type MaterialOption = {
  name: string;
  /** A plain-language explanation of the term, for buyers who are not leather specialists. */
  note?: string;
};

export type MaterialGroup = {
  /** Which kind of characteristic this group describes. They are deliberately kept apart. */
  category: string;
  title: string;
  text: string;
  options: MaterialOption[];
};

/**
 * Leather and material options, grouped by what each term actually describes. Grain
 * classification, hide type, texture, tanning, finish and colour are different things,
 * so they are not listed as one flat set. Options are examples that can be discussed, not
 * a permanent stock list: availability is confirmed for each order.
 */
export const materialGroups: MaterialGroup[] = [
  {
    category: "Grain & Classification",
    title: "Leather Quality",
    text: "The leather's grain influences its natural character, appearance and surface finish.",
    options: [
      {
        name: "Full-Grain Leather",
        note: "Retains the hide's natural grain surface, preserving its distinctive texture and character.",
      },
      {
        name: "Top-Grain Leather",
        note: "Leather made from the upper grain layer, which may be refined or finished to achieve a more uniform appearance.",
      },
    ],
  },
  {
    category: "Hide Type",
    title: "Cow & Goat Leather",
    text: "Different hides offer distinct characteristics in texture, flexibility and structure.",
    options: [{ name: "Cow Leather" }, { name: "Goat Leather" }],
  },
  {
    category: "Texture",
    title: "Surface Texture",
    text: "Leather surfaces selected to complement the footwear's design and desired finish.",
    options: [
      {
        name: "Suede",
        note: "A soft, napped leather surface with a distinctive tactile finish.",
      },
      {
        name: "Milled Leather",
        note: "Leather mechanically tumbled to develop softness and a natural, textured grain.",
      },
    ],
  },
  {
    category: "Tanning & Base Leather",
    title: "Tanning Methods",
    text: "The tanning and preparation process influences how leather behaves and how it can be finished.",
    options: [
      {
        name: "Vegetable-Tanned Leather",
        note: "Leather tanned using tannins derived from plant materials.",
      },
      {
        name: "Crust Leather",
        note: "Tanned leather supplied without its final surface finish, allowing further colour and finishing treatments.",
      },
    ],
  },
  {
    category: "Finish Character",
    title: "Leather Finishes",
    text: "Finishing techniques influence the colour, surface character and visual depth of the leather.",
    options: [
      {
        name: "Aniline Leather",
        note: "Dyed with transparent colourants that allow the natural grain and characteristics of the hide to remain visible.",
      },
      {
        name: "Pull-Up Leather",
        note: "Treated leather that develops lighter tones when flexed or stretched, creating natural variations in appearance.",
      },
      {
        name: "Patina Finishes",
        note: "Layered colour and burnishing techniques that create tonal depth and individual character.",
      },
    ],
  },
  {
    category: "Colour & Other Options",
    title: "Colours & Specialty Materials",
    text: "A selection of leather colours, textures and specialist finishes can be explored according to your collection's requirements.",
    options: [
      { name: "Leather Colours" },
      { name: "Additional Textures" },
      { name: "Specialty Finishes" },
    ],
  },
];
