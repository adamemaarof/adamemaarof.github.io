/* =====================================================================
   DONNÉES DU PORTFOLIO — C'EST LE SEUL FICHIER À MODIFIER
   ---------------------------------------------------------------------
   • Les compétences se notent avec leur code : "B1.1", "B2.3", "B3.4"…
     Le tableau de synthèse et les statistiques se calculent tout seuls.
   • draft: true sur un élément = badge « EXEMPLE » + bandeau orange.
   ===================================================================== */

const PORTFOLIO = {

  /* ------------------------------------------------------------------ */
  profil: {
    prenom: "Adame",
    nom: "MAAROF",
    photo: "",                        // ex : "assets/img/photo.jpg" (laisser vide = initiales)
    cv: "",                           // ex : "assets/cv.pdf" (laisser vide = bouton masqué)
    statut: "Objectif 2027 — Bachelor Cybersécurité, Systèmes & Réseaux",
    contact: "Je prépare mon entrée en Bachelor Cybersécurité, Systèmes et Réseaux à la rentrée 2027. Une question sur mon parcours ou une opportunité à me proposer ? Écrivez-moi.",
    roles: [
      "Étudiant BTS SIO — option SISR",
      "Technicien systèmes & réseaux",
      "Futur spécialiste en cybersécurité",
    ],
    pitch: "Étudiant en 2e année de BTS SIO option SISR à ENSITECH (Cergy). J'administre, je sécurise et je dépanne des infrastructures — y compris en milieu hospitalier, où la disponibilité du SI n'est pas négociable.",
    apropos: [
      "Je suis en <strong>2e année de BTS Services Informatiques aux Organisations</strong>, option <strong>Solutions d'Infrastructure, Systèmes et Réseaux</strong>, à ENSITECH Cergy.",
      "Mon stage de 1re année à la <strong>DSI de l'hôpital NOVO de Pontoise</strong> m'a confronté à un SI critique : des soignants qui ont besoin d'un poste qui fonctionne <em>tout de suite</em>, des données de santé à protéger et des procédures strictes. C'est là que je me suis vraiment tourné vers la sécurité.",
      "Après le BTS, je vise un <strong>Bachelor Cybersécurité, Systèmes et Réseaux</strong> pour devenir administrateur systèmes et réseaux orienté sécurité.",
    ],
    qualites: ["Rigueur", "Autonomie", "Sens du service", "Calme sous pression", "Curiosité", "Documentation"],
    email: "maarofadame@gmail.com",
    linkedin: "https://www.linkedin.com/in/adamemaarof",
    github: "https://github.com/adamemaarof",
    ville: "Cergy",
  },

  /* ------------------------------------------------------------------ */
  parcours: [
    { date: "2027 →", titre: "Bachelor Cybersécurité, Systèmes & Réseaux", lieu: "Objectif de poursuite d'études", desc: "Spécialisation sécurité des infrastructures." },
    { date: "2025 — 2027", titre: "BTS SIO option SISR", lieu: "ENSITECH, Cergy", desc: "Administration systèmes et réseaux, cybersécurité, support utilisateurs.", current: true },
    { date: "Juin — Juil. 2026", titre: "Stage — Technicien informatique", lieu: "DSI, Hôpital NOVO, Pontoise", desc: "Support utilisateurs, gestion du parc et des comptes en environnement hospitalier." },
  ],

  /* ------------------------------------------------------------------ */
  /* Niveau de 1 à 5. */
  competencesTech: [
    { cat: "Systèmes", icon: "🖥️", items: [
      ["Active Directory (comptes, groupes, OU)", 3],
      ["Windows 10 / 11 (installation, dépannage)", 4],
      ["Windows Server", 2],
    ]},
    { cat: "Réseaux", icon: "🌐", items: [
      ["Adressage IPv4 / TCP-IP", 3],
      ["Pare-feu pfSense (règles, NAT)", 3],
      ["VPN OpenVPN", 2],
    ]},
    { cat: "Sécurité", icon: "🛡️", items: [
      ["Gestion des accès (moindre privilège)", 3],
      ["Filtrage et segmentation (DMZ)", 2],
      ["RGPD & données de santé", 2],
    ]},
    { cat: "Support & parc", icon: "🎫", items: [
      ["GLPI (tickets, inventaire)", 4],
      ["Diagnostic et résolution d'incidents", 4],
      ["Relation utilisateur", 4],
    ]},
  ],

  /* ------------------------------------------------------------------ */
  categories: ["Support", "Systèmes", "Sécurité"],

  /* ------------------------------------------------------------------ */
  realisations: [
    {
      id: "novo-glpi",
      icon: "🏥",
      titre: "Support utilisateurs et traitement des incidents via GLPI",
      contexte: "Stage 1",
      categorie: "Support",
      periode: "Juil. 2026",
      resume: "Prise en charge des demandes et incidents des services de soins et administratifs de l'hôpital, de la qualification du ticket GLPI jusqu'à sa résolution.",
      tags: ["GLPI", "Windows 10/11", "Active Directory", "Imprimantes réseau"],
      competences: ["B1.1", "B1.2", "B1.5", "B2.3", "B3.3"],
      objectifs: [
        "Rétablir rapidement le service pour des utilisateurs dont l'activité est critique (soins)",
        "Tracer chaque intervention dans GLPI",
        "Escalader vers le bon niveau quand l'incident dépasse le niveau 1",
      ],
      environnement: ["GLPI (helpdesk et inventaire)", "Domaine Active Directory", "Postes Windows et imprimantes réseau des services"],
      etapes: [
        "Réception et qualification des tickets (catégorie, urgence, impact sur les soins)",
        "Diagnostic à distance ou intervention sur site dans les services",
        "Résolution : poste, session, imprimante, périphérique, accès applicatif, connectivité réseau",
        "Documentation de la solution dans le ticket et clôture avec l'utilisateur",
      ],
      resultats: "Incidents traités dans le respect des priorités de l'hôpital : un service de soins bloqué passe avant une demande de confort. J'ai appris à qualifier un ticket, à documenter mes interventions pour l'équipe et à savoir quand escalader.",
      docs: [],
      images: [],
    },
    {
      id: "novo-ad",
      icon: "👤",
      titre: "Gestion des comptes et des accès dans Active Directory",
      contexte: "Stage 1",
      categorie: "Systèmes",
      periode: "Juil. 2026",
      resume: "Création, modification et désactivation des comptes des personnels (arrivées, départs, remplaçants) selon les procédures de la DSI, dans un contexte de données de santé sensibles.",
      tags: ["Active Directory", "Groupes de sécurité", "GLPI", "RGPD / données de santé"],
      competences: ["B1.2", "B1.5", "B3.1", "B3.3"],
      objectifs: [
        "Donner aux nouveaux arrivants les accès nécessaires dès leur prise de poste",
        "Appliquer le principe du moindre privilège via les groupes",
        "Désactiver sans délai les comptes des personnes parties",
      ],
      environnement: ["Active Directory (Windows Server)", "Unités d'organisation par service", "Demandes reçues via GLPI"],
      etapes: [
        "Vérification de la demande et de sa validation par le responsable du service",
        "Création du compte dans la bonne OU et ajout aux groupes du service",
        "Réinitialisation de mots de passe et déblocage de comptes après vérification de l'identité de l'agent",
        "Désactivation des comptes des départs et traçabilité dans le ticket",
      ],
      resultats: "Comptes livrés à temps pour les prises de poste et accès limités au strict nécessaire. J'ai compris pourquoi la gestion des identités est un enjeu majeur à l'hôpital : secret médical, RGPD et risque d'usurpation de compte.",
      docs: [],
      images: [],
    },
    {
      id: "novo-postes",
      icon: "💻",
      titre: "Préparation et déploiement de postes de travail",
      contexte: "Stage 1",
      categorie: "Systèmes",
      periode: "Juil. 2026",
      resume: "Préparation, installation et mise en service de postes informatiques dans les services de l'hôpital, avec mise à jour de l'inventaire GLPI.",
      tags: ["Windows 11", "Image standard", "Jonction au domaine", "GLPI Inventaire"],
      competences: ["B1.1", "B1.5", "B2.2"],
      objectifs: ["Remplacer des postes obsolètes ou en panne", "Livrer des postes conformes au standard de l'hôpital", "Garder un inventaire à jour"],
      environnement: ["Image système standard de l'hôpital", "Domaine Active Directory", "GLPI"],
      etapes: [
        "Installation du système à partir de l'image standard",
        "Jonction au domaine et installation des applications métiers",
        "Installation sur site, branchement des périphériques, tests avec l'utilisateur",
        "Mise à jour de la fiche matériel dans GLPI (localisation, utilisateur, statut)",
      ],
      resultats: "Postes livrés opérationnels avec une interruption minimale pour les services, et parc à jour dans GLPI.",
      docs: [],
      images: [],
    },
    {
      id: "pfsense",
      icon: "🧱",
      titre: "Pare-feu pfSense et VPN nomade",
      contexte: "Formation",
      categorie: "Sécurité",
      periode: "2025 — 2026",
      resume: "Mise en place d'un pare-feu pfSense avec DMZ, règles de filtrage et accès VPN OpenVPN pour des collaborateurs en télétravail.",
      tags: ["pfSense", "OpenVPN", "DMZ", "NAT"],
      competences: ["B1.5", "B2.1", "B2.2", "B3.4", "B3.5"],
      objectifs: ["Protéger le réseau interne", "Isoler un serveur exposé dans une DMZ", "Permettre un accès distant sécurisé"],
      environnement: ["pfSense (machine virtuelle)", "Interfaces WAN / LAN / DMZ", "Clients OpenVPN"],
      etapes: [
        "Installation de pfSense et configuration des interfaces",
        "Définition de la politique de filtrage : tout est bloqué sauf ce qui est autorisé",
        "NAT et redirection de port vers la DMZ",
        "Mise en place du serveur OpenVPN et des comptes d'accès",
        "Tests d'accès et lecture des journaux du pare-feu",
      ],
      resultats: "Réseau interne isolé de la DMZ, flux autorisés uniquement selon les règles définies, accès VPN fonctionnel depuis l'extérieur.",
      docs: [],
      images: [],
    },
    {
      id: "portfolio",
      icon: "🌍",
      titre: "Portfolio et présence en ligne",
      contexte: "Projet perso",
      categorie: "Systèmes",
      periode: "Déc. 2026",
      resume: "Conception et mise en ligne de ce portfolio : site statique versionné avec Git et hébergé gratuitement sur GitHub Pages, en HTTPS.",
      tags: ["HTML / CSS / JS", "Git", "GitHub Pages", "HTTPS"],
      competences: ["B1.3", "B1.4", "B1.6", "B3.2"],
      objectifs: ["Valoriser mon parcours et mes réalisations", "Maîtriser la publication d'un site", "Soigner mon identité numérique professionnelle"],
      environnement: ["Git", "GitHub Pages", "VS Code"],
      etapes: [
        "Recensement du contenu et organisation selon le référentiel du BTS",
        "Conception de la structure, responsive et accessible",
        "Versionnement avec Git et publication sur GitHub Pages en HTTPS",
        "Mises à jour au fil de la formation",
      ],
      resultats: "Site en ligne, consultable sur ordinateur et téléphone, avec un tableau de synthèse généré automatiquement à partir de mes réalisations.",
      docs: [],
      images: [],
    },
  ],

  /* ------------------------------------------------------------------ */
  stages: [
    {
      annee: "1re année",
      entreprise: "Hôpital NOVO — Pontoise",
      secteur: "Santé · Direction des Systèmes d'Information",
      lieu: "Pontoise (95)",
      periode: "29 juin — 24 juil. 2026",
      duree: "4 semaines",
      tuteur: "",
      poste: "Technicien informatique",
      logo: "",
      missions: [
        "Support de niveau 1 aux personnels soignants et administratifs, traitement des tickets GLPI",
        "Gestion des comptes Active Directory : arrivées, départs, réinitialisations de mots de passe",
        "Préparation et déploiement de postes de travail, mise à jour de l'inventaire",
        "Interventions sur site dans les services (postes, imprimantes, périphériques)",
        "Respect des règles de sécurité et de confidentialité des données de santé",
      ],
      environnement: ["GLPI", "Active Directory", "Windows Server", "Windows 10/11"],
    },
  ],

  /* ------------------------------------------------------------------ */
  veille: {
    sujet: "La cybersécurité des établissements de santé",
    intro: "Les hôpitaux font partie des cibles favorites des cybercriminels : un SI à l'arrêt, ce sont des soins déprogrammés, et des données de santé volées valent cher. Après mon stage à la DSI de l'hôpital NOVO, je suis l'évolution des attaques qui visent le secteur et des réponses mises en place : programme CaRE, directive NIS2, bonnes pratiques de l'ANSSI.",
    outils: ["Feedly (agrégateur RSS)", "Google Alerts « cyberattaque hôpital »", "Newsletter CERT-FR", "LinkedIn"],
    sources: ["Agence du Numérique en Santé (CERT Santé)", "CERT-FR / ANSSI", "CNIL", "LeMagIT / Le Monde Informatique", "Next.ink"],
    methode: "Lecture hebdomadaire, sélection des actualités qui concernent la santé ou les infrastructures critiques, puis synthèse de chaque article retenu avec son impact concret pour une DSI hospitalière.",
    articles: [
      {
        date: "2026-12-04",
        titre: "Cyberattaque au CHU de Bordeaux : des données de près de 4 millions de patients concernées",
        source: "Le Monde Informatique",
        url: "https://www.lemondeinformatique.fr/cybersecurite-conformite/cyberattaque-au-chu-de-bordeaux-30-go-de-donnees-voles",
        resume: "Intrusion détectée le 23 novembre : le CHU annonce d'abord environ 30 Go de données copiées, dont une partie issue du dossier patient informatisé, puis évoque près de 4 millions de personnes concernées. La CNIL et l'ANSSI ont été prévenues et une plainte a été déposée.",
        impact: "Une fuite expose les patients au hameçonnage ciblé pendant des années. Une DSI doit surveiller les accès anormaux, limiter les exports massifs et préparer à l'avance sa communication de crise.",
        tags: ["Fuite de données", "Exfiltration", "CHU"],
      },
      {
        date: "2026-11-17",
        titre: "NIS2 : l'Assemblée nationale adopte le projet de loi « Résilience »",
        source: "Forvis Mazars",
        url: "https://www.forvismazars.com/fr/fr/insights/publications-et-evenements/avis-d-experts/avis-d-expert-nis2-en-france",
        resume: "Avec deux ans de retard sur l'échéance européenne, la France avance sur la transposition de la directive NIS2, regroupée avec d'autres textes dans un projet de loi « Résilience ». Des milliers d'entités, dont des établissements de santé, vont avoir de nouvelles obligations de sécurité et de déclaration d'incidents.",
        impact: "La cybersécurité devient une obligation légale avec sanctions, pilotée par la direction. Les DSI devront prouver leurs mesures : gestion des accès, sauvegardes, plan de continuité, déclaration des incidents à l'ANSSI.",
        tags: ["NIS2", "Réglementation", "ANSSI"],
      },
      {
        date: "2026-09-24",
        titre: "AP-HP : vol des données de 1 015 patients via un logiciel de gestion des repas",
        source: "AP-HP (communiqué)",
        url: "https://www.aphp.fr/espace-medias/liste-ressources-presse/lap-hp-confirme-un-recent-vol-de-donnees-issues-dun-logiciel",
        resume: "Des données d'identité de patients issues d'un logiciel de commande de repas, utilisé dans 23 hôpitaux, ont été mises en vente sur un forum cybercriminel après une intrusion dans le service en ligne. L'AP-HP a réinitialisé les mots de passe de tous les utilisateurs et prévenu la CNIL.",
        impact: "L'attaque n'est pas passée par le dossier médical mais par un logiciel « secondaire » d'un éditeur : tous les logiciels tiers qui manipulent des données patients doivent être inventoriés, cloisonnés et surveillés.",
        tags: ["Sous-traitant", "Données personnelles", "RGPD"],
      },
      {
        date: "2025-11-12",
        titre: "Programme CaRE : 1 167 établissements candidats au deuxième appel à financement",
        source: "Agence du Numérique en Santé",
        url: "https://esante.gouv.fr/espace-presse/cybersecurite-en-sante-1-167-candidats-au-deuxieme-appel-financement-du-programme-care",
        resume: "Le programme CaRE (Cybersécurité accélération et Résilience des Établissements) finance la sécurisation des hôpitaux autour de quatre axes : gouvernance et résilience, ressources et mutualisation, sensibilisation, sécurité opérationnelle. Le succès de ce deuxième appel montre l'ampleur des besoins.",
        impact: "Les hôpitaux disposent de financements pour leurs sauvegardes, la détection et les exercices de crise cyber. Pour un technicien, cela signifie plus de projets de sécurité et de sensibilisation des agents à mener.",
        tags: ["CaRE", "Financement", "Résilience"],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* statut : "ok" (obtenue) ou "wip" (en cours). Liste vide = section masquée. */
  certifications: [],
};

/* =====================================================================
   RÉFÉRENTIEL OFFICIEL BTS SIO (ne pas modifier)
   ===================================================================== */
const REFERENTIEL = [
  {
    id: "B1", nom: "Support et mise à disposition de services informatiques", court: "Bloc 1 — Support", couleur: "var(--b1)",
    competences: [
      ["B1.1", "Gérer le patrimoine informatique"],
      ["B1.2", "Répondre aux incidents et aux demandes d'assistance et d'évolution"],
      ["B1.3", "Développer la présence en ligne de l'organisation"],
      ["B1.4", "Travailler en mode projet"],
      ["B1.5", "Mettre à disposition des utilisateurs un service informatique"],
      ["B1.6", "Organiser son développement professionnel"],
    ],
  },
  {
    id: "B2", nom: "Administration des systèmes et des réseaux (SISR)", court: "Bloc 2 — SISR", couleur: "var(--b2)",
    competences: [
      ["B2.1", "Concevoir une solution d'infrastructure réseau"],
      ["B2.2", "Installer, tester et déployer une solution d'infrastructure réseau"],
      ["B2.3", "Exploiter, dépanner et superviser une solution d'infrastructure réseau"],
    ],
  },
  {
    id: "B3", nom: "Cybersécurité des services informatiques", court: "Bloc 3 — Cybersécurité", couleur: "var(--b3)",
    competences: [
      ["B3.1", "Protéger les données à caractère personnel"],
      ["B3.2", "Préserver l'identité numérique de l'organisation"],
      ["B3.3", "Sécuriser les équipements et les usages des utilisateurs"],
      ["B3.4", "Garantir la disponibilité, l'intégrité et la confidentialité des services informatiques et des données face à des cyberattaques"],
      ["B3.5", "Assurer la cybersécurité d'une infrastructure réseau, d'un système et d'un service"],
    ],
  },
];
