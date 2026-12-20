import type { QuoteProduct } from "@/app/accueil-v2/LeadForm";

// Pages de référencement (thèmes + villes).
// Règles de rédaction : uniquement des faits Hismar vérifiables, pas de prix ni de promesse chiffrée inventée,
// pas le mot « rénovation » (cible : villas neuves), ton sobre de la charte.

export type Faq = { q: string; a: string };
export type Section = {
  h2: string;
  paras?: string[];
  bullets?: string[];
  ordered?: boolean;
  images?: { src: string; label: string }[];
};

export type SeoPage = {
  slug: string;
  kind: "theme" | "ville";
  navLabel: string; // libellé dans le pied de page
  title: string; // balise <title>
  description: string; // meta description
  eyebrow: string;
  h1: string;
  intro: string[];
  image: { src: string; alt: string };
  sections: Section[];
  faq: Faq[];
  /** mots recherchés dans le titre / la catégorie des réalisations Kangaroo */
  galleryKeywords: string[];
  quoteProduct?: QuoteProduct;
  /** identifiant Google Ads remarketing dynamique */
  remarketingId?: string;
  related: string[]; // slugs des pages liées
};

// ── FAQ communes (reprises et adaptées selon les pages) ──
const FAQ_PLANS: Faq = {
  q: "Pour quels projets proposez-vous des plans 2D et 3D ?",
  a: "Les plans 2D et 3D sont offerts pour les cuisines, placards et dressings. Après la prise de mesures, vous validez leur aménagement et leurs finitions avant fabrication.",
};
const FAQ_MATERIAUX: Faq = {
  q: "Quels bois et matériaux utilisez-vous ?",
  a: "Nous travaillons des bois et panneaux européens certifiés E1, à faible émission de formaldéhyde, ainsi que des placages naturels comme le noyer et le chêne. Les finitions sont vernies, huilées ou laquées selon votre projet, et la quincaillerie provient de fabricants européens comme Blum, Hettich ou Häfele.",
};
const FAQ_DELAIS: Faq = {
  q: "Quels sont les délais de réalisation ?",
  a: "Ils dépendent de la taille du projet et du nombre d'ouvrages. Le délai de fabrication et de pose est indiqué dans votre devis, après validation du projet. Dans une villa en construction, le mieux est de nous contacter avant les finitions pour caler la pose sur votre planning de chantier.",
};
const FAQ_DEVIS: Faq = {
  q: "Comment obtenir un devis ?",
  a: "Remplissez le formulaire de demande de devis ou écrivez-nous sur WhatsApp au 06 62 17 70 69. Nous vous répondons sous 48 heures pour organiser la suite.",
};
const FAQ_ZONES: Faq = {
  q: "Intervenez-vous en dehors de Casablanca ?",
  a: "Oui. Tout est fabriqué dans notre atelier de Casablanca, puis livré et posé par nos équipes partout au Maroc : Dar Bouazza, Bouskoura, Mohammedia, Bouznika, Rabat et au-delà.",
};
const FAQ_CLE_EN_MAIN: Faq = {
  q: "Que signifie « menuiserie clé en main » ?",
  a: "Un seul interlocuteur pour toute la menuiserie bois de votre villa : portes, placards, dressings, cuisine, habillages. Nous prenons les mesures, validons les dimensions et les finitions avec vous, puis fabriquons et posons. Vous évitez de coordonner plusieurs artisans et obtenez un ensemble cohérent, mêmes essences et mêmes finitions dans toute la maison.",
};

const CTA_ZONE_LINKS = [
  "menuiserie-bois-dar-bouazza",
  "menuiserie-bois-bouskoura",
  "menuiserie-bois-mohammedia",
  "menuiserie-bois-bouznika",
  "menuiserie-bois-rabat",
];

// ── Fabrique d'une page ville (texte propre à chaque ville) ──
function ville(opts: {
  slug: string;
  nom: string;
  image: { src: string; alt: string };
  intro: string[];
  contexte: Section;
  logistique: string;
  faqLocale: Faq;
}): SeoPage {
  const { nom } = opts;
  return {
    slug: opts.slug,
    kind: "ville",
    navLabel: nom,
    title: `Menuiserie Bois sur Mesure à ${nom} | Hismar depuis 1968`,
    description: `Menuiserie bois sur mesure à ${nom} : portes, placards, dressings et cuisines pour villas neuves. Fabriqué dans notre atelier de Casablanca, posé par nos équipes.`,
    eyebrow: `MENUISERIE BOIS · ${nom.toUpperCase()}`,
    h1: `Menuiserie bois sur mesure à ${nom}`,
    intro: opts.intro,
    image: opts.image,
    sections: [
      opts.contexte,
      {
        h2: `Ce que nous réalisons à ${nom}`,
        bullets: [
          "Portes d'entrée en bois massif ou placage, dont les portes pivot",
          "Portes intérieures classiques ou invisibles, à fleur du chambranle",
          "Placards et dressings pleine hauteur, avec éclairage intégré",
          "Cuisines sur mesure : façades bois, îlots, plans de travail",
          "Habillages muraux et plafonds en bois",
        ],
      },
      {
        h2: "Fabriqué à Casablanca, posé chez vous",
        paras: [
          opts.logistique,
          "Depuis 1968, toute notre production sort de notre atelier de 1 000 m² à Casablanca, équipé de machines italiennes. Cela nous permet de garder la main sur chaque étape : découpe, placage de chant, finition, contrôle, puis pose par nos propres équipes.",
        ],
      },
    ],
    faq: [opts.faqLocale, FAQ_PLANS, FAQ_DELAIS, FAQ_MATERIAUX, FAQ_DEVIS],
    galleryKeywords: [nom],
    related: ["menuiserie-bois-casablanca", "portes-invisibles", "dressings", "cuisines"],
  };
}

