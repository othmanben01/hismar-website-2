// Pages de référencement (thèmes + villes).
// Règles de rédaction : uniquement des faits Hismar vérifiables, pas de prix ni de promesse chiffrée inventée,
// pas le mot « rénovation » (cible : villas neuves), ton sobre de la charte.

export type Faq = { q: string; a: string };
export type Section = { h2: string; paras?: string[]; bullets?: string[]; ordered?: boolean };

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
  related: string[]; // slugs (ou chemins existants commençant par "/")
};

// ── FAQ communes (reprises et adaptées selon les pages) ──
const FAQ_PLANS: Faq = {
  q: "Proposez-vous des plans avant la fabrication ?",
  a: "Oui. Après la prise de mesures, nous préparons des plans 2D et 3D offerts. Vous validez chaque élément (dimensions, essences, finitions) avant que la fabrication ne commence dans notre atelier.",
};
const FAQ_MATERIAUX: Faq = {
  q: "Quels bois et matériaux utilisez-vous ?",
  a: "Nous travaillons des bois et panneaux européens certifiés E1, à faible émission de formaldéhyde, ainsi que des placages naturels comme le noyer et le chêne. Les finitions sont vernies, huilées ou laquées selon votre projet, et la quincaillerie provient de fabricants européens comme Blum, Hettich ou Häfele.",
};
const FAQ_DELAIS: Faq = {
  q: "Quels sont les délais de réalisation ?",
  a: "Ils dépendent de la taille du projet et du nombre d'ouvrages. Le délai de fabrication et de pose est indiqué dans votre devis, une fois les plans validés. Dans une villa en construction, le mieux est de nous contacter avant les finitions pour caler la pose sur votre planning de chantier.",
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
  a: "Un seul interlocuteur pour toute la menuiserie bois de votre villa : portes, placards, dressings, cuisine, habillages. Nous prenons les mesures, dessinons les plans, fabriquons et posons. Vous évitez de coordonner plusieurs artisans et obtenez un ensemble cohérent, mêmes essences et mêmes finitions dans toute la maison.",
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
    description: `Menuiserie bois sur mesure à ${nom} : portes, placards, dressings et cuisines pour villas neuves. Fabriqué dans notre atelier de Casablanca, posé par nos équipes. Plans 3D offerts.`,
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
          "Portes intérieures classiques ou invisibles, affleurantes au mur",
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
    related: ["menuiserie-bois-casablanca", "portes-invisibles", "dressings", "/cuisines"],
  };
}

