/* =====================================================================
   Schémas explicatifs des réalisations (SVG dessinés à la main).
   Une réalisation y fait référence avec  schema: "vpn"  dans data.js.
   ===================================================================== */
(() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const defs = (id) => `<defs>
    <marker id="${id}-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="sch-a" d="M0 0L10 5L0 10z"/></marker>
    <marker id="${id}-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="sch-a hl" d="M0 0L10 5L0 10z"/></marker></defs>`;
  // Boîte avec un titre et des lignes de détail
  const box = (x, y, w, h, title, lines = [], hl = false) => {
    const cx = x + w / 2, top = y + h / 2 - (lines.length * 15) / 2;
    return `<rect class="sch-box${hl ? " hl" : ""}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>
      <text class="sch-t" x="${cx}" y="${top + 4}" text-anchor="middle">${esc(title)}</text>
      ${lines.map((l, i) => `<text class="sch-s" x="${cx}" y="${top + 22 + i * 15}" text-anchor="middle">${esc(l)}</text>`).join("")}`;
  };
  const svg = (id, w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${defs(id)}${body}</svg>`;

  // Flux linéaire : une boîte par étape, reliées par des flèches
  const flow = (id, steps, label) => {
    const W = 760, bw = 128, gap = (W - 20 - steps.length * bw) / (steps.length - 1), y = 30, h = 100;
    let body = "";
    steps.forEach(([t, ...lines], i) => {
      const x = 10 + i * (bw + gap);
      body += box(x, y, bw, h, t, lines, i === steps.length - 1);
      if (i < steps.length - 1) body += `<line class="sch-l" x1="${x + bw + 4}" y1="${y + h / 2}" x2="${x + bw + gap - 4}" y2="${y + h / 2}" marker-end="url(#${id}-a)"/>`;
    });
    return svg(id, W, 160, body, label);
  };

  window.SCHEMAS = {
    vpn: {
      legende: "Flux du VPN RP-06 : le poste côté WAN rejoint le LAN du groupe 4 à travers un tunnel chiffré authentifié par certificats.",
      svg: svg("vpn", 760, 300, `
        <rect class="sch-zone" x="6" y="30" width="214" height="200" rx="12"/>
        <text class="sch-s" x="16" y="22">WAN simulé — réseau de l'école</text>
        <rect class="sch-zone" x="530" y="30" width="224" height="250" rx="12"/>
        <text class="sch-s" x="540" y="22">LAN du groupe 4 — 10.4.0.0/16</text>
        ${box(26, 70, 174, 110, "Poste Windows", ["172.22.103.75", "client OpenVPN", "IP tunnel 10.4.99.2"])}
        ${box(300, 70, 160, 110, "Cluster pfSense", ["WAN 172.22.90.41", "serveur OpenVPN", "passerelle 10.4.99.1"], true)}
        <path class="sch-tun" d="M200 125 L300 125" marker-end="url(#vpn-h)"/>
        <text class="sch-k" x="250" y="112" text-anchor="middle">UDP 1194</text>
        <text class="sch-s" x="250" y="150" text-anchor="middle">tunnel</text>
        <text class="sch-s" x="250" y="164" text-anchor="middle">AES-256-GCM</text>
        <text class="sch-s" x="380" y="205" text-anchor="middle">certificats signés</text>
        <text class="sch-s" x="380" y="220" text-anchor="middle">par la CA-VPN-G4</text>
        <line class="sch-l" x1="460" y1="125" x2="546" y2="125" marker-end="url(#vpn-a)"/>
        ${box(550, 50, 184, 52, "SRV 10.4.100.0/24", ["serveur AD 10.4.100.10"])}
        ${box(550, 112, 184, 34, "USER 10.4.10.0/24")}
        ${box(550, 154, 184, 34, "ADMIN 10.4.30.0/24")}
        ${box(550, 196, 184, 34, "BACKUP 10.4.40.0/24")}
        ${box(550, 238, 184, 34, "DMZ 10.4.200.0/24")}
      `, "Schéma du VPN : poste WAN, tunnel OpenVPN UDP 1194, cluster pfSense, réseaux du LAN"),
    },
    pbs: {
      legende: "Cycle de sauvegarde RP-08 : sauvegardes planifiées vers Proxmox Backup Server, rétention, puis restauration testée.",
      svg: svg("pbs", 760, 240, `
        ${box(10, 50, 200, 130, "Proxmox VE", ["8 machines critiques", "pfSense, AD/DNS, BDD,", "web, HAProxy, LXC 104"])}
        ${box(550, 50, 200, 130, "PBS — VM 140", ["stockage pbs-g4", "rétention 7 j / 4 sem.", "/ 3 mois"], true)}
        <line class="sch-l" x1="214" y1="95" x2="546" y2="95" marker-end="url(#pbs-a)"/>
        <text class="sch-k" x="380" y="82" text-anchor="middle">chaque jour à 21:00, mode snapshot</text>
        <text class="sch-s" x="380" y="112" text-anchor="middle">incrémental et dédupliqué — RPO 24 h</text>
        <path class="sch-tun" d="M546 140 L214 140" marker-end="url(#pbs-h)"/>
        <text class="sch-k" x="380" y="160" text-anchor="middle">restauration testée : VM 920, CT 904</text>
        <text class="sch-s" x="380" y="212" text-anchor="middle">RTO mesuré : environ 3 min (24 s de restauration + démarrage)</text>
      `, "Schéma de la sauvegarde : Proxmox VE vers Proxmox Backup Server, puis restauration"),
    },
    ad: {
      legende: "Arrivée d'un agent à l'hôpital : chaque agent n'obtient que les droits de son service (moindre privilège).",
      svg: flow("ad", [
        ["Nouvel agent", "arrivée dans", "un service"],
        ["Demande", "validée par le", "responsable"],
        ["Compte AD", "créé dans l'OU", "du service"],
        ["Groupes", "du service", "uniquement"],
        ["Accès", "aux seules", "ressources", "du service"],
      ], "Flux de création d'un compte Active Directory"),
    },
    glpi: {
      legende: "Cycle de vie d'un ticket dans GLPI, de la demande à la clôture avec l'utilisateur.",
      svg: flow("glpi", [
        ["Ticket créé", "demande ou", "incident"],
        ["Qualifié", "urgence", "× impact"],
        ["Traité", "diagnostic", "et intervention"],
        ["Résolu", "solution notée", "dans le ticket"],
        ["Clos", "validé avec", "l'utilisateur"],
      ], "Cycle de vie d'un ticket GLPI"),
    },
  };
})();
