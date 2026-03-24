"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const team = [
  {
    name: "Dr. Nagy Ferenc",
    role: "Főorvos, Szájsebész",
    bio: "15 éves tapasztalattal rendelkező szájsebész, az implantológia és esztétikai fogászat szakértője.",
    image: "/images/doctor1.png",
  },
  {
    name: "Dr. Varga Katalin",
    role: "Fogszakorvos",
    bio: "Konzerváló fogászat és endodoncia specialista. Páciensközpontú megközelítéssel dolgozik.",
    image: "/images/doctor2.png",
  },
  {
    name: "Kiss Réka",
    role: "Dentálhigiénikus",
    bio: "Professzionális fogkő-eltávolítás és fogfehérítés. A megelőző fogászat elkötelezett híve.",
    image: "/images/doctor3.png",
  },
];

export default function Team() {
  return (
    <section className="section-padding" id="csapat">
      <div className="container">
        <AnimatedSection className="text-center">
          <h2 className="section-title">Csapatunk</h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Tapasztalt és elkötelezett szakembereink gondoskodnak az Ön
            egészségéről és szép mosolyáról.
          </p>
        </AnimatedSection>

        <div className="team-grid">
          {team.map((member, index) => (
            <AnimatedSection key={index} delay={index * 0.15}>
              <div className="team-card">
                <div className="team-card-image">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={533}
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                </div>
                <div className="team-card-info">
                  <div className="team-card-name">{member.name}</div>
                  <div className="team-card-role">{member.role}</div>
                  <div className="team-card-bio">{member.bio}</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
