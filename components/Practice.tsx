const services = [
  {
    name: "Celebrities",
    desc: "Personal brand architecture for Indian television names, film actors, and cultural figures whose reputation has outgrown their media presence.",
  },
  {
    name: "Founders",
    desc: "Positioning and narrative strategy for entrepreneurs and business leaders who need to operate as both operator and public figure simultaneously.",
  },
  {
    name: "Luxury houses",
    desc: "Brand identity and editorial direction for hospitality groups, interiors studios, and lifestyle brands that sit at the top of their category.",
  },
  {
    name: "Heritage brands",
    desc: "Reinvention strategy and modern editorial identity for houses with legacy to preserve and new audiences to reach, without losing what made them.",
  },
  {
    name: "Cultural icons",
    desc: "Long-horizon reputation strategy for public figures whose influence spans industries, geographies, and the cultural conversation itself.",
  },
];

const standards = [
  {
    name: "Discretion",
    desc: "Half of our clients we will never name. The other half came because of those we never named.",
  },
  {
    name: "Editorial eye",
    desc: "Every touchpoint is treated as intentional: magazine-spread quality, designed to be remembered long after the moment passes.",
  },
  {
    name: "Long horizon",
    desc: "We build identities meant to outlast trends. Substance over seasonality. The work we deliver is chic and classic.",
  },
];

export default function Practice() {
  return (
    <section className="practice wrap" id="services">
      <div className="list-head">
        <h2>Our portfolio of clientele.</h2>
        <p>The studio remains intentionally small: a tight team taking no more than a handful of commissions a year. This is not scalability. This is craft.</p>
      </div>

      {services.map((s) => (
        <div key={s.name} className="group marks" style={{ marginBottom: "var(--space-6)" }}>
          <h3 className="line">{s.name}</h3>
          <p className="aside">{s.desc}</p>
        </div>
      ))}

      <div className="list-head standard">
        <h2>One standard.</h2>
      </div>

      {standards.map((s) => (
        <div key={s.name} className="group marks" style={{ marginBottom: "var(--space-6)" }}>
          <h3 className="line">{s.name}</h3>
          <p className="aside">{s.desc}</p>
        </div>
      ))}
    </section>
  );
}
