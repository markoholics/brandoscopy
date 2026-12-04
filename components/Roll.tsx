import Image from "next/image";

const works = [
  {
    name: "Sai Ketan Rao",
    img: "/sai-ketan-rao.jpg",
    alt: "Sai Ketan Rao, seated and smiling, in front of gilt picture frames and a pleated lamp.",
    kind: "Celebrity identity, 2025",
    desc: "Full personal brand architecture for a rising Indian television name: identity, positioning, and digital presence.",
    withheld: ["Undisclosed", "Private", "In confidence", "Unlisted"],
  },
  {
    name: "Bombay Dreams",
    img: "/bombay-dreams.jpg",
    alt: "A close portrait of a man looking down. One panel of an image supplied by Bombay Dreams.",
    kind: "Luxury brand, 2024",
    desc: "Brand identity and spatial narrative for a boutique celebrity management agency rooted in the spirit of Bombay.",
    caption: "Image copyright of Bombay Dreams.",
    withheld: ["Withheld", "Unnamed", "Not named", "Undisclosed"],
  },
  {
    name: "Amusing Interior",
    img: "/amusing-interior.jpg",
    alt: "A dark living room: a vase of bare branches on a stone table, a low sofa, a fluted wall lit from below.",
    kind: "Luxury interiors, 2025",
    desc: "Category positioning and editorial identity for one of Delhi's most distinctive luxury interiors groups.",
    withheld: ["Private", "In confidence", "Unlisted"],
  },
  {
    name: "Manraj Singh Sarma",
    img: "/manraj-singh-sarma.jpg",
    alt: "Manraj Singh Sarma looking down, in tinted glasses and a field jacket, beside a lit window blind.",
    kind: "Public figure, 2025",
    desc: "Reputation architecture and strategic presence-building for a public figure stepping into the national conversation.",
    withheld: ["Withheld", "Unnamed", "Not named"],
  },
];

export default function Roll() {
  return (
    <section className="roll">
      {/* Opening withheld lines */}
      <p className="line withheld" aria-hidden="true" style={{ marginTop: "-0.42em" }}>Withheld</p>
      <p className="line withheld" aria-hidden="true">Unnamed</p>

      {/* Hero opening */}
      <div className="group opening" style={{ paddingBottom: "var(--space-5)" }}>
        <h1 className="line" style={{ marginTop: "var(--space-5)" }}>We sculpt personal and luxury brands.</h1>
        <div className="aside aside-open">
          <p className="place">A brand atelier in Mumbai, established 2017.</p>
          <p className="quote-open">We architect reputations, for the people and houses whose names already carry weight.</p>
          <a className="button" href="#contact" style={{ marginTop: "var(--space-2)" }}>Begin a project</a>
        </div>
      </div>

      {/* Withheld line between hero and work list */}
      <p className="line withheld" aria-hidden="true">Not named</p>

      {/* Work list header */}
      <div className="list-head" id="work">
        <h2>A few names we can share.</h2>
        <p>A few names you will never read here.</p>
      </div>

      {/* Work items */}
      {works.map((work) => (
        <div key={work.name}>
          <div className="group named" style={{ paddingBottom: "var(--space-5)" }}>
            <h3 className="line">{work.name}</h3>
            <div className="aside">
              <figure className="plate">
                <Image
                  src={work.img}
                  alt={work.alt}
                  width={1200}
                  height={1500}
                  style={{ width: "100%", height: "auto", aspectRatio: "4/5", objectFit: "cover", mixBlendMode: "multiply" }}
                  loading="lazy"
                />
                {work.caption && <figcaption>{work.caption}</figcaption>}
              </figure>
              <p className="kind">{work.kind}</p>
              <p>{work.desc}</p>
            </div>
          </div>
          {work.withheld.map((w) => (
            <p key={w} className="line withheld" aria-hidden="true">{w}</p>
          ))}
        </div>
      ))}
    </section>
  );
}
