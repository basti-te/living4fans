import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import RoomTour from "@/components/RoomTour";
import KundenGalerie from "@/components/KundenGalerie";
import ReferenzGalerie from "@/components/ReferenzGalerie";
import { REFERENZEN } from "@/lib/referenzen";
import ProductCard from "@/components/ProductCard";
import { USM_COLORS } from "@/lib/colors";
import { getShopProducts } from "@/lib/shop";

const WEG = [
  {
    num: "01",
    title: "Zuhören",
    text: "Am Anfang steht ein persönliches Gespräch: Was wünschst du dir, was soll dein Möbel können, wo wird es stehen?",
  },
  {
    num: "02",
    title: "Planen & Visualisieren",
    text: "Wir planen dein Möbel passend zu deinen Räumen — und zeigen dir vorab in einer Visualisierung, wie es bei dir wirken kann.",
  },
  {
    num: "03",
    title: "Erhalten & Aufbereiten",
    text: "Gebrauchte Komponenten werden sorgfältig geprüft und aufbereitet; die Pulverbeschichtung in deiner Wunschfarbe übernimmt ein spezialisierter Fachbetrieb.",
  },
  {
    num: "04",
    title: "Details in Handarbeit",
    text: "Individuell gefertigte Ergänzungen und textile Details aus unserer Kollektion Living4Toppings machen dein Möbel vollständig.",
  },
  {
    num: "05",
    title: "Liefern & Aufbauen",
    text: "Im Umkreis von rund 200 Kilometern um Steinfeld liefern wir persönlich und bauen dein Statement-Piece bei dir auf.",
  },
  {
    num: "06",
    title: "Weiterdenken",
    text: "Wenn sich dein Leben ändert, kann dein Möbel mitgehen: umbauen, erweitern, neu gestalten — deine Geschichte geht weiter.",
  },
];

const CATEGORY_LINKS = [
  { label: "Sideboards", href: "/shop?kategorie=sideboards" },
  { label: "Highboards", href: "/shop?kategorie=highboards" },
  { label: "Lowboards", href: "/shop?kategorie=lowboards" },
  { label: "Tische", href: "/shop?kategorie=tische" },
  { label: "Servierwagen & Bars", href: "/shop?kategorie=servierwagen" },
  { label: "Küche & Bad", href: "/shop?kategorie=kuechen" },
];

export const revalidate = 60;

