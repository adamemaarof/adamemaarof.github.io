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
      titre: "RP-06 — VPN : accès distant sécurisé au LAN depuis le WAN (OpenVPN sur pfSense)",
      contexte: "Formation",
      categorie: "Sécurité",
      periode: "Déc. 2026",
      schema: "vpn",
      besoin: "Un utilisateur qui se trouve à l'extérieur du réseau doit pouvoir accéder aux serveurs internes, sans que ces serveurs soient exposés sur Internet.",
      resume: "Mise en place d'un accès VPN OpenVPN sur le cluster pfSense, authentifié par certificats, qui permet depuis le réseau de l'école (WAN simulé) d'accéder au LAN de l'infrastructure du groupe 4.",
      tags: ["pfSense 2.7.2", "OpenVPN", "Certificats / PKI", "AES-256-GCM", "Règles de pare-feu"],
      competences: ["B1.2", "B1.5", "B2.1", "B2.2", "B2.3", "B3.4", "B3.5"],
      objectifs: [
        "Permettre à un poste placé sur le réseau de l'école d'accéder au LAN du groupe 4",
        "Passer par un tunnel chiffré authentifié par certificats",
        "Prouver le résultat par des tests avant et après le VPN",
        "Livrer une documentation utilisateur et administrateur",
      ],
      environnement: [
        "Cluster pfSense 2.7.2 (PFSENSE-1 maître, PFSENSE-2 secours, CARP)",
        "WAN : réseau de l'école 172.22.0.0/16 (WAN simulé)",
        "LAN du groupe : 10.4.0.0/16 (USER, ADMIN, BACKUP, SRV, DMZ)",
        "Réseau du tunnel : 10.4.99.0/24",
        "Poste de test Windows avec client OpenVPN 2.7.9",
      ],
      termes: [
        ["WAN", "Le réseau extérieur à l'infrastructure. Ici, le réseau de l'école joue le rôle d'Internet."],
        ["LAN", "Le réseau interne, derrière le pare-feu, où se trouvent les serveurs et les postes."],
        ["VPN", "Un tunnel chiffré qui permet à un poste extérieur d'accéder au LAN comme s'il y était branché."],
        ["Autorité de certification (CA)", "Elle signe les certificats du serveur et des clients, qui se reconnaissent ainsi mutuellement."],
        ["Certificat", "Une carte d'identité numérique. Contrairement à un mot de passe, il ne se devine pas et se révoque individuellement."],
        ["Mode tun", "Tunnel de niveau 3 : le poste reçoit une adresse IP et une route vers le LAN."],
        ["Clé TLS", "Rejette les paquets non signés avant même la négociation : le serveur est moins exposé."],
        ["CRL", "Liste de révocation : un certificat qui y figure ne peut plus se connecter."],
      ],
      choix: [
        ["OpenVPN intégré à pfSense", "Gratuit, déjà présent, gestion des certificats et export du client intégrés", "IPsec (plus complexe côté client), WireGuard (pas de PKI intégrée)"],
        ["Remote Access (SSL/TLS)", "Authentification par certificat : pas de mot de passe à deviner", "Mot de passe seul"],
        ["CA dédiée CA-VPN-G4", "Séparer le VPN des autres certificats : révocation sans impact sur le reste", "Réutiliser la CA existante"],
        ["UDP 1194, mode tun", "Port standard, UDP plus performant, le niveau 3 suffit", "TCP 443 (plus lent), tap (inutile)"],
        ["AES-256-GCM, SHA256, DH 2048, clé TLS", "Chiffrement fort, paquets non signés rejetés", "Algorithmes faibles (SHA1, Blowfish)"],
        ["Réseau poussé 10.4.0.0/16", "Le client reçoit la route vers toutes les zones du groupe", "Tout le trafic Internet dans le tunnel (inutile ici)"],
      ],
      etapes: [
        "Certificats : création de la CA-VPN-G4, d'un certificat serveur et d'un certificat client signés par elle",
        "Serveur OpenVPN : Remote Access, UDP 1194 sur le WAN, tunnel 10.4.99.0/24, réseau local 10.4.0.0/16",
        "Pare-feu : autorisation d'UDP 1194 sur le WAN et des clients VPN vers le LAN, règles journalisées",
        "Durcissement : désactivation d'une règle WAN qui ouvrait tout le TCP à l'école, remplacée par un accès admin ciblé",
        "Export du client (.ovpn) et installation du client officiel OpenVPN sur le poste",
        "Tests avant et après connexion, puis documentation utilisateur et administrateur",
      ],
      images: [
        { src: "assets/img/rp06-statut-client.jpg", legende: "Status > OpenVPN : le client est connecté (adresse réelle 172.22.103.75, adresse virtuelle 10.4.99.2, chiffrement AES-256-GCM)." },
        { src: "assets/img/rp06-serveur.jpg", legende: "Serveur OpenVPN : interface WAN, UDP 1194, tunnel 10.4.99.0/24, mode Remote Access SSL/TLS." },
        { src: "assets/img/rp06-regles-wan.jpg", legende: "Règles WAN : la règle TCP « tout » est désactivée (grisée), les règles VPN et admin ciblées sont ajoutées." },
      ],
      tests: [
        ["Avant VPN : ping 10.4.100.10", "Échec", "100 % de perte"],
        ["Avant VPN : tracert 10.4.100.10", "Pas de chemin vers le LAN", "Le trafic part vers Internet, aucune route vers 10.4.0.0/16"],
        ["Connexion du tunnel", "IP dans 10.4.99.0/24", "IP 10.4.99.2, « Initialization Sequence Completed »"],
        ["Route reçue", "10.4.0.0/16 via le tunnel", "10.4.0.0/16 via la passerelle 10.4.99.1"],
        ["Après VPN : ping 10.4.100.1 et 10.4.100.10", "Succès", "0 % de perte (5 à 8 ms)"],
        ["Après VPN : tracert 10.4.100.10", "Passage par le tunnel", "10.4.99.1 puis 10.4.100.10"],
        ["Statut côté pfSense", "Client connecté", "client-vpn-adame, AES-256-GCM"],
      ],
      difficultes: [
        ["Page Client Export introuvable (404)", "Le paquet d'export n'était pas installé : installation de pfSense-pkg-openvpn-client-export."],
        ["Installeur Windows généré par pfSense bloqué", "Exécutable non signé : utilisation du client officiel signé avec le seul fichier .ovpn."],
        ["Test « avant VPN » faussement réussi sur le port 53", "Le réseau de l'école intercepte le DNS (réponse même sur une IP inexistante) : test écarté, tracert utilisé comme preuve."],
        ["Règle WAN trop permissive", "Désactivée après ajout d'une règle d'administration ciblée, pour ne pas perdre l'accès à l'interface web."],
      ],
      resultats: "VPN opérationnel : sans VPN, le LAN est injoignable depuis le WAN ; avec le VPN, le poste reçoit l'adresse 10.4.99.2 et joint les serveurs du groupe. Productions : configuration OpenVPN, export client, rapport de tests, documentation utilisateur et administrateur, carte de procédure.",
      limites: [
        "Le serveur écoute sur l'IP WAN de PFSENSE-1 : si ce nœud tombe, le VPN s'arrête. Amélioration : IP virtuelle CARP sur le WAN.",
        "Restreindre les réseaux accessibles (SRV et ADMIN seulement) selon le principe du moindre privilège.",
        "Ajouter une double authentification : certificat + compte Active Directory via RADIUS.",
      ],
      docs: [],
    },
    {
      id: "rp08-pbs",
      icon: "💾",
      titre: "RP-08 — Sauvegarde avec Proxmox Backup Server et test de restauration (PRA)",
      contexte: "Formation",
      categorie: "Systèmes",
      periode: "Déc. 2026",
      schema: "pbs",
      besoin: "Si un serveur tombe en panne, est supprimé par erreur ou chiffré par un rançongiciel, l'organisation doit pouvoir le remettre en service vite, avec le moins de données perdues possible.",
      resume: "Sauvegardes quotidiennes des 8 machines critiques du groupe 4 vers un Proxmox Backup Server dédié, avec une politique de rétention, puis preuve par un test de restauration réel d'une VM et d'un conteneur, documenté dans une procédure de reprise d'activité.",
      tags: ["Proxmox VE 9.2", "Proxmox Backup Server", "Snapshot", "Rétention", "RPO / RTO", "PRA"],
      competences: ["B1.1", "B1.2", "B1.5", "B2.1", "B2.2", "B2.3", "B3.4"],
      objectifs: [
        "Sortir les sauvegardes du serveur qui héberge les VM",
        "Sauvegarder chaque jour les services critiques, sans les arrêter",
        "Garder un historique de 3 mois sans saturer le stockage",
        "Prouver qu'une restauration fonctionne, et mesurer le temps de reprise",
      ],
      environnement: [
        "Proxmox VE 9.2 (nœud de la baie du groupe 4)",
        "VM 140 SRV-PBS-G4 : Proxmox Backup Server (2 vCPU, 4 Go RAM)",
        "Stockage pbs-g4 rattaché à Proxmox VE (210 Go)",
        "Machines protégées : pfSense (101, 102), AD/DNS (110), BDD (111), web et HAProxy (120, 121, 122), conteneur 104",
      ],
      termes: [
        ["Proxmox Backup Server (PBS)", "Serveur dédié aux sauvegardes des machines virtuelles et conteneurs de Proxmox VE."],
        ["Datastore", "L'espace de stockage du PBS où sont rangées les sauvegardes."],
        ["Mode snapshot", "Sauvegarde « à chaud » : la machine continue de fonctionner pendant la sauvegarde."],
        ["Incrémental et déduplication", "Seuls les blocs modifiés sont envoyés, et un bloc identique n'est stocké qu'une fois."],
        ["Rétention", "Les règles qui fixent combien de sauvegardes on garde : ici 7 quotidiennes, 4 hebdomadaires, 3 mensuelles."],
        ["VM / LXC", "Une VM a son propre système complet ; un conteneur LXC partage le noyau de l'hôte, il est plus léger."],
        ["RPO", "La perte de données maximale acceptable. Avec une sauvegarde par jour, on perd au plus 24 h."],
        ["RTO", "Le temps pour remettre le service en route. Mesuré ici : environ 3 minutes."],
        ["PRA", "Plan de reprise d'activité : la procédure pour redémarrer un service après un sinistre."],
      ],
      choix: [
        ["Sauvegarde vers le PBS dédié", "Sauvegardes hors du stockage des VM, incrémentales et dédupliquées", "Stockage « local » du nœud (perte du disque = perte des sauvegardes)"],
        ["Mode snapshot", "Aucune interruption des services pendant la sauvegarde", "Mode stop (arrêt des machines)"],
        ["Job quotidien à 21:00", "Hors des heures de cours, RPO de 24 h", "Job hebdomadaire (jusqu'à 7 jours de données perdues)"],
        ["Rétention 7 / 4 / 3", "Revenir à n'importe quel jour de la semaine et jusqu'à 3 mois, sans saturer le datastore", "Garder seulement les 2 dernières sauvegardes"],
        ["Seulement les machines critiques", "pfSense, AD/DNS, BDD, web, HAProxy : ce qui arrête le service s'il tombe", "Tout sauvegarder (place et temps perdus)"],
        ["Restauration sous un nouveau numéro, réseau coupé", "Tester sans toucher aux originaux ni créer de conflit d'adresse IP", "Écraser la machine d'origine"],
      ],
      etapes: [
        "État des lieux : le seul job existant (g4-hebdo) sauvegardait sur le disque du nœud, aucune sauvegarde planifiée vers le PBS",
        "Création du job : stockage pbs-g4, tous les jours à 21:00, mode snapshot, 8 machines critiques",
        "Rétention : keep-daily=7, keep-weekly=4, keep-monthly=3",
        "Sauvegarde immédiate de test : conteneur 104 en 15 s, VM 120 en 52 s (73 % des données réutilisées grâce à la déduplication)",
        "Restauration de la VM 120 en VM 920 et du conteneur 104 en 904 : réseau déconnecté, démarrage automatique désactivé, renommage TEST-PRA",
        "Démarrage des copies, vérification de la console, puis arrêt ; rédaction de la procédure PRA",
      ],
      images: [
        { src: "assets/img/rp08-job-sauvegarde.jpg", legende: "Centre de données > Sauvegarde : le nouveau job quotidien à 21:00 vers pbs-g4, sous l'ancien job hebdomadaire vers « local »." },
        { src: "assets/img/rp08-stockage-pbs.jpg", legende: "Centre de données > Stockage : pbs-g4, de type Proxmox Backup Server, actif." },
        { src: "assets/img/rp08-vm-restauree.jpg", legende: "Console de la VM restaurée 920 : le système démarre jusqu'à l'invite « TEST-PRA-SRV-WEB1 login »." },
      ],
      tests: [
        ["Job planifié vers pbs-g4", "Job actif avec rétention", "OK, prochain lancement le 01/12/2026 à 21:00"],
        ["Sauvegarde d'un LXC et d'une VM", "TASK OK", "CT 104 en 15 s, VM 120 en 52 s"],
        ["Contenu du PBS", "Sauvegardes présentes", "ct/104, vm/102, vm/120"],
        ["Restauration VM et LXC", "TASK OK", "VM 920 (10 Go en 24 s) et CT 904"],
        ["Démarrage de la VM restaurée", "Le système démarre", "Invite de connexion Ubuntu 24.04"],
        ["Temps de reprise (RTO)", "Quelques minutes", "Environ 3 min : 24 s de restauration et 2 min 30 de démarrage"],
      ],
      difficultes: [
        ["Le job g4-hebdo écrit sur « local », le même serveur que les VM", "Il ne protège pas contre la perte du nœud. Laissé en place car créé par le groupe ; à rediriger vers le PBS ou supprimer, à discuter."],
        ["Restaurer une copie avec le réseau actif", "Conflit d'adresse IP avec la machine d'origine : carte réseau déconnectée pendant le test."],
        ["Le PBS est une VM du même nœud", "Si le serveur physique est perdu, le PBS l'est aussi : d'où la synchronisation distante prévue."],
      ],
      resultats: "Sauvegarde quotidienne des 8 machines critiques vers le PBS avec 3 mois d'historique. Restauration prouvée sur une VM et un conteneur : RPO de 24 h, RTO mesuré d'environ 3 minutes. Productions : job et rétention, rapport de restauration, procédure PRA, carte de procédure.",
      limites: [
        "Synchroniser le PBS vers celui d'une autre baie (sync job) pour respecter la règle 3-2-1 : 3 copies, 2 supports, 1 hors site.",
        "Vérifier dans PBS les utilisateurs et permissions du datastore, et planifier les jobs de vérification et de nettoyage.",
        "Activer une notification en cas d'échec et contrôler le premier job de 21:00.",
        "Supprimer les copies de test 920 et 904 après la démonstration.",
      ],
      docs: [],
    },
    {
      id: "novo-postes",
      icon: "💻",
      besoin: "Les soignants et le personnel administratif ont besoin d'un poste prêt à l'emploi, avec leurs logiciels et leur imprimante, sans attendre.",
      termes: [
        ["Réinstallation", "Repartir d'un système propre quand un poste est trop dégradé pour être réparé."],
        ["Jonction au domaine", "Rattacher le poste à l'Active Directory pour que les agents s'y connectent avec leur compte."],
        ["Logiciel métier", "Application propre à l'activité d'un service (dossier patient, imagerie…)."],
      ],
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
      besoin: "Un agent bloqué par une panne ne peut plus travailler ; dans un service de soins, cela peut retarder la prise en charge des patients.",
      termes: [
        ["Panne matérielle", "Un composant physique défaillant : écran, clavier, disque, alimentation, câble."],
        ["Panne logicielle", "Un problème de système, de pilote, de session ou d'application."],
        ["Diagnostic", "Remonter méthodiquement à la cause avant d'agir, pour ne pas réparer au hasard."],
      ],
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
      schema: "glpi",
      besoin: "La DSI doit savoir quel matériel elle possède et où il se trouve, et suivre chaque demande pour qu'aucune ne soit oubliée.",
      termes: [
        ["GLPI", "Logiciel libre de gestion de parc (inventaire) et de helpdesk (tickets)."],
        ["Ticket", "La trace d'une demande ou d'un incident, de sa création à sa clôture."],
        ["Incident / demande", "Un incident est une panne ; une demande est un nouveau besoin (compte, logiciel, matériel)."],
        ["Priorité", "Urgence × impact : un service de soins bloqué passe avant une demande de confort."],
      ],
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
      schema: "ad",
      besoin: "Chaque nouvel agent doit pouvoir se connecter dès son arrivée, mais ne voir que les données de son service : à l'hôpital, ce sont des données de santé.",
      termes: [
        ["Active Directory", "L'annuaire qui centralise les comptes, les groupes et les ordinateurs du domaine."],
        ["Unité d'organisation (OU)", "Un dossier de l'annuaire qui range les comptes, par exemple par service."],
        ["Groupe de sécurité", "On donne les droits à un groupe, puis on y ajoute les comptes : plus simple et plus sûr."],
        ["Moindre privilège", "Chaque agent n'a que les droits nécessaires à son poste, comme un médecin qui n'accède qu'aux dossiers de ses patients."],
        ["Câblage et raccordement", "Partie distincte de la mission : relier physiquement postes et équipements au réseau, de la prise murale au switch dans la baie."],
      ],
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
        "Comptes : création du compte de l'agent dans l'unité d'organisation de son service",
        "Comptes : attribution des droits par ajout aux groupes de ce service uniquement",
        "Comptes : vérification que l'agent se connecte et n'accède qu'aux ressources prévues",
        "Réseau (volet distinct) : câblage et raccordement des postes et équipements, puis test de la connexion",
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
      logo: "assets/img/logo-novo.jpg",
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
    outils: [],                     // à remplir avec les outils que tu utilises vraiment
    sources: ["Le Monde Informatique", "Forvis Mazars", "AP-HP", "Agence du Numérique en Santé"],
    methode: "Sélection d'actualités sur la cybersécurité des établissements de santé, résumées avec leur impact concret pour une DSI hospitalière.",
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
