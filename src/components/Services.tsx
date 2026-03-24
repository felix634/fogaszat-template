"use client";

import AnimatedSection from "./AnimatedSection";

const services = [
  {
    icon: "✨",
    title: "Esztétikai Fogászat",
    description:
      "Héjak, koronák és kompozit tömések a tökéletes mosolyért. Személyre szabott kezelési tervvel dolgozunk.",
  },
  {
    icon: "🦷",
    title: "Implantátumok",
    description:
      "Svájci minőségű implantátumok élethosszig tartó garanciával. Fájdalommentes beültetés modern technológiával.",
  },
  {
    icon: "💎",
    title: "Fogfehérítés",
    description:
      "Professzionális fogfehérítés, akár 8 árnyalattal világosabb mosoly egyetlen kezelés alatt.",
  },
  {
    icon: "🔬",
    title: "Digitális Röntgen",
    description:
      "3D CBCT és digitális panoráma röntgen a legpontosabb diagnózisért, minimális sugárterheléssel.",
  },
  {
    icon: "😊",
    title: "Láthatatlan Fogszabályozás",
    description:
      "Alignerek és lingvális technikák – senki sem fogja észrevenni, hogy szabályozót visel.",
  },
  {
    icon: "🛡️",
    title: "Szájsebészet",
    description:
      "Bölcsességfog eltávolítás, csontpótlás és egyéb szájsebészeti beavatkozások tapasztalt szakorvossal.",
  },
];

export default function Services() {
  return (
    <section className="services section-padding" id="szolgaltatasok">
      <div className="container">
        <AnimatedSection className="text-center">
          <h2 className="section-title">Szolgáltatásaink</h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            A legmodernebb technológiát és anyagokat használjuk, hogy a
            lehető legjobb eredményt érjük el minden kezelés során.
          </p>
        </AnimatedSection>

        <div className="services-grid">
          {services.map((service, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
