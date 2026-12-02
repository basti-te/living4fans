import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import KundenGalerie from "@/components/KundenGalerie";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Aus einer gemeinsamen Leidenschaft wurde Living4Fans: Alesja und Stephan Schonhöft gestalten in Steinfeld (Oldb.) persönliche Möbel aus gebrauchten Komponenten — mit Showroom im eigenen Zuhause.",
};

const GALERIE = [
  {
    src: "/media/team/beide-umarmung.jpg",
    alt: "Alesja und Stephan Schonhöft lachen gemeinsam vor einer großen weißen Regalwand",
    caption: "Gemeinsam seit dem ersten Sideboard",
  },
  {
    src: "/media/team/beide-fuenf-meter-regal.jpg",
    alt: "Stephan auf der Leiter, Alesja kniend — beide montieren eine hohe Regalwand",
    caption: "Oben und unten: Montage im Team",
  },
  {
    src: "/media/team/beide-von-hinten.jpg",
    alt: "Alesja und Stephan montieren gemeinsam einen Auszug in eine Regalwand",
    caption: "Jedes Fach sitzt millimetergenau",
  },
  {
    src: "/media/team/alesja-montage.jpg",
    alt: "Alesja montiert konzentriert ein Tablar über Kopf",
    caption: "Alesja bei der Montage",
  },
  {
    src: "/media/team/stephan-werkstatt-komponenten.jpg",
    alt: "Stephan montiert in der Werkstatt ein verchromtes Rohr, im Hintergrund sortierte Teileboxen",
    caption: "In unserem Lager: sortierte Einzelteile, keine fertigen Möbel",
  },
  {
    src: "/media/team/haende-gemeinsam.jpg",
    alt: "Zwei Hände arbeiten gemeinsam mit einer Ratsche an einem Chromrohr",
    caption: "Vier Hände, ein Handgriff",
  },
  {
    src: "/media/team/alesja-ral-beschriftung.jpg",
    alt: "Alesjas Hand beschriftet ein Etikett mit RAL 6003 Olivgrün auf einem Tablar",
    caption: "Jede Farbe hat einen Namen: RAL 6003, Olivgrün",
  },
  {
    src: "/media/team/beide-regal-leiter.jpg",
    alt: "Alesja und Stephan arbeiten an einer hohen Regalwand mit Leiter",
    caption: "Zwei Ebenen gleichzeitig",
  },
  {
    src: "/media/team/montage-detail-fuss.jpg",
    alt: "Hände justieren einen Nivellierfuß an einem verchromten Rohr",
    caption: "Bis der letzte Fuß exakt steht",
  },
];

