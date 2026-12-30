import Link from "next/link";

// Pillar article for the "format CV canadien / CV québécois" keyword cluster
// (see the niche-keyword plan). Other Canada-focused posts should link here
// rather than re-explain the format, so this page stays the single target.

const linkClass = "font-medium underline underline-offset-4";

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-xl font-semibold text-foreground">
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold text-foreground">{children}</h3>;
}

const TOC = [
  { id: "resume", label: "L'essentiel en un tableau" },
  { id: "retirer", label: "Ce qu'il faut retirer de votre CV" },
  { id: "ajouter", label: "Ce qu'il faut ajouter" },
  { id: "sections", label: "La structure d'un CV canadien, section par section" },
  { id: "longueur", label: "Combien de pages, quelle mise en page ?" },
  { id: "quebec", label: "CV québécois ou CV du Canada anglais ?" },
  { id: "exemple", label: "Exemple de CV canadien" },
  { id: "faq", label: "Questions fréquentes" },
];

const COMPARISON: { item: string; europe: string; canada: string }[] = [
  { item: "Photo", europe: "Fréquente, parfois attendue", canada: "Jamais" },
  { item: "Date de naissance, âge", europe: "Souvent indiqués", canada: "Jamais" },
  { item: "Situation familiale", europe: "Parfois indiquée", canada: "Jamais" },
  { item: "Nationalité", europe: "Parfois en en-tête", canada: "Non — on indique le statut de travail" },
  { item: "Adresse", europe: "Adresse complète", canada: "Ville et province suffisent" },
  { item: "Longueur", europe: "1 à 3 pages selon le pays", canada: "1 à 2 pages" },
  { item: "Accroche", europe: "Objectif ou titre", canada: "Profil professionnel de 2 à 4 lignes" },
  { item: "Expériences", europe: "Missions et responsabilités", canada: "Réalisations concrètes, chiffrées si possible" },
  { item: "Bénévolat", europe: "Rubrique secondaire", canada: "Rubrique valorisée" },
  { item: "Références", europe: "Rarement demandées", canada: "Demandées, mais sur un document séparé" },
  { item: "Signature, date", europe: "Parfois en bas de page", canada: "Jamais" },
];

