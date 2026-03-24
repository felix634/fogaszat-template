"use client";

import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  return (
    <section className="contact section-padding" id="kapcsolat">
      <div className="container">
        <AnimatedSection className="text-center">
          <h2 className="section-title">Kapcsolat</h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Vegye fel velünk a kapcsolatot és foglaljon időpontot még ma!
          </p>
        </AnimatedSection>

        <div className="contact-grid">
          <AnimatedSection direction="left">
            <h3 className="contact-info-title">Látogasson el hozzánk</h3>
            <p className="contact-info-text">
              Rendelőnk Budapest belvárosában, könnyen megközelíthető
              helyen található. Szeretettel várjuk személyesen vagy
              telefonon!
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <div className="contact-detail-icon">📍</div>
                <div>
                  <div className="contact-detail-label">Cím</div>
                  <div className="contact-detail-value">
                    1052 Budapest, Váci utca 12. II. emelet
                  </div>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">📞</div>
                <div>
                  <div className="contact-detail-label">Telefon</div>
                  <div className="contact-detail-value">+36 1 234 5678</div>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">✉️</div>
                <div>
                  <div className="contact-detail-label">E-mail</div>
                  <div className="contact-detail-value">
                    info@dentart-fogaszat.hu
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-hours">
              <h4 className="contact-hours-title">🕐 Nyitvatartás</h4>
              <ul className="contact-hours-list">
                <li>
                  <span className="contact-hours-day">Hétfő – Péntek</span>
                  <span className="contact-hours-time">8:00 – 20:00</span>
                </li>
                <li>
                  <span className="contact-hours-day">Szombat</span>
                  <span className="contact-hours-time">9:00 – 14:00</span>
                </li>
                <li>
                  <span className="contact-hours-day">Vasárnap</span>
                  <span className="contact-hours-time">Zárva</span>
                </li>
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="contact-form-wrapper">
              <h3 className="contact-form-title">Időpontfoglalás</h3>
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">
                      Teljes Név
                    </label>
                    <input
                      id="name"
                      type="text"
                      className="form-input"
                      placeholder="Kovács Anna"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">
                      Telefonszám
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className="form-input"
                      placeholder="+36 30 123 4567"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    E-mail cím
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="form-input"
                    placeholder="kovacs.anna@email.hu"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="service">
                    Kezelés típusa
                  </label>
                  <select id="service" className="form-input">
                    <option value="">Válasszon kezelést...</option>
                    <option value="altalanos">Általános vizsgálat</option>
                    <option value="esztetikai">Esztétikai fogászat</option>
                    <option value="implantat">Implantátum</option>
                    <option value="feherites">Fogfehérítés</option>
                    <option value="szabalyozas">Fogszabályozás</option>
                    <option value="szajsebeszet">Szájsebészet</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">
                    Üzenet
                  </label>
                  <textarea
                    id="message"
                    className="form-textarea"
                    placeholder="Írja le panaszát vagy kérdését..."
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Időpont Foglalása →
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