export const SEO_PAGES: SeoPage[] = [
  // ═══════════ PAGE PILIER ═══════════
  {
    slug: "menuiserie-bois-casablanca",
    kind: "theme",
    navLabel: "Menuiserie bois Casablanca",
    title: "Menuiserie Bois sur Mesure à Casablanca | Hismar depuis 1968",
    description:
      "Menuiserie bois sur mesure à Casablanca depuis 1968 : portes, placards, dressings, cuisines, habillages et plafonds pour villas neuves. Atelier de 1 000 m², bois E1, plans 3D offerts.",
    eyebrow: "MENUISERIE BOIS · CASABLANCA",
    h1: "Menuiserie bois sur mesure à Casablanca",
    intro: [
      "Hismar Menuiserie conçoit, fabrique et pose la menuiserie bois des villas depuis 1968. Portes, placards, dressings, cuisines, habillages muraux et plafonds : tout est dessiné pour votre maison et produit dans notre atelier de Casablanca.",
      "Nous accompagnons surtout les propriétaires de villas nouvellement construites, avec une approche clé en main : un seul interlocuteur, des plans validés avant fabrication, et une pose réalisée par nos équipes.",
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
          "Plans 2D et 3D offerts, puis devis détaillé",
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
    related: ["portes-invisibles", "portes-pivot", "dressings", "habillage-mural", "plafonds-bois", "/cuisines", ...CTA_ZONE_LINKS],
  },

  // ═══════════ THÈMES ═══════════
  {
    slug: "portes-invisibles",
    kind: "theme",
    navLabel: "Portes invisibles",
    title: "Portes Invisibles sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Portes invisibles sur mesure à Casablanca : portes affleurantes intégrées au mur ou à l'habillage bois, sans chambranle ni poignée visible. Fabrication Hismar depuis 1968.",
    eyebrow: "PORTES INVISIBLES · SUR MESURE",
    h1: "Portes invisibles sur mesure",
    intro: [
      "Une porte invisible s'intègre dans le mur au point de disparaître : pas de chambranle apparent, pas de poignée visible, un joint réduit au minimum. Fermée, on ne voit qu'un mur continu ; ouverte, c'est tout un espace qui se révèle.",
      "Chez Hismar, nous fabriquons ces portes sur mesure, en finition bois ou à peindre, et nous les intégrons souvent dans un habillage mural pour un effet de « mur qui s'ouvre ».",
    ],
    image: { src: "/uploads/pi-hero.jpg", alt: "Mur en bois avec portes invisibles affleurantes Hismar" },
    sections: [
      {
        h2: "Pourquoi choisir une porte invisible ?",
        bullets: [
          "Des murs continus et épurés, sans cadre qui coupe la perspective",
          "Une intégration parfaite dans un habillage bois du sol au plafond",
          "Idéale pour dissimuler un dressing, une buanderie, un bureau ou des toilettes",
          "Finitions au choix : placage noyer ou chêne, laque, ou prête à peindre comme le mur",
        ],
      },
      {
        h2: "La précision fait toute la différence",
        paras: [
          "L'effet n'existe que si la porte est parfaitement alignée avec le mur et si les joints sont réguliers. C'est pourquoi chaque porte est fabriquée aux dimensions exactes de l'ouverture, avec des charnières invisibles et une quincaillerie européenne adaptée au poids du vantail.",
          "Dans une villa neuve, le bâti doit être prévu avant les finitions des murs. Plus nous intervenons tôt dans votre chantier, plus le résultat est net.",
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
        a: "Idéalement avant les finitions des murs (enduits et peinture), car le bâti s'intègre dans la cloison. Contactez-nous dès la phase de second œuvre pour que nous puissions l'anticiper.",
      },
      FAQ_PLANS,
      FAQ_MATERIAUX,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["invisible"],
    related: ["habillage-mural", "portes-pivot", "/portes-interieures", "dressings", "menuiserie-bois-casablanca"],
  },
  {
    slug: "portes-pivot",
    kind: "theme",
    navLabel: "Portes pivot",
    title: "Porte Pivot en Bois sur Mesure à Casablanca | Hismar Menuiserie",
    description:
      "Portes pivot en bois sur mesure à Casablanca : grandes portes d'entrée en noyer ou chêne, pivot décalé, fabrication et pose par Hismar depuis 1968.",
    eyebrow: "PORTES PIVOT · BOIS SUR MESURE",
    h1: "Porte pivot en bois sur mesure",
    intro: [
      "La porte pivot tourne sur un axe placé dans le sol et le plafond, et non sur des charnières latérales. Elle permet des dimensions monumentales et donne à l'entrée d'une villa un véritable geste architectural.",
      "Hismar fabrique des portes pivot sur mesure, souvent en noyer foncé ou en chêne, dimensionnées pour votre ouverture et posées par nos équipes.",
    ],
    image: { src: "/uploads/pe-hero.jpg", alt: "Grande porte pivot en bois ouverte sur une villa" },
    sections: [
      {
        h2: "Une entrée qui marque",
        bullets: [
          "Grandes hauteurs et grandes largeurs, impossibles avec des charnières classiques",
          "Ouverture fluide grâce au pivot décalé, même pour un vantail lourd",
          "Placages et bois naturels : noyer, chêne, finitions huilées ou vernies",
          "Utilisable en porte d'entrée comme en séparation intérieure",
        ],
      },
      {
        h2: "Conçue pour votre ouverture",
        paras: [
          "Une porte pivot se dessine avec la maison : dimensions de la baie, position de l'axe, sens d'ouverture, seuil et finition du sol. Nous prenons ces mesures sur place et vous présentons des plans avant toute fabrication.",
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
      FAQ_PLANS,
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["pivot", "entrée", "entree"],
    related: ["/portes-entree", "portes-invisibles", "habillage-mural", "menuiserie-bois-casablanca"],
  },
  {
    slug: "dressings",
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
          "Portes vitrées, battantes ou coulissantes, et éclairage LED intégré",
        ],
      },
      {
        h2: "Un intérieur pensé pour durer",
        paras: [
          "L'aménagement intérieur est dessiné avec vous sur les plans 3D : hauteur des penderies, nombre de tiroirs, emplacement des étagères. Les tiroirs et portes reçoivent une quincaillerie européenne (Blum, Hettich) pour une fermeture douce et un usage quotidien sans réglage.",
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
    related: ["/placards", "portes-invisibles", "habillage-mural", "menuiserie-bois-casablanca"],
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
      FAQ_PLANS,
      FAQ_DELAIS,
      FAQ_DEVIS,
    ],
    galleryKeywords: ["habillage", "claustra", "bardage", "mural", "boiserie"],
    related: ["portes-invisibles", "plafonds-bois", "dressings", "menuiserie-bois-casablanca"],
  },
  {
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
    related: ["habillage-mural", "portes-invisibles", "menuiserie-bois-casablanca"],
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
      "Nous nous déplaçons à Bouskoura pour la prise de mesures, la livraison et la pose. Les plans 3D vous permettent de valider chaque pièce avant la fabrication.",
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
export const EXISTING_PAGES: Record<string, string> = {
  "/portes-entree": "Portes d'entrée",
  "/portes-interieures": "Portes intérieures",
  "/placards": "Placards",
  "/cuisines": "Cuisines",
};

export function labelFor(ref: string): string {
  if (ref.startsWith("/")) return EXISTING_PAGES[ref] ?? ref;
  return SEO_PAGE_BY_SLUG[ref]?.navLabel ?? ref;
}
export function hrefFor(ref: string): string {
  return ref.startsWith("/") ? ref : `/${ref}`;
}