export default async function Home() {
  const bestand = (await getShopProducts())
    .filter((p) => p.photos.length > 0)
    .slice(0, 6);

  return (
    <>
      <Hero />

      {/* Versprechen */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Unser Versprechen</span>
            <h2 className="heading-display">
              Jedes Möbelstück ein Einzelstück. Aufbereitet in Handarbeit. Neu
              beschichtet in deiner Wunschfarbe.
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Rundgang: vier Räume morphen ineinander */}
      <RoomTour />

      {/* Aus dem Bestand */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="display-deco-wrap" aria-hidden="true">
          <div className="display-deco">Kreationen</div>
        </div>
        <div className="container" style={{ marginTop: 56 }}>
          <Reveal>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                flexWrap: "wrap",
                gap: 20,
              }}
              className="mb-68"
            >
              <div>
                <span className="eyebrow">Unsere Kreationen</span>
                <h2 className="heading-display" style={{ maxWidth: "18ch" }}>
                  Aktuelle Entwürfe, gefertigt in deiner Farbe.
                </h2>
              </div>
              <Link href="/shop" className="pill">
                Alle Möbel ansehen
              </Link>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="body-copy mb-68">
              Vom Beistelltisch bis zur Kücheninsel: Diese Stücke entstehen
              nach deiner Bestellung aus sorgfältig geprüften gebrauchten
              Komponenten — jedes ein Einzelstück, jedes in deiner
              RAL-Wunschfarbe.
            </p>
          </Reveal>
          <div className="product-grid">
            {bestand.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 3) * 100}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="hairline" />

      {/* Kategorien als Schriftwand */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Das Sortiment</span>
            <p className="category-wall">
              {CATEGORY_LINKS.map((c, i) => (
                <span key={c.href}>
                  <Link href={c.href}>{c.label}</Link>
                  {i < CATEGORY_LINKS.length - 1 ? ", " : " — "}
                </span>
              ))}
              <span className="meta">
                aufbereitet und beschichtet in deiner Farbe.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      <hr className="hairline" />

      {/* Editorial Split */}
      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">
                Qualität &amp; Nachhaltigkeit statt Neukauf
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="body-copy">
                Wir bewahren das Wertvolle – und machen daraus dein
                Statement-Piece mit Geschichte. Aus gebrauchten Komponenten
                entsteht ein Möbel, das dich lange begleitet. Wenn sich dein
                Leben ändert, kann es mitgehen – weiterverwenden statt neu
                kaufen und dabei Ressourcen und Budget schonen.
              </p>
              <div className="mt-40">
                <Link href="/konzept" className="text-link">
                  Unser Konzept im Detail →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Die Menschen dahinter */}
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Die Menschen dahinter</div>
            </Reveal>
            <Reveal delay={120}>
              <p className="body-copy">
                Hinter Living4Fans stehen Alesja und Stephan Schonhöft — ein
                Ehepaar, das aus der gemeinsamen Begeisterung fürs Tüfteln
                ein Familienunternehmen gemacht hat. Ihr Zuhause in Steinfeld
                (Oldenburg) ist heute auch Showroom: Hier erlebst du unsere
                Möbel dort, wo sie ihren Ursprung haben — mitten im Leben.
              </p>
              <div className="mt-40">
                <Link href="/ueber-uns" className="text-link">
                  Lerne uns kennen →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interlude — Teamfoto, volle Breite */}
      <div className="interlude">
        <img
          src="/media/team/beide-regalwand.jpg"
          alt="Alesja und Stephan Schonhöft vor einer raumhohen weißen Regalwand"
          loading="lazy"
        />
      </div>

      {/* Der Weg */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="display-deco-wrap" aria-hidden="true">
          <div className="display-deco">Gemeinsam</div>
        </div>
        <div className="container" style={{ marginTop: 56 }}>
          <Reveal>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                flexWrap: "wrap",
                gap: 20,
              }}
              className="mb-68"
            >
              <div>
                <span className="eyebrow">Der Weg</span>
                <h2 className="heading-display" style={{ maxWidth: "20ch" }}>
                  Von deiner Idee zu deinem Statement-Piece
                </h2>
              </div>
              <Link href="/konzept" className="pill">
                Den ganzen Weg ansehen
              </Link>
            </div>
          </Reveal>
          <div className="process-grid">
            {WEG.map((step, i) => (
              <Reveal key={step.num} delay={i * 90}>
                <div>
                  <div className="process-step-num tabular">{step.num}</div>
                  <div className="process-step-title">{step.title}</div>
                  <p className="process-step-text">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="hairline" />

      {/* Farben */}
      <section className="section" id="farben" style={{ paddingTop: 40 }}>
        <div className="display-deco-wrap" aria-hidden="true">
          <div className="display-deco">Wunschfarbe</div>
        </div>
        <div className="container" style={{ marginTop: 56 }}>
          <Reveal>
            <span className="eyebrow">Deine Wunschfarbe</span>
            <h2 className="heading-display" style={{ maxWidth: "20ch" }}>
              13 Klassiker. Und jede RAL-Farbe dazwischen.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="body-copy mt-40">
              Die klassische Farbwelt ist der Ausgangspunkt — nicht die
              Grenze. Gemeinsam mit einem spezialisierten Fachbetrieb für
              Pulverbeschichtung realisieren wir jede RAL-Farbe: vom
              zurückhaltenden Kieselgrau bis zum leuchtenden Verkehrsrot.
              Matt, seidenmatt oder feinstrukturiert.
            </p>
          </Reveal>
          <div className="swatch-grid mt-68">
            {USM_COLORS.map((c, i) => (
              <Reveal key={c.id} delay={(i % 5) * 60}>
                <div className="swatch">
                  <div className="swatch-chip" style={{ background: c.hex }} />
                  <div className="label">
                    <span>{c.name}</span>
                    <span className="meta">{c.ral}</span>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={180}>
              <div className="swatch">
                <div
                  className="swatch-chip"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span className="label" style={{ textAlign: "center" }}>
                    Deine<br />RAL-Farbe
                  </span>
                </div>
                <div className="label">
                  <span>Wunschfarbe</span>
                  <span className="meta">RAL Classic</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <hr className="hairline" />

      {/* Kundenbilder — Ausschnitt */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Kundenbilder</span>
            <h2 className="heading-display" style={{ maxWidth: "20ch" }}>
              Angekommen — bei unseren Kunden.
            </h2>
          </Reveal>
          <div className="mt-68">
            <KundenGalerie anzahl={4} />
          </div>
          <div className="mt-40">
            <Link href="/ueber-uns#kundenbilder" className="text-link">
              Alle Kundenbilder ansehen →
            </Link>
          </div>
        </div>
      </section>

      <hr className="hairline" />

      {/* Kundenstimmen — Referenzprojekte mit Fotostrecke */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Kundenstimmen</span>
            <h2 className="heading-display mb-68" style={{ maxWidth: "18ch" }}>
              Das sagen unsere Kunden.
            </h2>
          </Reveal>
          {REFERENZEN.map((referenz) => (
            <Reveal key={referenz.id}>
              <ReferenzGalerie referenz={referenz} />
            </Reveal>
          ))}
        </div>
      </section>

      <hr className="hairline" />

      {/* CTA */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Dein Möbelstück, deine Farbe</span>
            <h2 className="heading-display" style={{ maxWidth: "22ch" }}>
              Du hast einen modularen Möbelklassiker — oder wünschst dir einen?
            </h2>
            <p className="body-copy mt-40">
              Wir kaufen gebrauchte Möbel an, beziehen dein eigenes Stück in
              die Planung ein oder gestalten mit dir eine passende Kreation
              aus unseren Komponenten.
            </p>
            <div className="mt-40" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link href="/kontakt" className="btn-filled">
                Unverbindlich anfragen
              </Link>
              <Link href="/shop" className="pill">
                Zum Shop
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
