/* =====================================================================
   DONNÉES DU PORTFOLIO — C'EST LE SEUL FICHIER À MODIFIER
   ---------------------------------------------------------------------
   • Les compétences se notent avec leur code : "B1.1", "B2.3", "B3.4"…
     Le tableau de synthèse et les statistiques se calculent tout seuls.
   • Bloc 1 : doit rester identique au tableau de synthèse Excel
     (C=B1.1, D=B1.2, E=B1.3, F=B1.4, G=B1.5, H=B1.6).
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
      "Je suis en <strong>2e année de BTS Services Informatiques aux Organisations</strong>, option <strong>Solutions d'Infrastructure, Systèmes et Réseaux</strong>, à ENSITECH Cergy, après un <strong>bac général spécialités Mathématiques et NSI</strong>.",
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
    { date: "Juin — Juil. 2026", titre: "Stage — Technicien informatique", lieu: "DSI, Hôpital NOVO, Pontoise", desc: "Postes de travail, support utilisateurs, GLPI, Active Directory et réseau en environnement hospitalier." },
    { date: "2025", titre: "Baccalauréat général", lieu: "Spécialités Mathématiques et NSI", desc: "Numérique et Sciences Informatiques : algorithmique, programmation, réseaux et bases de données." },
  ],

  /* ------------------------------------------------------------------ */
  /* Niveau de 1 à 5. */
  competencesTech: [
    { cat: "Systèmes", icon: "🖥️", items: [
      ["Windows 10 / 11 (installation, dépannage)", 4],
      ["Active Directory (comptes, groupes)", 3],
      ["Proxmox VE / Proxmox Backup Server", 2],
    ]},
    { cat: "Réseaux", icon: "🌐", items: [
      ["Adressage IPv4 / TCP-IP", 3],
      ["Câblage et raccordement réseau", 3],
      ["pfSense / OpenVPN", 3],
    ]},
    { cat: "Sécurité", icon: "🛡️", items: [
      ["VPN par certificats (PKI)", 3],
      ["Sauvegarde, rétention et restauration (PRA)", 3],
      ["Gestion des accès (moindre privilège)", 3],
    ]},
    { cat: "Support & parc", icon: "🎫", items: [
      ["GLPI (tickets, inventaire)", 4],
      ["Diagnostic matériel et logiciel", 4],
      ["Relation utilisateur", 4],
    ]},
  ],

  /* ------------------------------------------------------------------ */
  categories: ["Support", "Systèmes", "Sécurité"],

  /* ------------------------------------------------------------------ */
  /* Mêmes réalisations et mêmes croix (bloc 1) que le tableau Excel. */
  realisations: [
    {
      id: "rp06-vpn",
      icon: "🔐",
      titre: "RP-06 — VPN : accès distant sécurisé au LAN (OpenVPN sur pfSense)",
      contexte: "Formation",
      categorie: "Sécurité",
      periode: "Sept. — Déc. 2026",
      resume: "Mise en place d'un accès distant sécurisé au réseau local depuis le WAN avec OpenVPN sur pfSense, authentifié par certificats, et documentation pour les utilisateurs et les administrateurs.",
      tags: ["pfSense", "OpenVPN", "Certificats / PKI", "Export client"],
      competences: ["B1.2", "B1.5", "B2.2", "B3.4", "B3.5"],
      objectifs: [
        "Permettre aux utilisateurs nomades d'accéder au LAN depuis l'extérieur",
        "Chiffrer les échanges et authentifier les clients par certificat",
        "Livrer une documentation utilisable par les utilisateurs et par l'équipe",
      ],
      environnement: ["Pare-feu pfSense", "Serveur OpenVPN", "Autorité de certification interne", "Poste client côté WAN"],
      etapes: [
        "Création de l'autorité de certification et des certificats serveur et clients",
        "Configuration du serveur OpenVPN et des règles de pare-feu associées",
        "Export de la configuration client et installation sur le poste distant",
        "Tests d'accès aux ressources du LAN avant et après connexion au VPN",
        "Rédaction de la documentation utilisateur, administrateur et de la carte de procédure",
      ],
      resultats: "VPN opérationnel par certificats : sans VPN le LAN est inaccessible depuis le WAN, avec le VPN l'accès fonctionne. Productions : export client, rapport de tests avant/après, documentation utilisateur et administrateur, carte de procédure.",
      docs: [],
      images: [],
    },
    {
      id: "rp08-pbs",
      icon: "💾",
      titre: "RP-08 — Sauvegarde avec Proxmox Backup Server et test de restauration (PRA)",
      contexte: "Formation",
      categorie: "Systèmes",
      periode: "Sept. — Déc. 2026",
      resume: "Déploiement de Proxmox Backup Server pour sauvegarder les machines virtuelles et conteneurs, avec jobs planifiés, politique de rétention et test réel de restauration.",
      tags: ["Proxmox Backup Server", "Proxmox VE", "VM / LXC", "Rétention", "PRA"],
      competences: ["B1.1", "B1.2", "B1.5", "B2.2", "B2.3", "B3.4"],
      objectifs: [
        "Protéger les données et services contre la perte, la panne ou un rançongiciel",
        "Automatiser les sauvegardes avec une rétention maîtrisée",
        "Prouver qu'une restauration fonctionne, pas seulement que la sauvegarde existe",
      ],
      environnement: ["Proxmox VE", "Proxmox Backup Server (datastore dédié)", "Machines virtuelles et conteneurs LXC"],
      etapes: [
        "Installation de PBS, création du datastore et des permissions",
        "Rattachement à Proxmox VE et création des jobs de sauvegarde planifiés",
        "Définition de la politique de rétention (nombre de sauvegardes conservées)",
        "Test de restauration d'une VM et d'un conteneur LXC, avec rapport",
        "Rédaction de la procédure PRA et de la carte de procédure",
      ],
      resultats: "Sauvegardes automatiques et restauration validée sur VM et LXC. Productions : PBS configuré, jobs planifiés, politique de rétention, rapport de restauration, procédure PRA, carte de procédure.",
      docs: [],
      images: [],
    },
    {
      id: "novo-postes",
      icon: "💻",
      titre: "Stage NOVO — Installation et configuration des postes de travail",
      contexte: "Stage 1",
      categorie: "Systèmes",
      periode: "29/06 — 24/07/2026",
      resume: "Installation, configuration et réinstallation de PC pour les services de l'hôpital : système Windows, logiciels et imprimantes.",
      tags: ["Windows", "Logiciels métiers", "Imprimantes", "Jonction au domaine"],
      competences: ["B1.1", "B1.5", "B2.2"],
      objectifs: ["Remplacer ou remettre en état des postes", "Livrer des postes prêts à l'emploi aux services", "Limiter l'interruption pour les utilisateurs"],
      environnement: ["Postes Windows", "Domaine Active Directory", "Imprimantes des services"],
      etapes: [
        "Installation ou réinstallation du système Windows",
        "Configuration du poste et installation des logiciels nécessaires au service",
        "Installation et configuration des imprimantes",
        "Mise en place sur site et vérification avec l'utilisateur",
      ],
      resultats: "Postes livrés opérationnels avec leurs logiciels et imprimantes, prêts à l'emploi pour les services.",
      docs: [],
      images: [],
    },
    {
      id: "novo-support",
      icon: "🛠️",
      titre: "Stage NOVO — Dépannage et support aux utilisateurs",
      contexte: "Stage 1",
      categorie: "Support",
      periode: "29/06 — 24/07/2026",
      resume: "Diagnostic et réparation de pannes matérielles et logicielles, et assistance aux utilisateurs des services de soins et administratifs.",
      tags: ["Diagnostic", "Matériel", "Windows", "Assistance utilisateurs"],
      competences: ["B1.2", "B1.5", "B2.3", "B3.3"],
      objectifs: ["Rétablir rapidement le service pour des utilisateurs dont l'activité est critique", "Identifier l'origine de la panne : matérielle ou logicielle", "Accompagner l'utilisateur"],
      environnement: ["Postes et périphériques des services", "Windows", "Domaine Active Directory"],
      etapes: [
        "Prise en compte de la demande et échange avec l'utilisateur",
        "Diagnostic : matériel, système, logiciel ou réseau",
        "Réparation ou remplacement, puis vérification du bon fonctionnement",
        "Explication à l'utilisateur et suivi",
      ],
      resultats: "Pannes résolues en tenant compte de la priorité des soins. J'ai appris à diagnostiquer avec méthode et à communiquer avec des utilisateurs sous pression.",
      docs: [],
      images: [],
    },
    {
      id: "novo-glpi",
      icon: "🎫",
      titre: "Stage NOVO — Inventaire du parc et traitement des tickets avec GLPI",
      contexte: "Stage 1",
      categorie: "Support",
      periode: "29/06 — 24/07/2026",
      resume: "Mise à jour de l'inventaire du parc informatique dans GLPI et traitement des demandes et incidents par tickets.",
      tags: ["GLPI", "Inventaire", "Tickets", "Gestion de parc"],
      competences: ["B1.1", "B1.2"],
      objectifs: ["Disposer d'un inventaire fiable du parc", "Tracer chaque demande et chaque intervention"],
      environnement: ["GLPI (inventaire et helpdesk)", "Parc de postes et périphériques de l'hôpital"],
      etapes: [
        "Mise à jour des fiches matériel : localisation, utilisateur, statut",
        "Prise en charge et qualification des tickets",
        "Traitement des demandes et incidents, documentation de la solution",
        "Clôture du ticket avec l'utilisateur",
      ],
      resultats: "Inventaire à jour et interventions tracées dans GLPI, utilisables par toute l'équipe de la DSI.",
      docs: [],
      images: [],
    },
    {
      id: "novo-ad",
      icon: "👤",
      titre: "Stage NOVO — Gestion des comptes Active Directory et du réseau",
      contexte: "Stage 1",
      categorie: "Systèmes",
      periode: "29/06 — 24/07/2026",
      resume: "Création de comptes utilisateurs dans Active Directory, gestion des droits par les groupes, câblage et raccordement réseau.",
      tags: ["Active Directory", "Groupes de sécurité", "Câblage", "Raccordement réseau"],
      competences: ["B1.1", "B1.2", "B1.5", "B2.2", "B3.1", "B3.3"],
      objectifs: ["Donner aux agents les accès nécessaires, et seulement ceux-là", "Protéger l'accès aux données de santé", "Raccorder les équipements au réseau"],
      environnement: ["Active Directory (Windows Server)", "Groupes de sécurité par service", "Baies et prises réseau"],
      etapes: [
        "Création des comptes utilisateurs dans la bonne unité d'organisation",
        "Attribution des droits par ajout aux groupes du service",
        "Câblage et raccordement des postes et équipements au réseau",
        "Vérification de la connexion et des accès",
      ],
      resultats: "Comptes et droits attribués selon le principe du moindre privilège, équipements raccordés et fonctionnels. J'ai compris l'enjeu des accès à l'hôpital : secret médical et RGPD.",
      docs: [],
      images: [],
    },
    {
      id: "portfolio",
      icon: "🌍",
      titre: "Portfolio professionnel et veille technologique",
      contexte: "Formation",
      categorie: "Systèmes",
      periode: "Sept. — Déc. 2026",
      resume: "Conception et publication de ce portfolio sur GitHub Pages (HTTPS) et veille technologique régulière sur la cybersécurité des établissements de santé.",
      tags: ["HTML / CSS / JS", "Git", "GitHub Pages", "Veille (Feedly)"],
      competences: ["B1.3", "B1.6", "B3.2"],
      objectifs: ["Valoriser mon parcours et mon identité numérique professionnelle", "Publier et maintenir un site", "Me tenir à jour sur les menaces de mon futur métier"],
      environnement: ["Git", "GitHub Pages", "Feedly, Google Alerts, CERT-FR"],
      etapes: [
        "Organisation du contenu selon le référentiel du BTS",
        "Versionnement avec Git et publication sur GitHub Pages en HTTPS",
        "Mise en place des outils de veille et sélection des sources",
        "Synthèse des articles retenus avec leur impact pour une organisation",
      ],
      resultats: "Portfolio en ligne sur adamemaarof.github.io, consultable sur ordinateur et téléphone, et veille documentée dans la section dédiée.",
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
        "Installation, configuration et réinstallation de PC (Windows, logiciels, imprimantes)",
        "Diagnostic et réparation de pannes matérielles et logicielles, assistance aux utilisateurs",
        "Mise à jour de l'inventaire du parc et traitement des demandes et incidents dans GLPI",
        "Création de comptes Active Directory et gestion des droits par les groupes",
        "Câblage et raccordement réseau",
      ],
      environnement: ["GLPI", "Active Directory", "Windows", "Imprimantes", "Câblage réseau"],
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
  certifications: [
    { icon: "🛡️", titre: "Introduction à la cybersécurité", org: "Cisco Networking Academy", statut: "ok", date: "", url: "" },
  ],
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