export default function UeberUnsPage() {
  return (
    <>
      <section className="section">
        <div className="container">
          <span className="eyebrow">Über uns</span>
          <h1 className="heading-display" style={{ maxWidth: "24ch" }}>
            Aus einer gemeinsamen Leidenschaft wurde Living4Fans.
          </h1>
          <Reveal delay={100}>
            <p className="body-copy mt-40" style={{ maxWidth: "62ch" }}>
              Wir sind Alesja und Stephan Schonhöft – ein Ehepaar mit einer
              gemeinsamen Begeisterung für USM Haller. Wir lieben das klare
              Design, die Langlebigkeit und die Vielseitigkeit des Systems.
            </p>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <figure>
            <div className="tile-frame">
              <img
                src="/media/team/beide-regalwand.jpg"
                alt="Alesja und Stephan Schonhöft vor einer raumhohen weißen Regalwand"
                style={{ display: "block", width: "100%" }}
              />
            </div>
            <figcaption className="caption meta" style={{ marginTop: 14 }}>
              Alesja &amp; Stephan Schonhöft — Living4Fans, Steinfeld (Oldb.)
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Wie alles begann</div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Unsere Geschichte begann allerdings ganz einfach: mit einem
                alten Sideboard, das zu groß für unser Wohnzimmer war. Also
                kauften wir das nötige Spezialwerkzeug und bauten es um. Wir
                merkten schnell, wie viel Freude uns das gemeinsame Tüfteln
                machte.
              </p>
              <p className="body-copy">
                „Das ist wie Lego für Große“, scherzte Stephan damals. Ihn
                faszinierte die Präzision, mit der alles millimetergenau
                ineinanderpasste. Mich begeisterten die
                Gestaltungsmöglichkeiten. Die klaren, minimalistischen Linien
                bildeten einen wunderschönen Kontrast zu unserem warmen
                Holzhaus. Und aus den Teilen, die beim Umbau übrig geblieben
                waren, entstand schon die nächste Idee.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <hr className="hairline" />

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">
                Ein Beistelltisch. Und der Anfang von etwas Größerem.
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Ich wünschte mir einen Beistelltisch in C-Form, der sich um
                unser Sofa schmiegen sollte. Einen Platz für eine Tasse Tee
                oder den Laptop, wenn noch ein paar Aufgaben zu erledigen
                waren. Und weil ich Möbel mag, die mehr können, sollte er sich
                durch einfaches Umdrehen auch als Couchtisch nutzen lassen.
              </p>
              <p className="body-copy">
                Ich zeichnete meine Idee auf. Stephan berechnete, welche
                Komponenten wir brauchten, damit daraus ein praktisches und
                stabiles Möbel wurde.
              </p>
              <p className="body-copy">
                Einige besondere Teile fehlten uns noch. Also stöberten wir
                auf eBay und Kleinanzeigen, kauften erste Restbestände und
                Nachlässe auf und suchten, bis alles zusammenpasste.
                Irgendwann war der Tisch fertig. Und wieder waren Teile übrig.
              </p>
              <p className="body-copy">
                Daraus entstanden die nächsten Stücke: Uhren, ein Spiegel, ein
                Bilderrahmen, eine Lampe, ein Barwagen. Wir hatten Freude
                daran, gemeinsam kreativ zu sein, auszuprobieren und aus
                vorhandenen Komponenten etwas Eigenes zu gestalten.
              </p>
              <p className="body-copy">
                Unsere Projekte wurden immer außergewöhnlicher – bis hin zu
                einem fünf Meter hohen Regal, das sich in unserer Galerie bis
                in den Dachgiebel erstreckt. Mit jedem Projekt lernten wir die
                Komponenten besser kennen. Wir beschäftigten uns mit ihren
                Möglichkeiten und Grenzen, verwarfen Ideen und fanden neue
                Lösungen.
              </p>
              <p className="body-copy">
                Und immer wieder fragten Freunde und Bekannte bei uns zu
                Besuch: „Wo kann man solche Möbel kaufen?“ So wurde aus
                unserer Leidenschaft die Idee für Living4Fans.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "var(--gap)",
            }}
          >
            <figure>
              <div className="tile-frame">
                <img
                  src="/media/team/komponenten-planung.jpg"
                  alt="Werktisch mit Skizzenbuch, verchromten Rohren und sortierten Verbindungsteilen"
                  style={{ display: "block", width: "100%" }}
                  loading="lazy"
                />
              </div>
              <figcaption className="caption" style={{ marginTop: 14 }}>
                Skizze, Rohre, Kugeln: So beginnt ein neues Stück
              </figcaption>
            </figure>
            <figure>
              <div className="tile-frame">
                <img
                  src="/media/team/haende-kugeln.jpg"
                  alt="Offene Hände halten verchromte Verbindungskugeln"
                  style={{ display: "block", width: "100%" }}
                  loading="lazy"
                />
              </div>
              <figcaption className="caption" style={{ marginTop: 14 }}>
                In gebrauchten Komponenten steckt die nächste Idee
              </figcaption>
            </figure>
          </div>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">
                Unser Zuhause ist heute auch unser Showroom.
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Hier laden wir dich ein, unsere Möbel dort kennenzulernen, wo
                sie ihren Ursprung haben: mitten im Leben. Du kannst sie in
                einem echten Wohnumfeld ansehen, ihre Funktionen entdecken und
                selbst ausprobieren.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <hr className="hairline" />

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">
                Unser Hobby ist längst zu einem Unternehmen geworden.
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Die Rollen sind dabei noch immer so verteilt wie bei unserem
                ersten Beistelltisch: Ich entwickle gemeinsam mit dir die
                Ideen und plane dein Möbel. Stephan prüft die technische
                Machbarkeit und sorgt dafür, dass Gestaltung und Konstruktion
                zusammenpassen. Und wenn dein Statement-Piece fertig ist,
                liefern wir es persönlich und bauen es gemeinsam bei dir auf.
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
                src="/media/team/beide-montage-auszug.jpg"
                alt="Alesja und Stephan montieren gemeinsam kniend einen Auszug in ein weißes Sideboard"
                style={{ display: "block", width: "100%" }}
                loading="lazy"
              />
            </div>
            <figcaption className="caption meta" style={{ marginTop: 14 }}>
              Eingespielt seit dem ersten Beistelltisch
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">Drei Generationen. Viele Ideen.</div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Mittlerweile ist Living4Fans selbst ein Stück
                Generations-Edition geworden. Denn heute bringen sich drei
                Generationen unserer Familie in den Betrieb ein. Mit unserer
                Begeisterung haben wir längst auch unsere Eltern angesteckt.
              </p>
              <p className="body-copy">
                Jetzt plant ein Tischler die Holzarbeiten und eine
                Schneidermeisterin fertigt passende textile Ergänzungen. Auch
                die nächste Generation teilt bereits unsere Begeisterung fürs
                Tüfteln und rückt den Nachhaltigkeitsgedanken in den
                Vordergrund unseres Unternehmens.
              </p>
              <p className="body-copy">
                So kommen bei uns unterschiedliche Fähigkeiten, Erfahrungen
                und Perspektiven zusammen. Wir lernen voneinander, entwickeln
                gemeinsam Ideen und geben Wissen weiter.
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
                src="/media/team/naeharbeit-toppings.jpg"
                alt="Hände einer Schneiderin an der Nähmaschine mit gemustertem Stoff"
                style={{ display: "block", width: "100%" }}
                loading="lazy"
              />
            </div>
            <figcaption className="caption meta" style={{ marginTop: 14 }}>
              Textile Ergänzungen entstehen in Handarbeit — Living4Toppings
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="section">
        <div className="container">
          <div className="split">
            <Reveal>
              <div className="split-label">
                Wir möchten weitergeben, was uns begeistert.
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-copy">
                Unsere eigene Geschichte hat uns gezeigt, was aus gebrauchten
                Komponenten entstehen kann. In ihnen stecken wertvolle
                Materialien, durchdachte Technik und Möglichkeiten für viele
                weitere Jahre.
              </p>
              <p className="body-copy">
                Deshalb erhalten wir sie, arbeiten sie auf und ergänzen sie
                mit passenden Elementen zu eigenen Living4Fans-Kreationen.
              </p>
              <p className="body-copy">
                Wir möchten Möbel gestalten, die persönlich sind, lange Freude
                machen und sich verändern lassen, wenn das Leben neue
                Anforderungen stellt. So können vertraute Stücke bleiben,
                Ressourcen geschont und wiederholte Neuanschaffungen vermieden
                werden.
              </p>
              <p className="body-copy">
                Mit unseren Kollektionen und dem Aufbau unserer eigenen Marke
                schreiben wir diese Geschichte nun weiter.
              </p>
              <p className="body-copy">
                Was uns antreibt, ist noch immer die Freude vom Anfang: eine
                Idee aufzeichnen, gemeinsam eine Lösung finden und erleben,
                wie daraus ein Möbel wird, das im Alltag seinen Platz findet.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="ueber-grid">
            <Reveal>
              <figure>
                <div className="tile-frame">
                  <img
                    src="/media/team/beide-lachen.jpg"
                    alt="Alesja lehnt lachend über Stephans Schulter"
                    style={{ display: "block", width: "100%" }}
                    loading="lazy"
                  />
                </div>
              </figure>
            </Reveal>
            <Reveal delay={100}>
              <div>
                <h2 className="heading-display" style={{ maxWidth: "16ch" }}>
                  Vielleicht beginnt die nächste Geschichte bei dir.
                </h2>
                <p className="body-copy mt-40">Alesja &amp; Stephan Schonhöft</p>
                <div
                  style={{
                    marginTop: 40,
                    display: "flex",
                    gap: 14,
                    flexWrap: "wrap",
                  }}
                >
                  <Link href="/kontakt" className="btn-filled">
                    Erzähl uns von deiner Idee
                  </Link>
                  <Link href="/konzept" className="pill">
                    Unser Konzept
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="fakten-row">
            <div className="fakten-cell">
              <span className="label">Showroom</span>
              <span>Unser Zuhause in Steinfeld (Oldb.) — Besuch nach Absprache</span>
            </div>
            <div className="fakten-cell">
              <span className="label">Lieferung</span>
              <span>Persönlich mit Aufbau — im Umkreis von rund 200 km</span>
            </div>
            <div className="fakten-cell">
              <span className="label">Drei Generationen</span>
              <span>Familie, Tischler und Schneidermeisterin im Betrieb</span>
            </div>
          </div>
        </div>
      </section>

      <hr className="hairline" />

      {/* Einblicke — Fotostrecke */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Einblicke</span>
            <h2 className="heading-display mb-68" style={{ maxWidth: "20ch" }}>
              Zwei, die gern gemeinsam anpacken.
            </h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "var(--gap)",
            }}
          >
            {GALERIE.map((foto, i) => (
              <Reveal key={foto.src} delay={(i % 3) * 100}>
                <figure>
                  <div className="tile-frame">
                    <img
                      src={foto.src}
                      alt={foto.alt}
                      style={{ display: "block", width: "100%" }}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="caption" style={{ marginTop: 14 }}>
                    {foto.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <hr className="hairline" />

      <section className="section" id="kundenbilder">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Kundenbilder</span>
            <h2 className="heading-display mb-40" style={{ maxWidth: "20ch" }}>
              Angekommen — bei unseren Kunden.
            </h2>
            <p className="body-copy mb-68">
              Aus Wohnzimmern, Fluren, Praxen und Büros: So leben unsere
              aufbereiteten Möbelstücke weiter. Vielen Dank an alle, die uns
              ihre Bilder schicken.
            </p>
          </Reveal>
          <KundenGalerie />
        </div>
      </section>
    </>
  );
}
