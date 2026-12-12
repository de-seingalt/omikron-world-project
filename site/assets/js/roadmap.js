/* =========================================================
   Omikron-World — points clés de la feuille de route
   ---------------------------------------------------------
   Un clic sur une phase affiche ses points clés, du plus récent
   au plus ancien (tri automatique sur la date). Seuls les plus
   récents sont visibles, un bouton déplie les autres.
   À date égale, le dernier écrit passe en premier : ajoutez
   simplement les nouveaux points à la fin de la liste.

   Pour chaque point :
     date   : "AAAA-MM" (ex. "2026-12"), affichée en mois/année
     image  : capture dans assets/img/wip/, en pleine résolution :
              réduite à l'affichage, en grand au clic.
              Image absente = cadre « work in progress ».
     statut : "fait" | "en-cours" | "a-venir"
     fr / en: titre et texte dans chaque langue
   ========================================================= */

window.ROADMAP = {
  /* ---------- Phase 0 · Recherche et prototypes ---------- */
  0: [
    {
      date: "2026-10",
      image: "assets/img/wip/projet-godot.webp",
      statut: "fait",
      fr: {
        titre: "Godot + Blender + Claude Code : la stack de base",
        texte: "Mise en place des outils du projet : Godot comme moteur de jeu, Blender pour les modèles 3D et Claude Code pour le développement assisté par IA.",
      },
      en: {
        titre: "Godot + Blender + Claude Code: the core stack",
        texte: "Setting up the project's tools: Godot as the game engine, Blender for 3D models, and Claude Code for AI-assisted development.",
      },
    },
    {
      date: "2026-11",
      image: "assets/img/wip/phase0-extraction.webp",
      statut: "fait",
      fr: {
        titre: "Extraction et conversion des assets",
        texte: "Les modèles, textures et décors sont extraits de la version Steam du jeu, puis convertis dans des formats ouverts lisibles par Blender et Godot.",
      },
      en: {
        titre: "Asset extraction and conversion",
        texte: "Models, textures, and environments are extracted from the Steam version of the game, then converted to open formats that Blender and Godot can read.",
      },
    },
    {
      date: "2026-12",
      image: "assets/img/wip/phase0-correction.webp",
      statut: "en-cours",
      fr: {
        titre: "Visualisation et correction des assets",
        texte: "Chaque modèle est inspecté dans Blender et dans Godot, et les défauts de conversion sont corrigés : géométrie, textures, poses.",
      },
      en: {
        titre: "Reviewing and fixing assets",
        texte: "Each model is inspected in Blender and Godot, and conversion defects are fixed: geometry, textures, and poses.",
      },
    },
    {
      date: "2026-12",
      image: "assets/img/wip/phase0-outils.webp",
      statut: "en-cours",
      fr: {
        titre: "Des outils sur mesure pour corriger les assets à plusieurs, humains et LLM",
        texte: "Développement d'outils dédiés, comme cet éditeur de textures qui découpe chaque planche en zones et les classe par nature (lumière, écran, visage…). Chaque planche est ensuite validée et signée par un opérateur humain.",
      },
      en: {
        titre: "Custom tools to fix assets together, humans and LLMs",
        texte: "Building dedicated tools, like this texture editor that splits each sheet into regions and tags them by type (light, screen, face…). Each sheet is then reviewed and signed off by a human operator.",
      },
    },
    {
      date: "2026-12",
      image: "assets/img/wip/phase0-menu.webp",
      statut: "fait",
      fr: {
        titre: "Nouveau menu principal : un hommage à Windows 98",
        texte: "Le menu principal du jeu devient un bureau façon Windows 98, baptisé « Loosedoor 98 ». Le menu Démarrer donne accès à la langue, aux contrôles, à l'affichage, aux graphismes et à l'ouverture de session… et cache quelques surprises.",
      },
      en: {
        titre: "New main menu: a tribute to Windows 98",
        texte: "The game's main menu becomes a Windows 98-style desktop called “Loosedoor 98”. The Start menu gives access to language, controls, view, graphics, and login settings… and hides a few surprises.",
      },
    },
  ],

  /* ---------- Phase 1 · Un quartier jouable ---------- */
  1: [],

  /* ---------- Phase 2 · Première version livrable ---------- */
  2: [],

  /* ---------- Phase 3 · Omikron en ligne ---------- */
  3: [],
};
