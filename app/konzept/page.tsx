import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Konzept",
  description:
    "Manche Dinge sind zu wertvoll, um ihre Geschichte enden zu lassen: Aus gebrauchten Komponenten entstehen persönliche Living4Fans-Kreationen — und der Weg von deiner Idee zu deinem Statement-Piece.",
};

export default function KonzeptPage() {
  return (
    <>
      <section className="section">
        <div className="container">
          <span className="eyebrow">Unser Konzept</span>
          <h1 className="heading-display" style={{ maxWidth: "26ch" }}>
            Manche Dinge sind zu wertvoll, um ihre Geschichte enden zu lassen.
          </h1>
        </div>
      </section>

      <hr className="hairline" />

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Bewahren und weiterentwickeln</div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Für uns gehören dazu die langlebigen Komponenten gebrauchter
                USM Haller Möbel. In ihnen stecken hochwertige Materialien,
                zeitloses Design und oft Jahrzehnte gelebten Lebens. Diese
                Werte möchten wir erhalten und mit eigenen Ideen
                weiterentwickeln. Daraus entstehen persönliche
                Statement-Pieces, die zu dir, deinen Räumen und deinem Leben
                passen.
              </p>
              <p className="body-copy">
                Unser Ausgangspunkt ist das Vorhandene. Wir arbeiten
                gebrauchte Komponenten auf und verbinden sie mit individuell
                gefertigten Ergänzungen von spezialisierten Fachbetrieben. So
                entstehen unsere eigenen Living4Fans Kreationen – mit
                Geschichte und einer Zukunft an deiner Seite.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <figure>
            <div className="tile-frame">
              <img
                src="/media/team/haende-kugeln.jpg"
                alt="Offene Hände halten gebrauchte verchromte Verbindungskugeln"
                style={{ display: "block", width: "100%" }}
              />
            </div>
            <figcaption className="caption meta" style={{ marginTop: 14 }}>
              Zu wertvoll, um ihre Geschichte enden zu lassen
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Möbel, die sich mitverändern</div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Und weil sich dein Leben verändert, können sich unsere Möbel
                mitverändern. Aus dem Spieltisch wird ein Schreibtisch. Ein
                vertrautes Möbel bekommt eine neue Farbe, eine andere
                Funktion oder einen Platz bei der nächsten Generation.
                Vielleicht wird aus dem Schrank der Großeltern sogar das
                erste Möbelstück für ihr Enkelkind.
              </p>
              <p className="body-copy">
                Weiterverwenden schont Ressourcen und kann auch dein Budget
                entlasten: Bei einem Umbau bleibt vieles erhalten, und wir
                ergänzen gezielt, was du künftig brauchst. Nicht mehr
                benötigte, geeignete Komponenten können wir mit den
                Umbaukosten verrechnen.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 className="heading-display" style={{ maxWidth: "26ch" }}>
              Das ist die Idee hinter Living4Fans: Bewährtes wertschätzen.
              Neues ermöglichen. Geschichte weiterschreiben.
            </h2>
          </Reveal>
        </div>
      </section>

      <hr className="hairline" />

      {/* Der Weg */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="display-deco-wrap" aria-hidden="true">
          <div className="display-deco">Gemeinsam</div>
        </div>
        <div className="container" style={{ marginTop: 56 }}>
          <Reveal>
            <span className="eyebrow">Der Weg</span>
            <h2 className="heading-display" style={{ maxWidth: "20ch" }}>
              Von deiner Idee zu deinem Statement-Piece
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="body-copy mt-40" style={{ maxWidth: "62ch" }}>
              Dein Zuhause erzählt von dir. Gemeinsam gestalten wir ein
              Möbel, das zu dir, deinen Räumen und deinem Leben passt. Aus
              gebrauchten Komponenten mit Geschichte entsteht dein
              persönliches Statement-Piece – mit Charakter und einer Zukunft
              an deiner Seite.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Wir hören zu und denken mit</div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Am Anfang steht ein persönliches Gespräch. Was wünschst du
                dir? Was soll dein Möbel können? Wo wird es stehen und was
                möchtest du darin unterbringen?
              </p>
              <p className="body-copy">
                Ob du schon eine konkrete Vorstellung hast oder wir gemeinsam
                die ersten Ideen entwickeln: Wir nehmen uns Zeit für dich.
                Auch vorhandene USM-Haller-Komponenten können wir in die
                Planung einbeziehen. So kann aus einem vertrauten Möbel etwas
                Neues entstehen – und ein Stück deiner Geschichte erhalten
                bleiben.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <figure>
            <div className="tile-frame">
              <img
                src="/media/team/beide-tablar.jpg"
                alt="Alesja und Stephan montieren gemeinsam ein Tablar"
                style={{ display: "block", width: "100%" }}
                loading="lazy"
              />
            </div>
          </figure>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Deine Idee nimmt Gestalt an</div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Wir planen dein Möbel passend zu deinen Räumen und
                Bedürfnissen. Gemeinsam stimmen wir Maße, Farben, Materialien
                und Funktionen ab. Wenn es erforderlich ist, kommen wir vorab
                persönlich zum Aufmaß zu dir.
              </p>
              <p className="body-copy">
                Schon während der Planung zeigen wir dir anhand einer
                Visualisierung, wie dein Statement-Piece in deinen Räumen
                wirken kann. So kannst du dir das Zusammenspiel von Farbe,
                Form und Einrichtung besser vorstellen und deine Wünsche
                einbringen, bevor wir mit der Umsetzung beginnen.
              </p>
              <p className="body-copy">
                Dabei denken wir auch weiter: Was lässt sich später ergänzen,
                verändern oder anders nutzen? Denn dein Möbel soll dich auch
                dann begleiten können, wenn sich dein Leben verändert.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <figure>
            <div className="tile-frame">
              <img
                src="/media/team/komponenten-planung.jpg"
                alt="Werktisch mit Skizzenbuch, verchromten Rohren und sortierten Verbindungsteilen"
                style={{ display: "block", width: "100%" }}
                loading="lazy"
              />
            </div>
            <figcaption className="caption meta" style={{ marginTop: 14 }}>
              Vom Skizzenbuch zur Stückliste
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Wir erhalten, was Zukunft hat</div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Die Basis unserer Möbel bilden gebrauchte
                USM-Haller-Komponenten. Wir prüfen sie sorgfältig und
                bereiten geeignete Teile für ihre weitere Verwendung auf. Was
                über Jahrzehnte Bestand haben kann, verdient die Chance auf
                ein neues Kapitel.
              </p>
              <p className="body-copy">
                Für die neue Farbgestaltung übernimmt ein spezialisierter
                Fachbetrieb die Pulverbeschichtung. Je nach Entwurf ergänzen
                wir die vorhandenen Komponenten durch individuell gefertigte
                Elemente – etwa Spiegelflächen, Holzunterkonstruktionen oder
                Uhrwerke. Diese stammen von entsprechenden Fachbetrieben und
                sind keine USM-Haller-Komponenten.
              </p>
              <p className="body-copy">
                Aus diesem Zusammenspiel entstehen unsere eigenen
                Living4Fans-Kreationen: durchdacht, individuell und aus
                wertvollen vorhandenen Materialien weiterentwickelt.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <figure>
            <div className="tile-frame">
              <img
                src="/media/team/alesja-ral-beschriftung.jpg"
                alt="Hand beschriftet ein Etikett mit RAL 6003 Olivgrün auf einem frisch beschichteten Tablar"
                style={{ display: "block", width: "100%" }}
                loading="lazy"
              />
            </div>
            <figcaption className="caption meta" style={{ marginTop: 14 }}>
              Deine Wunschfarbe, dokumentiert: RAL 6003, Olivgrün
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">
                Besondere Details entstehen in Handarbeit
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Manchmal macht erst ein passendes Detail dein Möbel
                vollständig. Unter Living4Toppings entstehen dafür unter
                anderem Aufbewahrungen, Wickelauflagen und Polster, die
                unsere Schneidermeisterin in Handarbeit anfertigt.
              </p>
              <p className="body-copy">
                Auch hier denken wir die Weiterverwendung mit: Aus einer
                ausgedienten Babymatratze können beispielsweise Sitzpolster
                für den späteren Spieltisch werden. So bleibt Vertrautes
                erhalten und bekommt eine neue Aufgabe.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">
                Wir bringen dein Möbel persönlich zu dir
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Zu unserem Möbel gehört unser persönlicher Service. Im
                Umkreis von rund 200 Kilometern um unseren Standort in
                Steinfeld (Oldenburg) liefern wir selbst und bauen dein
                Statement-Piece bei dir vor Ort auf.
              </p>
              <p className="body-copy">
                Du bleibst mit den Menschen in Kontakt, die dein Möbel mit
                dir geplant und umgesetzt haben. Wir kümmern uns darum, dass
                aus der gemeinsamen Idee ein fertiges Stück in deinem Zuhause
                wird.
              </p>
              <p className="body-copy">
                Kleinere Artikel aus unserer Kollektion Living4Toppings
                können wir auch deutschlandweit verschicken.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <figure>
            <div className="tile-frame">
              <img
                src="/media/team/stephan-verpackung.jpg"
                alt="Stephan verpackt kniend ein Tablar in eine Transportdecke"
                style={{ display: "block", width: "100%" }}
                loading="lazy"
              />
            </div>
            <figcaption className="caption meta" style={{ marginTop: 14 }}>
              Sorgfältig verpackt — persönlich geliefert und aufgebaut
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Deine Geschichte geht weiter</div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Ein Umzug, Familienzuwachs oder neue Wünsche: Dein Leben
                bleibt in Bewegung. Deshalb gehört die Möglichkeit zur
                Veränderung zu allen unseren Kollektionen. Gemeinsam schauen
                wir, wie sich dein Möbel umbauen, erweitern oder für eine
                neue Aufgabe gestalten lässt.
              </p>
              <p className="body-copy">
                Nicht mehr benötigte, weiterverwendbare Komponenten können
                wir nach Absprache mit den Umbaukosten verrechnen. Auch ein
                Rückkauf ist möglich.
              </p>
              <p className="body-copy">
                Und manchmal beginnt das nächste Kapitel bei der nächsten
                Generation. Genau dafür steht unsere Generations-Edition:
                Vorhandene Möbel und ihre Geschichte dürfen weiterleben – in
                einer neuen Form, für neue Bedürfnisse und mit derselben
                persönlichen Bedeutung.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 className="heading-display" style={{ maxWidth: "24ch" }}>
              Dein Leben verändert sich. Dein Lieblingsstück bleibt ein Teil
              davon.
            </h2>
            <div className="mt-40" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link href="/kontakt" className="btn-filled">
                Erzähl uns von deiner Idee
              </Link>
              <Link href="/shop" className="pill">
                Unsere Kreationen ansehen
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
