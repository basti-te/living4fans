import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-wordmark" aria-hidden="true">
          <div className="display-xl">Living4Fans</div>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <span className="label">Atelier</span>
            <p className="body-copy" style={{ fontSize: 15 }}>
              Eigene Kreationen aus gebrauchten Komponenten — Ankauf,
              Beratung und persönliche Lieferung mit Aufbau im Umkreis von
              rund 200 km um Steinfeld (Oldb.). Kleinere Artikel aus
              Living4Toppings versenden wir deutschlandweit.
            </p>
          </div>
          <div className="footer-col">
            <span className="label">Navigation</span>
            <Link href="/shop">Shop</Link>
            <Link href="/konzept">Konzept</Link>
            <Link href="/ueber-uns">Über uns</Link>
            <Link href="/#farben">Farben</Link>
            <Link href="/kontakt">Kontakt</Link>
          </div>
          <div className="footer-col">
            <span className="label">Kontakt</span>
            <a href="mailto:living4fans@web.de">living4fans@web.de</a>
            <a href="tel:+491788319818">0178 8319818</a>
            <a
              href="https://wa.me/491788319818"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp-Chat starten
            </a>
            <Link href="/kontakt">Rückruf vereinbaren</Link>
          </div>
          <div className="footer-col">
            <span className="label">Rechtliches</span>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/agb">AGB</Link>
            <Link href="/widerruf">Widerrufsbelehrung</Link>
          </div>
        </div>
        <div className="footer-note">
          <p>
            Living4Fans ist ein unabhängiger Anbieter für aufbereitete
            Gebrauchtmöbel und steht in keiner geschäftlichen Verbindung zur
            USM U. Schärer Söhne AG. „USM" und „USM Haller" sind Marken ihrer
            jeweiligen Inhaber. Einige Bilder und Videos auf dieser Website
            wurden mit KI-Unterstützung erstellt oder bearbeitet und sind
            entsprechend gekennzeichnet.
          </p>
          <p>© {new Date().getFullYear()} Living4Fans</p>
        </div>
      </div>
    </footer>
  );
}
