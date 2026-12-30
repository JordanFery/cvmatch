import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";

// Indexable copy under the ATS tool form. Without it the page is little more
// than an H1 and a form, which gives search engines almost nothing to rank
// for queries like "simulateur ats cv" / "test cv ats gratuit" (the page's
// top Search Console queries). Blog links are French-only, like the blog.

const linkClass = "font-medium underline underline-offset-4";

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-semibold text-foreground">{children}</h2>;
}

function ExplainerFr() {
  return (
    <>
      <section className="space-y-3">
        <H2>Comment fonctionne ce simulateur ATS ?</H2>
        <p>
          Un ATS (Applicant Tracking System) est le logiciel qu&apos;utilisent la plupart des entreprises pour
          recevoir, trier et classer les candidatures. Avant qu&apos;un recruteur ne lise votre CV, l&apos;ATS
          l&apos;a déjà découpé en sections et comparé aux exigences de l&apos;offre. Ce simulateur reproduit cette
          comparaison : il lit votre CV comme le ferait un logiciel de tri, le confronte au texte de l&apos;offre et
          vous montre ce qui correspond, ce qui manque et ce qu&apos;il faudrait reformuler.
        </p>
      </section>

      <section className="space-y-3">
        <H2>Ce que le test de CV vous donne</H2>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong className="text-foreground">Un score de compatibilité</strong> entre votre CV et cette offre
            précise — pas une note générique de « qualité » du CV.
          </li>
          <li>
            <strong className="text-foreground">Les mots-clés et compétences manquants</strong> : ceux que
            l&apos;offre demande et que votre CV ne mentionne pas, ou pas avec les mêmes termes.
          </li>
          <li>
            <strong className="text-foreground">Des recommandations concrètes</strong> pour rapprocher votre CV de
            l&apos;offre, sans inventer d&apos;expérience que vous n&apos;avez pas.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <H2>Pourquoi tester son CV pour chaque offre ?</H2>
        <p>
          Un même CV peut obtenir un bon score pour une offre et un score faible pour une autre, simplement parce que
          les deux employeurs ne décrivent pas le poste avec les mêmes mots. C&apos;est la raison pour laquelle il
          vaut mieux{" "}
          <Link href="/fr/blog/adapter-son-cv-a-chaque-offre" className={linkClass}>
            adapter son CV à chaque offre
          </Link>{" "}
          plutôt que d&apos;envoyer partout la même version. La mise en page compte aussi : colonnes, tableaux et
          en-têtes peuvent rendre un CV illisible pour un ATS — voir{" "}
          <Link href="/fr/blog/erreurs-de-mise-en-forme-cv-ats" className={linkClass}>
            les erreurs de mise en forme qui bloquent un ATS
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <H2>Vous postulez au Canada ?</H2>
        <p>
          Les grands employeurs canadiens passent presque tous par un ATS, et les codes du CV y sont différents de
          ceux de la France ou de l&apos;Europe (pas de photo, pas d&apos;âge, une à deux pages). Avant de lancer le
          test, vérifiez que votre CV respecte le{" "}
          <Link href="/fr/blog/cv-nouvel-arrivant-canada" className={linkClass}>
            format de CV canadien
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <H2>Questions fréquentes</H2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-foreground">Le simulateur ATS est-il vraiment gratuit ?</h3>
            <p>Oui : 3 analyses par jour, sans inscription et sans carte bancaire.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Mon CV est-il conservé ?</h3>
            <p>
              Non. Le texte collé est transmis à notre moteur d&apos;analyse (basé sur l&apos;IA) le temps de
              calculer le résultat affiché, puis il n&apos;est enregistré nulle part de notre côté — ni base de
              données, ni compte.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Un bon score garantit-il un entretien ?</h3>
            <p>
              Non. Un score élevé signifie que votre CV a de bonnes chances de passer le premier tri automatique et
              d&apos;être lu. Ce qui se passe ensuite dépend du recruteur, de votre parcours et du nombre de
              candidatures reçues.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function ExplainerEn() {
  return (
    <>
      <section className="space-y-3">
        <H2>How does this ATS checker work?</H2>
        <p>
          An ATS (Applicant Tracking System) is the software most companies use to receive, sort and rank job
          applications. Before a recruiter reads your resume, the ATS has already parsed it into sections and
          compared it with the job requirements. This tool reproduces that comparison: it reads your resume the way
          screening software would, matches it against the job posting, and shows you what matches, what is missing
          and what to rephrase.
        </p>
      </section>

      <section className="space-y-3">
        <H2>What the resume scan gives you</H2>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong className="text-foreground">A compatibility score</strong> for this specific job posting — not a
            generic resume &quot;quality&quot; grade.
          </li>
          <li>
            <strong className="text-foreground">Missing keywords and skills</strong>: the ones the posting asks for
            that your resume doesn&apos;t mention, or doesn&apos;t mention in the same words.
          </li>
          <li>
            <strong className="text-foreground">Concrete recommendations</strong> to bring your resume closer to the
            posting, without inventing experience you don&apos;t have.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <H2>Frequently asked questions</H2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-foreground">Is the ATS checker really free?</h3>
            <p>Yes: 3 analyses per day, no sign-up and no credit card.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Is my resume stored?</h3>
            <p>
              No. The text you paste is sent to our AI-based analysis engine just long enough to compute the result
              shown on screen; we don&apos;t save it anywhere — no database, no account.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Does a high score guarantee an interview?</h3>
            <p>
              No. A high score means your resume is likely to get through the first automated screen and be read.
              What happens next depends on the recruiter, your background and how many applications they receive.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function ToolExplainer({ locale }: { locale: Locale }) {
  return (
    <div className="mt-16 space-y-8 border-t border-border pt-12 text-base leading-relaxed text-foreground/90">
      {locale === "fr" ? <ExplainerFr /> : <ExplainerEn />}
    </div>
  );
}
