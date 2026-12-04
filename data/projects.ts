export type Project = {
  slug: string;
  name: string;
  category: string;
  year: string;
  image: string;
  alt: string;
  brief: string;
  story: string[];
  services: string[];
  hasImage: boolean;
  objectPosition?: string;
  mobileContain?: boolean;   // use contain + containerBg on mobile so tall posters show fully
  containerBg?: string;      // background colour behind the image in contain mode
};

export const projects: Project[] = [
  {
    slug: "sai-ketan-rao",
    name: "Sai Ketan Rao",
    category: "Celebrity Identity",
    year: "2022",
    image: "/sai-ketan-rao.jpg",
    alt: "Sai Ketan Rao, seated in a red jacket, against a neutral cream background.",
    brief: "Full personal brand architecture for a rising Indian television name: identity, positioning, and digital presence.",
    story: [
      "Sai Ketan Rao had built a substantial following through his work in Indian television, but his public identity had grown organically, without the architecture a name of his calibre deserved.",
      "We were brought in to design a coherent personal brand: one that reflected the depth, warmth and seriousness of the man behind the roles, while creating a scalable framework for his continued growth in the public eye.",
      "The work encompassed identity positioning, visual language, digital presence, and a long-horizon narrative strategy designed to compound over time.",
    ],
    services: ["Personal Brand Architecture", "Identity Positioning", "Digital Presence"],
    hasImage: true,
  },
  {
    slug: "bombay-dreams",
    name: "Bombay Dreams",
    category: "Luxury Brand",
    year: "2017",
    image: "/bombay-dreams.jpg",
    alt: "Bombay Dreams brand poster: bold typographic BOMBAY DREAMS on red, with a seated figure in streetwear.",
    brief: "Brand identity and spatial narrative for a boutique celebrity management agency rooted in the spirit of Bombay.",
    story: [
      "Bombay Dreams is a boutique celebrity management agency that carries the spirit of its city: mercurial, ambitious, and deeply human. They needed a brand identity that matched the calibre of the names they represented.",
      "We built a brand language rooted in the romance and tension of Bombay itself: editorial, cinematic, and entirely distinct from the polished genericness that dominates the management landscape.",
      "The result is an identity that holds its own in any room, alongside the talent it represents.",
    ],
    services: ["Brand Identity", "Spatial Narrative", "Editorial Direction"],
    hasImage: true,
    objectPosition: "center center",
  },
  {
    slug: "amusing-interior",
    name: "Amusing Interior",
    category: "Luxury Interiors",
    year: "2018",
    image: "/amusing-interior.jpg",
    alt: "A sculptural ceramic vessel with multiple faces atop a deep red lacquered wave console, for Amusing Interior.",
    brief: "Category positioning and editorial identity for one of Delhi's most distinctive luxury interiors groups.",
    story: [
      "Amusing Interior had built a body of work that consistently exceeded the expectations of the luxury interiors market. What it lacked was an identity that communicated this at first glance.",
      "We repositioned the studio at the top of its category: not just a design firm, but an authority in luxury living, one with a point of view sharp enough to attract the clients who value that distinction.",
      "The editorial identity we created translates directly into every touchpoint: pitch decks, digital presence, photography direction, and the language used to describe their work.",
    ],
    services: ["Category Positioning", "Editorial Identity", "Photography Direction"],
    hasImage: true,
  },
  {
    slug: "manraj-singh-sarma",
    name: "Manraj Singh Sarma",
    category: "Public Figure",
    year: "2017",
    image: "/manraj-singh-sarma.webp",
    alt: "Manraj Singh Sarma looking down, in tinted glasses and a field jacket, beside a lit window blind.",
    brief: "Reputation architecture and strategic presence-building for a public figure stepping into the national conversation.",
    story: [
      "Manraj Singh Sarma was stepping into a larger arena, one where reputation precedes every room you enter. The task was not simply to build a presence, but to build one that could carry weight at the national level.",
      "We designed a reputation architecture: a coherent narrative about who he is, what he stands for, and how that story should be told across different contexts and audiences.",
      "The work is ongoing. Reputation at this level is never finished: it compounds, shifts, and demands continuous stewardship.",
    ],
    services: ["Reputation Architecture", "Strategic Presence", "Narrative Strategy"],
    hasImage: true,
  },
  {
    slug: "house-of-dhatu",
    name: "House of Dhatu",
    category: "Luxury Craft & Lifestyle",
    year: "2026",
    image: "/house-of-dhatu.webp",
    alt: "Two brushed brass wave-form bowls by House of Dhatu, against a warm neutral background.",
    brief: "A modern Indian lifestyle brand rooted in craft, material and timeless design.",
    story: [
      "House of Dhatu occupies a rare position: a modern Indian luxury brand that derives its authority entirely from the depth of its craft. In a market awash with superficial luxury, that authenticity is an extraordinary asset.",
      "Our work centred on articulating that asset clearly and confidently, building a brand language that communicates the weight of Dhatu's materiality without ever explaining it too much.",
      "The result is an identity that lets the craft speak, while giving it a frame worthy of the craftsmanship inside.",
    ],
    services: ["Brand Identity", "Lifestyle Positioning", "Editorial Direction"],
    hasImage: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
