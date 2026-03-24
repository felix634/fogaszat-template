export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <span className="navbar-logo-icon">🦷</span>
              DentArt
            </div>
            <p className="footer-brand-description">
              Prémium fogászati szolgáltatások Budapest szívében. A
              legmodernebb technológiával és személyre szabott kezeléssel
              gondoskodunk mosolya szépségéről.
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="Facebook">
                f
              </a>
              <a href="#" className="footer-social-link" aria-label="Instagram">
                ✦
              </a>
              <a href="#" className="footer-social-link" aria-label="YouTube">
                ▶
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Szolgáltatások</h4>
            <ul className="footer-links">
              <li><a href="#szolgaltatasok">Esztétikai fogászat</a></li>
              <li><a href="#szolgaltatasok">Implantátumok</a></li>
              <li><a href="#szolgaltatasok">Fogfehérítés</a></li>
              <li><a href="#szolgaltatasok">Fogszabályozás</a></li>
              <li><a href="#szolgaltatasok">Szájsebészet</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Információ</h4>
            <ul className="footer-links">
              <li><a href="#rolunk">Rólunk</a></li>
              <li><a href="#csapat">Csapatunk</a></li>
              <li><a href="#velemenyek">Vélemények</a></li>
              <li><a href="#kapcsolat">Kapcsolat</a></li>
              <li><a href="#">Árak</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Elérhetőség</h4>
            <ul className="footer-links">
              <li><a href="#">📍 1052 Budapest, Váci u. 12.</a></li>
              <li><a href="tel:+3612345678">📞 +36 1 234 5678</a></li>
              <li><a href="mailto:info@dentart-fogaszat.hu">✉️ info@dentart-fogaszat.hu</a></li>
              <li><a href="#">🕐 H-P: 8:00-20:00</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 DentArt Fogászat. Minden jog fenntartva.</p>
          <p>
            <a href="#" style={{ marginRight: "1rem" }}>Adatvédelem</a>
            <a href="#">Impresszum</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