export function CvNouvelArrivantCanada() {
  return (
    <div className="space-y-10 text-base leading-relaxed text-foreground/90">
      <p>
        Beaucoup de nouveaux arrivants postulent d&apos;abord avec le CV qu&apos;ils utilisaient dans leur pays
        d&apos;origine, simplement traduit. Le problème n&apos;est presque jamais le parcours lui-même : c&apos;est
        que le document contient des éléments qu&apos;un recruteur canadien n&apos;attend pas, et qu&apos;il lui en
        manque d&apos;autres qu&apos;il cherche par réflexe. Ces détails de forme se voient en quelques secondes,
        avant même que le contenu ne soit lu.
      </p>
      <p>
        Ce guide reprend le format de CV canadien de A à Z : ce qu&apos;il faut retirer, ce qu&apos;il faut ajouter,
        l&apos;ordre des sections, la longueur, les différences entre le Québec et le reste du Canada, et un exemple
        complet dont vous pouvez vous inspirer.
      </p>

      <nav aria-label="Sommaire" className="rounded-lg border border-border bg-muted/40 p-6">
        <p className="font-semibold text-foreground">Sommaire</p>
        <ol className="mt-3 list-inside list-decimal space-y-1">
          {TOC.map((entry) => (
            <li key={entry.id}>
              <a href={`#${entry.id}`} className="underline-offset-4 hover:underline">
                {entry.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section className="space-y-4">
        <H2 id="resume">L&apos;essentiel en un tableau : CV européen vs CV canadien</H2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-foreground">
                <th className="py-2 pr-4 font-semibold">Élément</th>
                <th className="py-2 pr-4 font-semibold">CV français / européen</th>
                <th className="py-2 font-semibold">CV canadien</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.item} className="border-b border-border/60 align-top">
                  <td className="py-2 pr-4 font-medium text-foreground">{row.item}</td>
                  <td className="py-2 pr-4">{row.europe}</td>
                  <td className="py-2">{row.canada}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <H2 id="retirer">Ce qu&apos;il faut retirer de votre CV</H2>
        <p>
          Ces éléments sont courants en France, au Maghreb et dans une bonne partie de l&apos;Europe, mais n&apos;ont
          pas leur place sur un CV canadien. Les laisser n&apos;est pas seulement inutile : c&apos;est souvent perçu
          comme une méconnaissance des codes locaux.
        </p>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong className="text-foreground">La photo.</strong> Elle n&apos;est jamais demandée et son absence ne
            sera jamais remarquée. Beaucoup d&apos;employeurs préfèrent même ne pas en recevoir, pour se protéger de
            toute accusation de discrimination à l&apos;embauche.
          </li>
          <li>
            <strong className="text-foreground">La date de naissance et l&apos;âge.</strong> Les lois canadiennes
            sur les droits de la personne encadrent strictement ce qu&apos;un employeur peut demander à un candidat
            ; au Québec, la Charte des droits et libertés de la personne interdit par exemple de demander dans un
            formulaire d&apos;emploi des renseignements liés à l&apos;âge, à l&apos;état civil ou à l&apos;origine.
            Inutile donc de les fournir spontanément.
          </li>
          <li>
            <strong className="text-foreground">La situation familiale.</strong> Marié·e, célibataire, nombre
            d&apos;enfants : une information qui n&apos;a rien à faire ici et qui peut mettre mal à l&apos;aise un
            recruteur qui sait qu&apos;il ne doit pas en tenir compte.
          </li>
          <li>
            <strong className="text-foreground">La nationalité en en-tête.</strong> Pas besoin d&apos;écrire «
            Nationalité : française ». Ce qui intéresse le recruteur, c&apos;est votre droit de travailler au Canada
            (voir plus bas).
          </li>
          <li>
            <strong className="text-foreground">L&apos;adresse complète.</strong> La ville et la province suffisent
            (« Montréal, QC »).
          </li>
          <li>
            <strong className="text-foreground">La signature et la date en bas de page.</strong> Une convention de
            document administratif qui n&apos;existe pas sur un CV nord-américain.
          </li>
          <li>
            <strong className="text-foreground">« Références disponibles sur demande ».</strong> C&apos;est
            sous-entendu : la ligne n&apos;apporte rien.
          </li>
          <li>
            <strong className="text-foreground">Les loisirs génériques.</strong> « Lecture, cinéma, voyages » ne dit
            rien de vous. Gardez une rubrique « Intérêts » seulement si elle apporte quelque chose de précis
            (compétition sportive, projet personnel, engagement associatif).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <H2 id="ajouter">Ce qu&apos;il faut ajouter</H2>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong className="text-foreground">Votre statut de travail, en une ligne.</strong> « Résident
            permanent », « Citoyen canadien », « Permis de travail ouvert » ou « Permis vacances-travail (PVT) valide
            jusqu&apos;en [date] ». Cela répond immédiatement à la première question du recruteur (« cette personne
            peut-elle être embauchée légalement ? ») sans qu&apos;il ait à la poser. Vérifiez la formulation exacte
            correspondant à votre permis auprès d&apos;une source officielle.
          </li>
          <li>
            <strong className="text-foreground">Un ancrage local.</strong> Un numéro de téléphone canadien, une
            mention « Basé·e à Montréal » ou « Disponible à Toronto dès [date] ». Un CV avec un numéro étranger et
            aucune indication de date d&apos;arrivée est souvent mis de côté, faute de savoir si vous êtes réellement
            disponible.
          </li>
          <li>
            <strong className="text-foreground">Un profil professionnel en haut du CV</strong>, à la place de
            l&apos;ancien « objectif de carrière » : ce qui vous définit professionnellement et ce que vous apportez,
            pas ce que vous cherchez.
          </li>
          <li>
            <strong className="text-foreground">Votre niveau en français et en anglais</strong>, précisément. Au
            Canada, et particulièrement à Montréal, le bilinguisme est un critère de tri fréquent. Si vous avez passé
            un test (TEF, TCF, IELTS, CELPIP), le résultat est un repère concret pour le recruteur.
          </li>
          <li>
            <strong className="text-foreground">Votre bénévolat.</strong> Il est beaucoup plus valorisé au Canada
            qu&apos;en France, et c&apos;est souvent la première « expérience canadienne » d&apos;un nouvel arrivant.
          </li>
        </ul>
      </section>

      <section className="space-y-5">
        <H2 id="sections">La structure d&apos;un CV canadien, section par section</H2>
        <p>Dans cet ordre, pour la grande majorité des postes :</p>

        <div className="space-y-2">
          <H3>1. En-tête</H3>
          <p>
            Nom et prénom, titre professionnel visé, ville et province, téléphone, courriel, lien LinkedIn. Puis la
            ligne sur votre statut de travail. Rien d&apos;autre.
          </p>
        </div>

        <div className="space-y-2">
          <H3>2. Profil professionnel</H3>
          <p>
            Deux à quatre lignes qui résument votre métier, vos années d&apos;expérience, votre spécialité et ce qui
            vous distingue. Ce paragraphe doit changer d&apos;une offre à l&apos;autre pour reprendre les termes du
            poste visé : c&apos;est l&apos;un des endroits où un logiciel de tri cherche ses mots-clés.
          </p>
        </div>

        <div className="space-y-2">
          <H3>3. Compétences clés</H3>
          <p>
            Une courte liste de compétences techniques et métier, formulées avec les mots exacts de l&apos;offre
            quand vous les maîtrisez réellement. Évitez les barres de niveau et les graphiques : un ATS ne sait pas
            les lire.
          </p>
        </div>

        <div className="space-y-2">
          <H3>4. Expérience professionnelle</H3>
          <p>
            Ordre antichronologique, la plus récente en premier. Pour chaque poste : intitulé, employeur, ville et
            pays, dates (mois et année). Puis trois à cinq puces qui commencent par un verbe d&apos;action et
            décrivent un résultat plutôt qu&apos;une responsabilité : « Réduit de 20 % les délais de traitement des
            commandes » plutôt que « Responsable du traitement des commandes ».
          </p>
          <p>
            Gardez le nom réel de vos employeurs étrangers. Si l&apos;entreprise est inconnue au Canada, ajoutez une
            précision entre parenthèses : secteur, taille, chiffre d&apos;affaires (« Groupe industriel, 2 000
            employés »). N&apos;inventez jamais d&apos;équivalent canadien : cela se vérifie toujours.
          </p>
        </div>

        <div className="space-y-2">
          <H3>5. Formation</H3>
          <p>
            Diplôme, établissement, pays, année d&apos;obtention. Un intitulé comme « Master 2 » ou « BTS » ne
            parlera pas forcément à un recruteur nord-américain : ajoutez un repère entre parenthèses, et si vous
            avez une évaluation officielle, mentionnez-la. Au Québec, il s&apos;agit de l&apos;Évaluation comparative
            des études effectuées hors du Québec, délivrée par le ministère de l&apos;Immigration (MIFI) ; dans le
            reste du Canada, d&apos;une évaluation d&apos;organismes comme WES. Exemple : « Master en finance,
            Université de Lyon, France, 2019 — évaluation comparative MIFI : équivalent d&apos;une maîtrise ».
          </p>
          <p>
            Attention : pour les professions réglementées (ingénieur, infirmier, comptable…), l&apos;exercice
            passe par un ordre professionnel. Le CV ne doit pas laisser entendre que vous êtes déjà membre si ce
            n&apos;est pas le cas ; indiquez plutôt « Démarche d&apos;admission en cours auprès de [ordre] ».
          </p>
        </div>

        <div className="space-y-2">
          <H3>6. Bénévolat et engagement</H3>
          <p>
            Même structure que l&apos;expérience professionnelle. Une mission de bénévolat de quelques mois dans une
            organisation canadienne prouve votre intégration, votre niveau de langue et vous donne une référence
            locale.
          </p>
        </div>

        <div className="space-y-2">
          <H3>7. Langues et certifications</H3>
          <p>
            Langues avec un niveau explicite (« Français : langue maternelle — Anglais : courant, IELTS 7,5 »), puis
            certifications professionnelles avec leur année.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <H2 id="longueur">Combien de pages, quelle mise en page ?</H2>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong className="text-foreground">Une page</strong> pour un début de carrière,{" "}
            <strong className="text-foreground">deux pages maximum</strong> au-delà. Les CV de trois pages ou plus
            sont réservés aux parcours académiques et médicaux.
          </li>
          <li>
            <strong className="text-foreground">Une seule colonne</strong>, des titres de section standard («
            Expérience professionnelle », « Formation »), une police lisible. Les grands employeurs canadiens
            utilisent presque tous un ATS (Workday, Taleo, SuccessFactors…), et les mises en page à colonnes ou à
            tableaux sont celles qu&apos;ils lisent le plus mal — voir{" "}
            <Link href="/fr/blog/erreurs-de-mise-en-forme-cv-ats" className={linkClass}>
              les erreurs de mise en forme qui empêchent un ATS de lire votre CV
            </Link>
            .
          </li>
          <li>
            <strong className="text-foreground">Un PDF ou un fichier Word</strong> selon ce que demande
            l&apos;offre, nommé clairement (« Prenom-Nom-CV.pdf »).
          </li>
          <li>
            <strong className="text-foreground">Pas de « je »</strong> : les puces commencent directement par le
            verbe, en français comme en anglais.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <H2 id="quebec">CV québécois ou CV du Canada anglais ?</H2>
        <p>
          La structure est la même partout au Canada. Ce qui change, c&apos;est la langue et le vocabulaire :
        </p>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong className="text-foreground">Au Québec</strong>, on parle de « CV » et de « lettre de
            présentation » (plutôt que « lettre de motivation »). La plupart des offres francophones attendent un CV
            en français, même pour un poste où l&apos;anglais est requis.
          </li>
          <li>
            <strong className="text-foreground">Dans le reste du Canada</strong>, le document s&apos;appelle un «
            resume » et s&apos;accompagne d&apos;une « cover letter ». En anglais, le mot « CV » désigne plutôt un
            document académique long et exhaustif.
          </li>
          <li>
            <strong className="text-foreground">Le québécois a son vocabulaire</strong> : « courriel » plutôt que «
            e-mail », « cellulaire » plutôt que « portable », « baccalauréat » pour un diplôme universitaire de
            premier cycle (et non le bac français). Utiliser les bons termes montre que vous connaissez le marché.
          </li>
        </ul>
        <p>
          Pour choisir la langue selon l&apos;employeur et la région, voir{" "}
          <Link href="/fr/blog/cv-francais-vs-anglais-canada" className={linkClass}>
            CV en français ou en anglais : que choisir pour postuler au Canada ?
          </Link>
        </p>
      </section>

      <section className="space-y-4">
        <H2 id="exemple">Exemple de CV canadien</H2>
        <p>
          Voici à quoi ressemble le haut d&apos;un CV d&apos;une personne arrivée de France avec un PVT, réécrit au
          format canadien (profil fictif) :
        </p>
        <div className="space-y-4 rounded-lg border border-border bg-card p-6 font-mono text-sm leading-relaxed">
          <div>
            <p className="font-semibold text-foreground">CAMILLE MARTIN</p>
            <p>Analyste marketing numérique</p>
            <p>Montréal, QC · 514 555-0123 · camille.martin@example.com · linkedin.com/in/camillemartin</p>
            <p>Permis vacances-travail (PVT) valide jusqu&apos;en mars 2028</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">PROFIL</p>
            <p>
              Analyste marketing numérique avec 5 ans d&apos;expérience en acquisition payante et en analyse de
              données pour des marques de commerce en ligne. Spécialisée en Google Ads et GA4. Bilingue français et
              anglais.
            </p>
          </div>
          <div>
            <p className="font-semibold text-foreground">EXPÉRIENCE PROFESSIONNELLE</p>
            <p>Chargée d&apos;acquisition — Maisonnette (commerce en ligne, 120 employés), Lyon, France</p>
            <p>Janvier 2022 – Août 2026</p>
            <ul className="mt-1 list-inside list-disc">
              <li>Réduit de 28 % le coût par acquisition en restructurant les campagnes Google Ads</li>
              <li>Géré un budget publicitaire annuel de 400 000 €</li>
              <li>Mis en place les tableaux de bord GA4 utilisés par 3 équipes</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-foreground">BÉNÉVOLAT</p>
            <p>Bénévole communication — banque alimentaire de quartier, Montréal · Depuis octobre 2026</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">FORMATION</p>
            <p>Master en marketing, Université Lumière Lyon 2, France, 2021</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">LANGUES</p>
            <p>Français : langue maternelle · Anglais : courant (IELTS 7,0)</p>
          </div>
        </div>
        <p>
          Remarquez ce qui n&apos;y figure pas : ni photo, ni âge, ni adresse complète, ni nationalité, ni loisirs
          génériques. Et chaque puce d&apos;expérience décrit un résultat, pas une tâche.
        </p>
      </section>

      <section className="space-y-4">
        <H2 id="faq">Questions fréquentes sur le CV canadien</H2>
        <div className="space-y-2">
          <H3>Faut-il mettre une photo sur un CV au Canada ?</H3>
          <p>Non, jamais, sauf pour des métiers très particuliers comme le mannequinat ou le spectacle.</p>
        </div>
        <div className="space-y-2">
          <H3>Un CV canadien doit-il faire une seule page ?</H3>
          <p>
            Pas obligatoirement. Une page convient en début de carrière ; au-delà de quelques années
            d&apos;expérience, deux pages sont tout à fait normales. Au-delà de deux pages, il faut couper.
          </p>
        </div>
        <div className="space-y-2">
          <H3>Faut-il traduire le nom de mes anciens employeurs ou de mes diplômes ?</H3>
          <p>
            Non. Gardez les noms réels et ajoutez une courte explication entre parenthèses si nécessaire.
            L&apos;évaluation comparative de vos diplômes sert justement à donner une équivalence officielle.
          </p>
        </div>
        <div className="space-y-2">
          <H3>Dois-je mettre mes références sur le CV ?</H3>
          <p>
            Non. Les employeurs canadiens contactent souvent des références, mais en fin de processus. Préparez-les
            sur un document séparé (nom, poste, lien avec vous, coordonnées) et envoyez-le quand on vous le demande.
          </p>
        </div>
        <div className="space-y-2">
          <H3>Mon CV doit-il être différent pour chaque offre ?</H3>
          <p>
            Le format reste le même, mais le profil, l&apos;ordre des compétences et les puces mises en avant
            doivent s&apos;adapter à chaque offre. On explique pourquoi dans{" "}
            <Link href="/fr/blog/adapter-son-cv-a-chaque-offre" className={linkClass}>
              Faut-il vraiment un CV différent pour chaque offre d&apos;emploi ?
            </Link>
          </p>
        </div>
      </section>

      <div className="space-y-3 rounded-lg border border-border bg-muted/40 p-6">
        <p className="text-foreground">
          Votre CV est au format canadien ? Vérifiez qu&apos;il passe les filtres d&apos;un employeur précis avec
          notre{" "}
          <Link href="/fr/tools/ats-score" className={linkClass}>
            simulateur ATS gratuit
          </Link>
          , sans inscription.
        </p>
        <p className="text-foreground">
          Et pour ne pas tout réécrire à chaque candidature, CVMatch part de votre CV maître, avec votre parcours
          réel, et l&apos;adapte à chaque offre dans la langue qu&apos;elle demande :{" "}
          <Link href="/fr/register" className={linkClass}>
            créez un compte gratuit
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