export const SEO_PAGES: SeoPage[] = [
  // ═══════════ PAGES PRODUITS ═══════════
  {
    slug: "portes-entree",
    kind: "theme",
    navLabel: "Portes d'entrée",
    title: "Porte d'Entrée en Bois sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Portes d'entrée pivotantes et battantes sur mesure à Casablanca. Vantaux pressés sur presse ORMA, encadrement en fer, vernis marin italien, serrure 3 points au choix.",
    eyebrow: "PORTES D'ENTRÉE · SUR MESURE",
    h1: "Porte d'entrée en bois sur mesure",
    intro: [
      "Portes pivotantes et battantes fabriquées dans notre atelier à Casablanca. Les vantaux sont pressés sur notre presse hydraulique italienne ORMA.",
      "La porte pivot peut aller du sol au plafond selon la configuration de l'entrée, avec une face intérieure en bois massif ou en placage naturel.",
    ],
    image: { src: "/uploads/pe-hero.jpg", alt: "Porte d'entrée pivot en bois sol-plafond" },
    sections: [
      {
        h2: "Trois finitions pour la face extérieure",
        paras: ["La face extérieure de la porte pivotante se décline en bois massif, en HPL compact ou en composite."],
        images: [
          { src: "/uploads/pe-fin-1.jpg", label: "Bois massif" },
          { src: "/uploads/pe-fin-2.jpg", label: "HPL compact" },
          { src: "/uploads/pe-fin-3.jpg", label: "Composite" },
        ],
      },
      {
        h2: "Vernis marin italien",
        paras: ["Les faces extérieures en bois sont finies au vernis marin italien, appliqué dans notre atelier à Casablanca."],
        images: [{ src: "/uploads/pe-traitement.jpg", label: "Finition au vernis marin" }],
      },
      {
        h2: "Structure, pivots et serrure",
        paras: ["Le vantail de la porte pivotante intègre un encadrement en fer."],
        images: [{ src: "/uploads/pe-acier.jpg", label: "Encadrement en fer dans le vantail" }],
        bullets: [
          "Pivots de 600 kg ou 1 tonne selon les dimensions et le poids du vantail",
          "Serrure de sécurité à 3 points au choix du client",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle est la différence entre une porte pivot et une porte battante ?",
        a: "La porte battante tourne sur des paumelles fixées sur le côté. La porte pivot tourne sur un axe placé en haut et en bas du vantail, ce qui permet de très grands formats, jusqu'au sol-plafond selon la configuration de l'entrée.",
      },
      {
        q: "Quelle serrure et quels pivots pour une porte d'entrée ?",
        a: "Une serrure de sécurité à 3 points, au choix du client. Les pivots sont choisis selon les dimensions et le poids du vantail : 600 kg ou 1 tonne.",
      },
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["entrée", "entree", "pivot"],
    quoteProduct: "Portes",
    remarketingId: "portes-entree",
    related: ["portes-pivot", "portes-interieures", "portes-invisibles", "menuiserie-bois-casablanca"],
  },
  {
    slug: "portes-interieures",
    kind: "theme",
    navLabel: "Portes intérieures",
    title: "Portes Intérieures en Bois sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Portes intérieures battantes et invisibles sur mesure à Casablanca. Pressage ORMA, 5 essences de placage, paumelles invisibles et option isolation.",
    eyebrow: "PORTES INTÉRIEURES · SUR MESURE",
    h1: "Portes intérieures en bois sur mesure",
    intro: [
      "Portes battantes classiques et portes invisibles fabriquées dans notre atelier à Casablanca. Sur la porte invisible, le vantail et le chambranle sont dans le même plan lorsque la porte est fermée.",
      "Les vantaux sont pressés sur notre presse hydraulique italienne ORMA. Finitions selon le modèle : bois massif, placage naturel ou laque.",
    ],
    image: { src: "/uploads/pi-hero.jpg", alt: "Porte intérieure invisible à fleur du chambranle" },
    sections: [
      {
        h2: "Cinq essences de placage",
        paras: [
          "Les feuilles de placage sont sélectionnées pour la symétrie des veines et la continuité du grain. Nos matières premières bois proviennent de forêts gérées durablement, certifiées FSC.",
        ],
        images: [
          { src: "/uploads/pi-bois-1.jpg", label: "Eucalyptus" },
          { src: "/uploads/pi-bois-2.jpg", label: "Noyer" },
          { src: "/uploads/pi-bois-3.jpg", label: "Dibetou" },
          { src: "/uploads/pi-bois-4.jpg", label: "Iroko" },
          { src: "/uploads/pi-bois-5.jpg", label: "Chêne" },
        ],
      },
      {
        h2: "La porte invisible",
        paras: ["Le vantail affleure le chambranle : porte fermée, on ne voit qu'une surface continue."],
        bullets: ["Paumelles invisibles encastrées", "Serrure magnétique au choix du client"],
      },
      {
        h2: "Option isolation",
        paras: [
          "Laine de verre à l'intérieur du vantail et calfeutrement à la mousse polyuréthane entre le cadre et le faux-cadre.",
        ],
      },
      {
        h2: "La porte battante",
        paras: [
          "Fabriquée sur mesure à Casablanca, avec pressage sur notre presse hydraulique italienne ORMA. Finition bois, placage naturel ou laque selon le modèle.",
        ],
      },
    ],
    faq: [
      {
        q: "Qu'est-ce qu'une porte invisible ?",
        a: "Une porte dont le vantail est dans le même plan que le chambranle lorsqu'elle est fermée. Les paumelles sont encastrées et la serrure magnétique est au choix du client.",
      },
      {
        q: "Peut-on isoler une porte intérieure ?",
        a: "Oui, en option : laine de verre à l'intérieur du vantail et calfeutrement à la mousse polyuréthane entre le cadre et le faux-cadre.",
      },
      FAQ_MATERIAUX,
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["invisible", "porte"],
    quoteProduct: "Portes",
    remarketingId: "portes-interieures",
    related: ["portes-invisibles", "portes-entree", "placards", "menuiserie-bois-casablanca"],
  },
  {
    slug: "placards",
    kind: "theme",
    navLabel: "Placards & dressings",
    title: "Placards et Dressings sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Placards et dressings sur mesure à Casablanca. Cinq façades au choix, MDF européen certifié E1, quincaillerie Blum garantie 20 ans, plans 2D et 3D offerts.",
    eyebrow: "PLACARDS & DRESSINGS · SUR MESURE",
    h1: "Placards et dressings sur mesure",
    intro: [
      "Placards pleine hauteur, dressings ouverts ou fermés, avec penderies, étagères et tiroirs selon vos besoins.",
      "Pour un effet habillage mural, les portes sont intégrées dans un panneau sol-plafond, sans cadre visible. Les plans 2D et 3D sont offerts pour valider chaque détail avant fabrication.",
    ],
    image: { src: "/uploads/pl-hero.jpg", alt: "Placard sol-plafond effet habillage mural" },
    sections: [
      {
        h2: "Cinq types de façades",
        paras: ["Les portes vitrées à cadre aluminium sont fabriquées sur mesure dans notre atelier."],
        images: [
          { src: "/uploads/pl-fac-1.jpg", label: "MDF mélaminé" },
          { src: "/uploads/pl-fac-2.jpg", label: "HDF laqué" },
          { src: "/uploads/pl-fac-3.jpg", label: "Verre et cadre aluminium" },
          { src: "/uploads/pl-fac-4.jpg", label: "Placage naturel" },
          { src: "/uploads/pl-fac-5.jpg", label: "Rotin" },
        ],
      },
      {
        h2: "MDF européen certifié E1",
        paras: ["Panneaux MDF importés d'Europe, certifiés aux normes européennes E1, à densité homogène. Bases disponibles :"],
        bullets: ["MDF standard", "Latte", "Isoplane", "Bois massif"],
        images: [{ src: "/uploads/pl-mdf.jpg", label: "Panneau MDF" }],
      },
      {
        h2: "Socle et chants",
        paras: [
          "Socle en bois de sapin non traité. Chants PVC plaqués sur les panneaux MDF avec notre plaqueuse automatique SCM.",
        ],
        images: [{ src: "/uploads/pl-3d.jpg", label: "Plaqueuse automatique SCM" }],
      },
      {
        h2: "Quincaillerie Blum",
        paras: [
          "Glissières, charnières et systèmes de tirage Blum, avec fermeture douce. La quincaillerie Blum est garantie 20 ans.",
        ],
        images: [{ src: "/uploads/pl-blum.jpg", label: "Quincaillerie Blum" }],
      },
      {
        h2: "Plans 2D et 3D offerts",
        paras: ["Vous validez l'aménagement et les finitions sur plan avant la fabrication."],
      },
    ],
    faq: [
      {
        q: "Quelle différence entre un placard et un dressing ?",
        a: "Un placard est fermé par des portes, souvent pleine hauteur dans une chambre ou un couloir. Un dressing peut être ouvert ou fermé, dans une pièce dédiée ou intégré à la chambre. Nous adaptons le format à la surface disponible.",
      },
      FAQ_PLANS,
      FAQ_MATERIAUX,
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["placard", "dressing"],
    quoteProduct: "Placards",
    remarketingId: "placards-dressings",
    related: ["dressings", "cuisines", "portes-interieures", "menuiserie-bois-casablanca"],
  },
  {
    slug: "cuisines",
    kind: "theme",
    navLabel: "Cuisines",
    title: "Cuisines sur mesure à Casablanca | Hismar Menuiserie",
    description:
      "Cuisines sur mesure à Casablanca. Caissons au choix, façades fabriquées en atelier, cinq matériaux de plans de travail et quincaillerie Blum garantie 20 ans.",
    eyebrow: "CUISINES · SUR MESURE",
    h1: "Cuisine sur mesure à Casablanca",
    intro: [
      "Nous concevons, fabriquons et posons votre cuisine sur mesure. Vous choisissez les caissons, les façades et le plan de travail avec notre équipe.",
      "Les plans 2D et 3D sont offerts pour vous permettre de valider l’aménagement et les finitions avant fabrication dans notre atelier de Casablanca.",
    ],
    image: { src: "/uploads/cu-hero.jpg", alt: "Cuisine contemporaine avec îlot" },
    sections: [
      {
        h2: "Caissons, socles et chants",
        paras: [
          "Le matériau des caissons est au choix du client. Le bois latté fait partie des options proposées.",
          "Nous utilisons un socle en bois de sapin non traité. Les chants PVC des panneaux MDF sont collés à 190 °C sur notre plaqueuse automatique SCM.",
        ],
        images: [{ src: "/uploads/cu-panneau.jpg", label: "Détail des panneaux" }],
      },
      {
        h2: "Cinq types de façades",
        paras: [
          "Nous fabriquons les portes vitrées à cadre aluminium dans notre atelier, notamment pour les vitrines et les meubles hauts. Les panneaux décoratifs se déclinent, selon les références, en brillant, haut brillant ou extra-mat. Les références présentées incluent Egger, Alvic et Finsa.",
        ],
        images: [
          { src: "/uploads/cu-fac-1.jpg", label: "MDF mélaminé" },
          { src: "/uploads/cu-fac-2.jpg", label: "HDF laqué" },
          { src: "/uploads/cu-fac-3.jpg", label: "Verre et cadre aluminium" },
          { src: "/uploads/cu-fac-4.jpg", label: "Placage naturel" },
          { src: "/uploads/cu-fac-5.jpg", label: "Rotin" },
        ],
      },
      {
        h2: "Cinq matériaux de plan de travail",
        images: [
          { src: "/uploads/cu-pt-1.jpg", label: "Dekton" },
          { src: "/uploads/cu-pt-2.jpg", label: "Céramique" },
          { src: "/uploads/cu-pt-3.jpg", label: "Quartz" },
          { src: "/uploads/cu-pt-4.jpg", label: "Granit" },
          { src: "/uploads/cu-pt-5.jpg", label: "Stratifié compact" },
        ],
      },
      {
        h2: "Quincaillerie Blum",
        paras: [
          "Charnières, tiroirs et coulisses selon l’aménagement choisi. La quincaillerie Blum est garantie 20 ans.",
        ],
        images: [{ src: "/uploads/cu-blum.jpg", label: "Détail de quincaillerie Blum" }],
      },
    ],
    faq: [
      {
        q: "Puis-je choisir le matériau des caissons et du plan de travail ?",
        a: "Oui. Vous choisissez le matériau des caissons et du plan de travail. Le bois latté fait partie des options pour les caissons.",
      },
      {
        q: "Les plans 2D et 3D sont-ils inclus pour la cuisine ?",
        a: "Oui. Ils sont offerts et vous permettent de valider l’aménagement de la cuisine avant fabrication.",
      },
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["cuisine", "kitchen"],
    quoteProduct: "Cuisines",
    remarketingId: "cuisines",
    related: ["placards", "dressings", "portes-interieures", "menuiserie-bois-casablanca"],
  },
  // ═══════════ PAGE PILIER ═══════════
  {
    slug: "menuiserie-bois-casablanca",
    kind: "theme",
    navLabel: "Menuiserie bois Casablanca",
    title: "Menuiserie Bois sur Mesure à Casablanca | Hismar depuis 1968",
    description:
      "Menuiserie bois sur mesure à Casablanca depuis 1968 : portes, placards, dressings, cuisines, habillages et plafonds pour villas neuves. Atelier de 1 000 m², bois E1, prise de mesures et pose.",
    eyebrow: "MENUISERIE BOIS · CASABLANCA",
    h1: "Menuiserie bois sur mesure à Casablanca",
    intro: [
      "Hismar Menuiserie conçoit, fabrique et pose la menuiserie bois des villas depuis 1968. Portes, placards, dressings, cuisines, habillages muraux et plafonds : tout est dessiné pour votre maison et produit dans notre atelier de Casablanca.",
      "Nous accompagnons surtout les propriétaires de villas nouvellement construites, avec un seul interlocuteur, des dimensions et des finitions validées avant fabrication, et une pose réalisée par nos équipes.",
    ],
    image: { src: "/uploads/cover-hero.jpg", alt: "Intérieur de villa en menuiserie bois sur mesure Hismar" },
    sections: [
      {
        h2: "Tout le bois de votre villa, d'un seul atelier",
        paras: [
          "Confier l'ensemble de la menuiserie à un seul fabricant, c'est obtenir une maison cohérente : les mêmes essences, les mêmes teintes et le même niveau de finition d'une pièce à l'autre. C'est aussi un planning plus simple, puisque nous coordonnons la fabrication et la pose de chaque ouvrage.",
        ],
        bullets: [
          "Portes d'entrée et portes pivot",
          "Portes intérieures et portes invisibles",
          "Placards et dressings sur mesure",
          "Cuisines sur mesure",
          "Habillages muraux et claustras",
          "Plafonds en bois",
        ],
      },
      {
        h2: "Un atelier de 1 000 m² à Casablanca",
        paras: [
          "Notre production est réalisée sur place, à Casablanca, avec des machines italiennes de dernière génération, notamment pour le placage de chant. Cette précision industrielle garantit des joints réguliers et des finitions nettes, difficiles à obtenir avec des méthodes uniquement manuelles.",
          "Nous utilisons des bois et panneaux européens certifiés E1, à faible émission de formaldéhyde, et des quincailleries européennes (Blum, Hettich, Häfele) pour les charnières, coulisses et systèmes d'ouverture.",
        ],
      },
      {
        h2: "Comment se déroule un projet",
        ordered: true,
        bullets: [
          "Premier contact par formulaire ou WhatsApp, réponse sous 48 h",
          "Visite et prise de mesures sur votre chantier",
          "Validation des dimensions et des finitions, puis devis détaillé",
          "Fabrication dans notre atelier de Casablanca",
          "Livraison et pose par nos équipes",
        ],
      },
      {
        h2: "Où intervenons-nous ?",
        paras: [
          "À Casablanca et dans toute sa région, notamment à Dar Bouazza, Bouskoura, Mohammedia et Bouznika, ainsi qu'à Rabat. Nous posons également partout au Maroc pour les projets de villas.",
        ],
      },
    ],
    faq: [FAQ_CLE_EN_MAIN, FAQ_PLANS, FAQ_MATERIAUX, FAQ_DELAIS, FAQ_ZONES, FAQ_DEVIS],
    galleryKeywords: [],
    related: ["portes-invisibles", "portes-pivot", "dressings", "cuisines", "plafonds-bois", ...CTA_ZONE_LINKS],
  },

  // ═══════════ THÈMES ═══════════
  {
    slug: "portes-invisibles",
    quoteProduct: "Portes",
    kind: "theme",
    navLabel: "Portes invisibles",
    title: "Portes Invisibles sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Portes invisibles en bois sur mesure à Casablanca : vantail à fleur du chambranle, paumelles invisibles et option isolation.",
    eyebrow: "PORTES INVISIBLES · SUR MESURE",
    h1: "Portes invisibles sur mesure",
    intro: [
      "Fermée, la porte invisible présente un vantail et un chambranle en bois dans le même plan. Les paumelles sont encastrées et la serrure magnétique est au choix du client.",
      "Nous fabriquons ces portes sur mesure dans notre atelier à Casablanca. Les vantaux sont pressés sur notre presse hydraulique italienne ORMA.",
    ],
    image: { src: "/uploads/pi-hero.jpg", alt: "Mur en bois avec portes invisibles affleurantes Hismar" },
    sections: [
      {
        h2: "Pourquoi choisir une porte invisible ?",
        bullets: [
          "Vantail à fleur du chambranle lorsque la porte est fermée",
          "Intégration possible dans un habillage mural en bois",
          "Idéale pour dissimuler un dressing, une buanderie, un bureau ou des toilettes",
          "Finitions selon le modèle : bois massif, placage naturel ou laque",
        ],
      },
      {
        h2: "Option isolation",
        paras: [
          "Laine de verre à l’intérieur du vantail et calfeutrement à la mousse polyuréthane entre le cadre et le faux-cadre.",
        ],
      },
    ],
    faq: [
      {
        q: "Une porte invisible peut-elle être peinte comme le mur ?",
        a: "Oui. Nous fabriquons des portes invisibles prêtes à peindre, qui prennent la même couleur que le mur, ou en finition bois pour s'intégrer dans un habillage mural.",
      },
      {
        q: "À quel moment du chantier faut-il prévoir une porte invisible ?",
        a: "Idéalement avant les finitions des murs, pour prévoir les dimensions de l’ouverture et l’alignement du chambranle.",
      },
      FAQ_MATERIAUX,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["invisible"],
    related: ["cuisines", "portes-pivot", "portes-interieures", "dressings", "menuiserie-bois-casablanca"],
  },
  {
    slug: "portes-pivot",
    quoteProduct: "Portes",
    kind: "theme",
    navLabel: "Portes pivot",
    title: "Porte Pivot en Bois sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Portes d’entrée pivotantes sur mesure à Casablanca, avec encadrement en fer intégré au vantail et finitions au choix sur les deux faces.",
    eyebrow: "PORTES PIVOT · BOIS SUR MESURE",
    h1: "Porte pivot en bois sur mesure",
    intro: [
      "La porte d’entrée pivotante tourne sur un axe décalé. Une version pleine hauteur est possible selon la configuration de l’entrée.",
      "Nous fabriquons nos portes pivotantes sur mesure à Casablanca. Le vantail intègre un encadrement en fer et passe sous notre presse hydraulique italienne ORMA.",
    ],
    image: { src: "/uploads/pe-hero.jpg", alt: "Grande porte pivot en bois ouverte sur une villa" },
    sections: [
      {
        h2: "Finitions et quincaillerie",
        bullets: [
          "Face extérieure : bois massif avec vernis marin italien, HPL compact extérieur ou composite",
          "Face intérieure : bois massif ou placage naturel",
          "Pivots d’une capacité de 600 kg ou 1 tonne, selon les dimensions et le poids du vantail",
          "Serrure de sécurité à 3 points au choix du client",
        ],
      },
      {
        h2: "Conçue pour votre ouverture",
        paras: [
          "Une porte pivot se dessine avec la maison : dimensions de la baie, position de l'axe, sens d'ouverture, seuil et finition du sol. Nous prenons les mesures sur place et validons ces détails avec vous avant la fabrication.",
          "Le mécanisme pivot et la quincaillerie sont choisis en fonction du poids et de la taille du vantail, pour une ouverture régulière dans le temps.",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle est la différence entre une porte pivot et une porte classique ?",
        a: "Une porte classique tourne sur des charnières fixées sur le côté. Une porte pivot tourne sur un axe fixé au sol et en haut, généralement décalé du bord. Cela permet des portes beaucoup plus grandes et plus lourdes, avec une ouverture fluide.",
      },
      {
        q: "Une porte pivot peut-elle servir de porte d'entrée ?",
        a: "Oui, c'est son usage le plus courant dans les villas. Nous la dimensionnons pour votre baie et choisissons un mécanisme adapté à son poids.",
      },
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["pivot", "entrée", "entree"],
    related: ["portes-entree", "portes-invisibles", "cuisines", "menuiserie-bois-casablanca"],
  },
  {
    slug: "dressings",
    quoteProduct: "Placards",
    kind: "theme",
    navLabel: "Dressings sur mesure",
    title: "Dressing sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Dressings sur mesure à Casablanca : dressings pleine hauteur, walk-in, portes vitrées, éclairage LED intégré. Conçus et fabriqués par Hismar depuis 1968.",
    eyebrow: "DRESSINGS · SUR MESURE",
    h1: "Dressing sur mesure",
    intro: [
      "Un dressing sur mesure utilise chaque centimètre disponible, du sol au plafond, et s'organise autour de vos affaires : penderies, tiroirs, étagères, rangements pour chaussures et accessoires.",
      "Hismar conçoit des dressings fermés, ouverts ou en walk-in, en noyer, en chêne ou en laque, avec portes vitrées et éclairage intégré si vous le souhaitez.",
    ],
    image: { src: "/uploads/pl-hero.jpg", alt: "Dressing walk-in sur mesure avec portes vitrées et éclairage" },
    sections: [
      {
        h2: "Les formats que nous réalisons",
        bullets: [
          "Dressing walk-in : une pièce dédiée, avec îlot central si l'espace le permet",
          "Placard dressing pleine hauteur dans une chambre",
          "Dressing ouvert, sans portes, pour une chambre parentale",
          "Portes vitrées à cadre aluminium fabriquées dans notre atelier, et éclairage LED sur demande",
        ],
      },
      {
        h2: "Un intérieur pensé pour durer",
        paras: [
          "L'aménagement intérieur est dessiné avec vous sur les plans 3D : hauteur des penderies, nombre de tiroirs, emplacement des étagères. La quincaillerie Blum est garantie 20 ans.",
        ],
      },
    ],
    faq: [
      {
        q: "Peut-on intégrer un éclairage dans le dressing ?",
        a: "Oui. Nous intégrons des éclairages LED dans les étagères, les penderies ou les montants, prévus dès les plans pour que les câbles soient invisibles.",
      },
      {
        q: "Faut-il une pièce dédiée pour un dressing ?",
        a: "Non. Un dressing peut être une pièce à part (walk-in) ou un placard pleine hauteur dans la chambre. Nous adaptons le format à la surface disponible.",
      },
      FAQ_PLANS,
      FAQ_MATERIAUX,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["dressing", "placard"],
    related: ["placards", "portes-invisibles", "cuisines", "menuiserie-bois-casablanca"],
  },
  {
    slug: "habillage-mural",
    kind: "theme",
    navLabel: "Habillage mural bois",
    title: "Habillage Mural en Bois sur Mesure à Casablanca | Hismar",
    description:
      "Habillage mural en bois à Casablanca : panneaux du sol au plafond, tasseaux, claustras, murs TV et portes invisibles intégrées. Fabrication sur mesure Hismar depuis 1968.",
    eyebrow: "HABILLAGE MURAL · BOIS",
    h1: "Habillage mural en bois sur mesure",
    intro: [
      "Un habillage mural en bois apporte chaleur et caractère à une pièce : panneaux pleins, tasseaux verticaux, claustras ajourés, du sol au plafond ou sur un pan de mur.",
      "Hismar fabrique ces habillages sur mesure et peut y intégrer des portes invisibles, des niches, un meuble TV ou un éclairage, pour un mur qui fonctionne autant qu'il décore.",
    ],
    image: { src: "/uploads/p2-photo.jpg", alt: "Séjour de villa avec habillage mural en bois et meuble intégré" },
    sections: [
      {
        h2: "Ce que nous réalisons",
        bullets: [
          "Panneaux bois pleins du sol au plafond",
          "Tasseaux et lames verticales",
          "Claustras pour séparer un espace sans le fermer",
          "Murs TV avec rangements et niches intégrés",
          "Habillages avec portes invisibles affleurantes",
        ],
      },
      {
        h2: "Un ensemble cohérent avec vos portes et placards",
        paras: [
          "Comme nous fabriquons aussi les portes et les placards, l'habillage peut reprendre exactement la même essence et la même finition. Les lignes se prolongent d'un élément à l'autre, sans rupture.",
        ],
      },
    ],
    faq: [
      {
        q: "Peut-on cacher une porte dans un habillage mural ?",
        a: "Oui. Nous intégrons des portes invisibles dans l'habillage : fermées, elles se confondent avec le mur.",
      },
      {
        q: "Quels bois proposez-vous pour un habillage mural ?",
        a: "Principalement des placages noyer et chêne sur panneaux européens certifiés E1, en finition huilée, vernie ou teintée.",
      },
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["habillage", "claustra", "bardage", "mural", "boiserie"],
    related: ["portes-invisibles", "plafonds-bois", "dressings", "menuiserie-bois-casablanca"],
  },  {
    slug: "plafonds-bois",
    kind: "theme",
    navLabel: "Plafonds en bois",
    title: "Plafond en Bois sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Plafonds en bois sur mesure à Casablanca : caissons, lambris, faux-plafonds bois avec éclairage intégré. Conçus et posés par Hismar depuis 1968.",
    eyebrow: "PLAFONDS · BOIS SUR MESURE",
    h1: "Plafond en bois sur mesure",
    intro: [
      "Un plafond en bois change la perception d'une pièce : il réchauffe les grands volumes, structure l'espace et peut accueillir un éclairage indirect.",
      "Hismar réalise des plafonds à caissons, des lambris et des faux-plafonds en bois, assortis aux portes, habillages et placards de la maison.",
    ],
    image: { src: "/uploads/cover-hero.jpg", alt: "Pièce de villa avec bois au plafond et aux murs" },
    sections: [
      {
        h2: "Les types de plafonds en bois",
        bullets: [
          "Plafonds à caissons, pour structurer un séjour ou une entrée",
          "Lambris et lames, pour un effet continu",
          "Faux-plafonds bois avec éclairage indirect intégré",
          "Continuité avec un habillage mural, du mur au plafond",
        ],
      },
      {
        h2: "Anticiper avec votre chantier",
        paras: [
          "Un plafond en bois se prévoit avec l'électricité et la climatisation : emplacement des spots, des bouches et des trappes d'accès. Nous intégrons ces contraintes dès les plans pour que le résultat reste net.",
        ],
      },
    ],
    faq: [
      {
        q: "Peut-on intégrer des spots dans un plafond en bois ?",
        a: "Oui. Les emplacements des spots et de l'éclairage indirect sont prévus sur les plans, en coordination avec votre électricien.",
      },
      FAQ_PLANS,
      FAQ_MATERIAUX,
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["plafond"],
    related: ["cuisines", "portes-invisibles", "menuiserie-bois-casablanca"],
  },

  // ═══════════ VILLES ═══════════
  ville({
    slug: "menuiserie-bois-dar-bouazza",
    nom: "Dar Bouazza",
    image: { src: "/uploads/pe-hero.jpg", alt: "Villa avec grande porte pivot en bois" },
    intro: [
      "Dar Bouazza, sur la côte au sud-ouest de Casablanca, compte de nombreuses villas récentes et en construction. Hismar y réalise la menuiserie bois sur mesure : portes, placards, dressings et cuisines.",
      "Notre atelier de Casablanca est proche : nous venons prendre les mesures sur votre chantier, puis fabriquons et posons chaque élément avec nos équipes.",
    ],
    contexte: {
      h2: "Des villas pensées pour la lumière et l'espace",
      paras: [
        "Les villas de Dar Bouazza jouent souvent sur les grands volumes et les baies ouvertes. Le bois y apporte de la chaleur : portes pivot en noyer à l'entrée, habillages muraux dans les séjours, dressings pleine hauteur dans les suites.",
      ],
    },
    logistique:
      "Nous intervenons à Dar Bouazza pour la prise de mesures, puis pour la livraison et la pose. Le suivi est assuré par la même équipe du premier rendez-vous jusqu'à la fin de la pose.",
    faqLocale: {
      q: "Intervenez-vous à Dar Bouazza ?",
      a: "Oui. Dar Bouazza fait partie de nos zones d'intervention régulières. Nous nous déplaçons pour la prise de mesures, puis pour la livraison et la pose.",
    },
  }),
  ville({
    slug: "menuiserie-bois-bouskoura",
    nom: "Bouskoura",
    image: { src: "/uploads/cu-hero.jpg", alt: "Cuisine sur mesure avec îlot dans une villa" },
    intro: [
      "Bouskoura, au sud de Casablanca, accueille de nombreux projets de villas. Hismar y réalise la menuiserie bois sur mesure : portes, placards, dressings, cuisines et habillages.",
      "Tout est fabriqué dans notre atelier de Casablanca, puis livré et posé par nos équipes sur votre chantier.",
    ],
    contexte: {
      h2: "Une menuiserie cohérente dans toute la villa",
      paras: [
        "Dans les villas de Bouskoura, souvent tournées vers la verdure et les espaces extérieurs, nous privilégions des essences naturelles comme le chêne et le noyer, déclinées des portes jusqu'à la cuisine pour une maison homogène.",
      ],
    },
    logistique:
      "Nous nous déplaçons à Bouskoura pour la prise de mesures, la livraison et la pose. Les plans 3D permettent de valider l’aménagement de vos cuisines, placards et dressings avant la fabrication.",
    faqLocale: {
      q: "Intervenez-vous à Bouskoura ?",
      a: "Oui. Bouskoura fait partie de nos zones d'intervention régulières, pour la prise de mesures comme pour la pose.",
    },
  }),
  ville({
    slug: "menuiserie-bois-mohammedia",
    nom: "Mohammedia",
    image: { src: "/uploads/pl-hero.jpg", alt: "Dressing sur mesure avec portes vitrées" },
    intro: [
      "À Mohammedia, entre Casablanca et Rabat, Hismar réalise la menuiserie bois sur mesure des villas : portes, placards, dressings et cuisines.",
      "Nous fabriquons dans notre atelier de Casablanca et assurons la livraison et la pose avec nos propres équipes.",
    ],
    contexte: {
      h2: "Du bord de mer à l'intérieur",
      paras: [
        "Pour les villas proches de la côte, le choix des matériaux et des finitions compte : nous utilisons des panneaux européens certifiés E1 et des finitions vernies ou laquées adaptées à un usage quotidien, avec une quincaillerie européenne.",
      ],
    },
    logistique:
      "Mohammedia est rapidement accessible depuis notre atelier. Nous y venons pour la prise de mesures, puis pour la livraison et la pose de vos ouvrages.",
    faqLocale: {
      q: "Intervenez-vous à Mohammedia ?",
      a: "Oui. Nous nous déplaçons à Mohammedia pour la prise de mesures, la livraison et la pose.",
    },
  }),
  ville({
    slug: "menuiserie-bois-bouznika",
    nom: "Bouznika",
    image: { src: "/uploads/pi-hero.jpg", alt: "Mur en bois avec portes invisibles dans une villa lumineuse" },
    intro: [
      "Bouznika, sur la côte entre Casablanca et Rabat, est prisée pour les villas et résidences en bord de mer. Hismar y réalise la menuiserie bois sur mesure : portes, placards, dressings, cuisines.",
      "La fabrication se fait dans notre atelier de Casablanca ; nos équipes assurent ensuite la livraison et la pose à Bouznika.",
    ],
    contexte: {
      h2: "Une maison prête à vivre",
      paras: [
        "Pour une villa en bord de mer, l'approche clé en main simplifie tout : un seul interlocuteur pour l'ensemble de la menuiserie, un planning coordonné, et des finitions identiques dans toutes les pièces.",
      ],
    },
    logistique:
      "Nous organisons la prise de mesures à Bouznika, puis la livraison et la pose en une ou plusieurs interventions selon l'avancement de votre chantier.",
    faqLocale: {
      q: "Intervenez-vous à Bouznika ?",
      a: "Oui. Nous intervenons à Bouznika pour la prise de mesures, la livraison et la pose.",
    },
  }),
  ville({
    slug: "menuiserie-bois-rabat",
    nom: "Rabat",
    image: { src: "/uploads/p2-photo.jpg", alt: "Séjour de villa avec habillage mural en bois" },
    intro: [
      "Hismar réalise aussi la menuiserie bois sur mesure de villas à Rabat : portes d'entrée et intérieures, placards, dressings, cuisines et habillages muraux.",
      "Nos ouvrages sont fabriqués dans notre atelier de Casablanca, puis livrés et posés à Rabat par nos équipes.",
    ],
    contexte: {
      h2: "Le savoir-faire d'un atelier familial depuis 1968",
      paras: [
        "Faire appel à un fabricant plutôt qu'à un revendeur, c'est avoir un interlocuteur qui maîtrise toute la chaîne : conception, fabrication, finition et pose. C'est ce que nous proposons aux propriétaires de villas à Rabat.",
      ],
    },
    logistique:
      "Pour les projets à Rabat, nous planifions la prise de mesures, puis regroupons la livraison et la pose pour limiter les allers-retours et respecter votre planning de chantier.",
    faqLocale: {
      q: "Intervenez-vous à Rabat ?",
      a: "Oui. Nous réalisons des projets de villas à Rabat : prise de mesures sur place, fabrication à Casablanca, puis livraison et pose par nos équipes.",
    },
  }),
];

export const SEO_PAGE_BY_SLUG = Object.fromEntries(SEO_PAGES.map((p) => [p.slug, p]));

// Pages produits existantes (ancien design, gardées pour le remarketing Google Ads)
export function labelFor(ref: string): string {
  return SEO_PAGE_BY_SLUG[ref]?.navLabel ?? ref;
}
export function hrefFor(ref: string): string {
  return ref.startsWith("/") ? ref : `/${ref}`;
}
