// ============================================================================
// 1. TRANSLATIONS (100% FR & EN parity — zero orphaned strings)
// ============================================================================
const translations = {
    fr: {
        skip_to_content: "Aller au contenu principal",
        nav_about: "À propos",
        nav_software: "Projets",
        nav_video: "Vidéos",
        nav_art: "Galerie",
        nav_contact: "Contact",
        game_mode_btn: "GAME MODE",
        game_mode_aria_on: "Activer le Game Mode",
        game_mode_aria_off: "Désactiver le Game Mode",
        sfx_toggle_on: "Activer les effets sonores",
        sfx_toggle_off: "Couper les effets sonores",
        menu_open_aria: "Ouvrir le menu",
        menu_close_aria: "Fermer le menu",

        hero_status:
            "Stage : 5 Mai – 31 Août • Gameplay Programmer / Tech Designer",
        hero_intro_start: "Salut, moi c'est ",
        hero_intro_name: "Romain",
        hero_intro_end: ".",
        hero_subtitle:
            "Gameplay Programmer & Game Designer — je conçois des systèmes de jeu réactifs et mémorables.",
        hero_desc_merged:
            "Étudiant à ISART Digital Paris, passionné par l'architecture logicielle, la physique custom, la génération procédurale et le Game Feel. Je code principalement en C# (Unity 6 / Godot) et Python.",
        btn_view_projects: "Voir mes projets",
        btn_download_cv: "Télécharger mon CV",
        btn_contact_me: "Me contacter",
        metric_projects: "Projets & outils",
        metric_engines: "Unity 6 · Godot · UE",
        metric_arch: "Archi & Game Feel",
        metric_school: "Digital Paris",
        vp_tablist_aria: "Aperçu rapide des projets",
        vp_tab_terrain: "Terrain 3D",
        vp_terrain_cap: "Perlin fBm · MeshData temps réel",
        vp_rider_cap: "Ground Stick · Bézier Splines · State Machine",
        vp_shmup_cap: "Command Pattern · Hit Stop · 0-GC Pool",
        vp_watch_devlog: "Devlog",
        vp_watch_demo: "Gameplay",
        viewport_shatter_btn: "Fragmenter",
        viewport_hint: "Cliquez sur le portrait pour le fragmenter",

        about_title: "à propos",
        fact_location: "Paris, France",
        fact_role: "Gameplay Programmer & Tech Designer",
        moti_p1:
            "Étudiant en Game Design & Programming à ISART Digital, je me forge une expertise solide en <strong>C#, Shaders et Architecture logicielle</strong> (Unity 6 / Godot). Mon objectif est de concevoir des systèmes de gameplay solides, lisibles et agréables à jouer.",
        moti_p2:
            "En parallèle de ma formation, j'explore la génération procédurale, la physique 2.5D et les outils de production afin d'allier rigueur technique et sens du Game Feel.",
        portrait_role: "ISART Digital · Gameplay & Tech Design",

        lang_fr_name: "Français",
        lang_fr_level: "Maternelle",
        lang_en_name: "Anglais",
        lang_en_level: "C1 · Courant",
        lang_jp_name: "Japonais",
        lang_jp_level: "A1 · Notions",

        edu_title: "Formation",
        edu_degree_1: "Bachelor Game Design & Programming",
        edu_desc_1:
            "Spécialisation Gameplay Programming (Unity/C# & Godot), intégration du Game Feel, architecture logicielle et optimisation.",
        edu_degree_2: "Baccalauréat Général",
        edu_honors: "Mention",
        edu_school_2: "Filière Scientifique",
        edu_desc_2:
            "Spécialités Mathématiques, NSI (Numérique & Sciences Informatiques) et Mathématiques Expertes.",

        philo_title: "Approche Ingénierie & Gameplay",
        philo_quote:
            "« Livrer des systèmes découplés, lisibles et réactifs où chaque milliseconde compte manette en main. »",
        philo_1:
            "<strong>Architecture maintenable :</strong> State Machines, Command Pattern, ScriptableObjects et zéro-GC en boucle chaude.",
        philo_2:
            "<strong>Game Feel mesurable :</strong> Hit Stop calibré, physique vectorielle custom, caméra réactive et outils éditeur.",
        philo_3:
            "<strong>Opérationnel en studio :</strong> Autonome sur Unity 6, Godot et Git — dispo du 5 Mai au 31 Août.",

        tech_intro: "Technologies & Savoir-faire clés",
        skill_cat_engines: "Moteurs & Outils",
        skill_eng_1: "Unity 6 (Expertise) & Godot",
        skill_eng_2: "Visual Studio & Git",
        skill_eng_3: "Unreal Engine (Blueprints)",
        skill_cat_lang: "Langages & Code",
        skill_lang_1: "C# (Niveau avancé)",
        skill_lang_2: "Python & Outils custom",
        skill_lang_3: "JavaScript, HTML5 / CSS3",
        skill_cat_gameplay: "Savoir-Faire Gameplay",
        skill_gp_1: "Architecture (Design Patterns)",
        skill_gp_2: "Maths (Vecteurs, Trigo, Splines)",
        skill_gp_3: "Optimisation (Mémoire, FPS)",
        skill_cat_gd: "Game Design & Prod",
        skill_gd_1: "Juiciness & Game Feel",
        skill_gd_2: "Prototypage rapide",
        skill_gd_3: "Workflow IA en production",

        software_title: "projets",
        view_all_projects: "Voir tous les projets",
        pfilter_all: "Tout",
        pfilter_unity: "Unity & C#",
        pfilter_godot: "Godot & C#",
        pfilter_python: "Python & Outils",
        pfilter_unreal: "Unreal Engine",
        featured_overline: "Projet Phare",
        open_case_study: "Voir la fiche",
        btn_project_details: "Étude de cas",
        btn_details_short: "Détails",
        other_projects_title: "Autres projets & prototypes",
        projects_empty: "Aucun projet ne correspond à ce filtre.",
        reset_filters: "Afficher tous les projets",

        role_solo_tools: "Solo · Gameplay & Tools",
        role_solo_physics: "Solo · Physics & Architecture",
        role_gamefeel: "Gameplay & Game Feel",

        p_terrain_title: "Génération Procédurale 3D",
        p_terrain_desc:
            "Générateur de terrain 3D procédural et modulaire temps réel développé sous <strong>Unity 6 (URP)</strong> en C#. Bruit de Perlin fractal multi-octaves (<strong>fBm</strong>), remapping d'élévation non-linéaire par <strong>AnimationCurve</strong>, baking de biomes et synthèse de maillage 3D temps réel (<strong>MeshData</strong>) avec <strong>Custom Editor</strong> interactif.",
        p_terrain_hl1: "Perlin fBm : octaves, persistance & lacunarité",
        p_terrain_hl2: "MeshData + MeshCollider générés à la volée",
        p_terrain_hl3: "Baking de textures biomes (eau, sable, roche, neige)",

        p_rider_title: "Rider Skate",
        p_rider_desc:
            "Runner arcade mobile 2.5D combinant physique 2D déterministe et rendu 3D dynamique (URP). Architecture en <strong>State Machine</strong> et approche <strong>Data-Driven</strong> (ScriptableObjects) avec simulation custom d'adhérence aux loopings, grinds sur splines et système de quêtes persistant.",
        p_rider_hl1: "Force vectorielle Ground Stick pour les loopings",
        p_rider_hl2: "Grinds magnétiques sur Splines Bézier + Pumping",
        p_rider_hl3: "Réceptions Perfect Stomp (±5°) & Quêtes procédurales",

        p_shmup_title: "AEGIS OVERDRIVE (SHMUP)",
        p_shmup_desc:
            "Shoot 'em up développé sur Godot en C# avec une architecture rigoureuse basée sur le <strong>Command Pattern</strong>. Focus majeur sur le <strong>Game Feel</strong> et la <strong>Juiciness</strong> : <em>Hit Stop</em> dynamique sur impact, secousses d'écran adaptatives et pooling d'entités sans GC.",
        p_shmup_hl1: "Architecture Command Pattern découplée",
        p_shmup_hl2: "Hit Stop dynamique & Screen Shake proportionnel",
        p_shmup_hl3: "Patterns de tirs rythmés & Object Pooling zéro-GC",

        p_zelda_title: "Remake Zelda",
        p_zelda_desc:
            "Refactor solo sur Unity : State Machine joueur, Behavior Tree IA et sauvegarde chiffrée (IDataPersistence).",
        p_sokoban_title: "SOKOBAN (Fake 3D in 2D)",
        p_sokoban_desc:
            "Sokoban thème casino : dé roulant en physique discrète, Undo/Redo illimité (Command Pattern) et pathfinding A*.",
        p_mobile_title: "Mobile Mini Game OFG",
        p_mobile_desc:
            "One Finger Game local 2 joueurs sur un seul écran, piloté par coordonnées polaires et trigonométrie.",
        tag_polar: "Systèmes Polaires",
        tag_trigo: "Trigonométrie",
        p_unreal_title: "Unreal Engine Project",
        p_unreal_desc_short:
            "Prototypage 3D en Blueprints : composant de santé modulaire et escalade procédurale par raycasts.",
        p_short_title: "Short Création",
        p_short_desc:
            "Outil d'export vidéo 9:16 automatisé avec accélération GPU NVIDIA CUDA, multiprocessing et GUI Tkinter.",
        p_isart_title: "ISART Summer School Project",
        p_isart_desc1:
            "Action top-down 2D sous Unity : tir à l'arc, gestion de vagues et State Machine de boss à phases.",
        p_skatformer_title: "SkatFormer (Platformer 3D)",
        p_skatformer_desc:
            "Platformer 3D skate porté sur Nintendo Switch : State Machine modulaire, grappin orbital tangentiel, Coyote Time et FX DOTween.",
        p_rush_title: "RUSH (3D Puzzle)",
        p_rush_desc:
            "Puzzle 3D sur grille piloté par un TickManager (x0.1 à x32), State Machine de cube à 11 états, téléporteurs et convoyeurs.",

        video_title: "vidéos & devlogs",
        video_desc:
            "Mes devlogs techniques, walkthroughs de gameplay et montages vidéo.",
        v_badge_devlog: "Devlog",
        v_badge_edit: "Montage",
        v_badge_walkthrough: "Walkthrough",
        v_terrain_title: "Générateur de Monde 3D (Unity)",
        v_terrain_desc:
            "Devlog sur la création d'un générateur de terrain procédural temps réel sous Unity 6.",
        v_trailer1_title: "Zelda Remake (Unity)",
        v_trailer1_desc:
            "Devlog sur la création d'un remake de Zelda Link's Awakening sur Unity.",
        v_trailer2_title: "Best Of REPO",
        v_trailer2_desc:
            "Montage dynamique d'une session hilarante entre amis sur REPO.",
        v_shmup_title: "SHMUP Walkthrough",
        v_shmup_desc: "Aperçu complet du gameplay d'Aegis Overdrive.",

        art_title: "galerie visuelle",
        art_desc:
            "Une sélection de mes illustrations et photographies — composition, lumière et atmosphères.",
        filter_all: "Tout",
        filter_art: "Dessin",
        filter_photo: "Photographie",
        art_btn_more: "Voir plus",
        art_btn_less: "Voir moins",

        contact_overline: "contact",
        contact_status:
            "Stage : 5 Mai – 31 Août • Gameplay Programmer / Tech Designer",
        contact_title: "Discutons de votre opportunité",
        contact_text:
            "Vous recherchez un Gameplay Programmer motivé, rigoureux en architecture logicielle (C#, Unity, Godot) et sensible au Game Feel ? Échangeons dès maintenant sur votre projet ou votre équipe.",
        contact_btn_email: "M'envoyer un email",
        copy_email_btn: "Copier l'email",
        copy_email_done: "Adresse copiée",
        copy_email_aria: "Copier l'adresse email",
        copy_email_status: "Adresse email copiée dans le presse-papiers.",
        phone_aria: "Appeler le 06 09 13 48 80",

        footer_tagline: "Gameplay Programmer & Game Designer",
        back_to_top: "Haut de page ↑",

        dialog_close_aria: "Fermer la fenêtre",
        lightbox_prev_aria: "Image précédente",
        lightbox_next_aria: "Image suivante",
        pm_challenge_title: "Défi technique",
        pm_pipeline_title: "Pipeline d'architecture",
        pm_architecture_title: "Points clés techniques & architecture",
        pm_code_title: "Extrait technique",
        pm_stack_title: "Technologies utilisées",
        pm_btn_github: "Voir le code sur GitHub",
        pm_btn_request_code: "Code privé · Demander l'accès",
        pm_btn_video: "Regarder le devlog",

        achievement_title: "SUCCÈS DÉVERROUILLÉ !",
        achievement_desc: "Maître Rétro : Konami Code exécuté ! (+5000 XP)"
    },
    en: {
        skip_to_content: "Skip to main content",
        nav_about: "About",
        nav_software: "Projects",
        nav_video: "Videos",
        nav_art: "Gallery",
        nav_contact: "Contact",
        game_mode_btn: "GAME MODE",
        game_mode_aria_on: "Enable Game Mode",
        game_mode_aria_off: "Disable Game Mode",
        sfx_toggle_on: "Enable sound effects",
        sfx_toggle_off: "Mute sound effects",
        menu_open_aria: "Open menu",
        menu_close_aria: "Close menu",

        hero_status:
            "Internship: May 5 – August 31 • Gameplay Programmer / Tech Designer",
        hero_intro_start: "Hi, I'm ",
        hero_intro_name: "Romain",
        hero_intro_end: ".",
        hero_subtitle:
            "Gameplay Programmer & Game Designer — building responsive, memorable game systems.",
        hero_desc_merged:
            "Student at ISART Digital Paris, passionate about software architecture, custom physics, procedural generation, and Game Feel. I primarily code in C# (Unity 6 / Godot) and Python.",
        btn_view_projects: "View projects",
        btn_download_cv: "Download CV",
        btn_contact_me: "Get in touch",
        metric_projects: "Projects & tools",
        metric_engines: "Unity 6 · Godot · UE",
        metric_arch: "Archi & Game Feel",
        metric_school: "Digital Paris",
        vp_tablist_aria: "Quick project preview",
        vp_tab_terrain: "3D Terrain",
        vp_terrain_cap: "Perlin fBm · Live MeshData synthesis",
        vp_rider_cap: "Ground Stick · Bézier Splines · State Machine",
        vp_shmup_cap: "Command Pattern · Hit Stop · 0-GC Pool",
        vp_watch_devlog: "Devlog",
        vp_watch_demo: "Gameplay",
        viewport_shatter_btn: "Shatter",
        viewport_hint: "Click the portrait to shatter it",

        about_title: "about",
        fact_location: "Paris, France",
        fact_role: "Gameplay Programmer & Tech Designer",
        moti_p1:
            "Game Design & Programming student at ISART Digital, building strong foundations in <strong>C#, Shaders, and Software Architecture</strong> (Unity 6 / Godot). My goal is to craft clean, responsive gameplay systems that feel great in the player's hands.",
        moti_p2:
            "Alongside my degree, I explore procedural generation, hybrid 2.5D physics, and custom production tooling to bridge technical rigor with strong Game Feel.",
        portrait_role: "ISART Digital · Gameplay & Tech Design",

        lang_fr_name: "French",
        lang_fr_level: "Native",
        lang_en_name: "English",
        lang_en_level: "C1 · Fluent",
        lang_jp_name: "Japanese",
        lang_jp_level: "A1 · Beginner",

        edu_title: "Education",
        edu_degree_1: "Bachelor in Game Design & Programming",
        edu_desc_1:
            "Specializing in Gameplay Programming (Unity/C# & Godot), Game Feel design, software architecture, and runtime optimization.",
        edu_degree_2: "French General Baccalaureate",
        edu_honors: "With Honors",
        edu_school_2: "Science Track",
        edu_desc_2:
            "Majors in Mathematics, Computer Science (NSI), and Advanced Mathematics.",

        philo_title: "Engineering & Gameplay Approach",
        philo_quote:
            "“Ship decoupled, readable, and responsive systems where every millisecond counts controller in hand.”",
        philo_1:
            "<strong>Maintainable architecture:</strong> State Machines, Command Pattern, ScriptableObjects, and zero-GC hot paths.",
        philo_2:
            "<strong>Measurable Game Feel:</strong> Tuned Hit Stop, custom vector physics, responsive camera, and editor tooling.",
        philo_3:
            "<strong>Studio-ready:</strong> Autonomous in Unity 6, Godot, and Git — available May 5 – August 31.",

        tech_intro: "Key Technologies & Skills",
        skill_cat_engines: "Engines & Tooling",
        skill_eng_1: "Unity 6 (Advanced) & Godot",
        skill_eng_2: "Visual Studio & Git",
        skill_eng_3: "Unreal Engine (Blueprints)",
        skill_cat_lang: "Languages & Code",
        skill_lang_1: "C# (Advanced)",
        skill_lang_2: "Python & Custom Tools",
        skill_lang_3: "JavaScript, HTML5 / CSS3",
        skill_cat_gameplay: "Gameplay Engineering",
        skill_gp_1: "Architecture (Design Patterns)",
        skill_gp_2: "Math (Vectors, Trig, Splines)",
        skill_gp_3: "Optimization (Memory, FPS)",
        skill_cat_gd: "Game Design & Prod",
        skill_gd_1: "Juiciness & Game Feel",
        skill_gd_2: "Rapid Prototyping",
        skill_gd_3: "AI-Assisted Production",

        software_title: "projects",
        view_all_projects: "View all projects",
        pfilter_all: "All",
        pfilter_unity: "Unity & C#",
        pfilter_godot: "Godot & C#",
        pfilter_python: "Python & Tools",
        pfilter_unreal: "Unreal Engine",
        featured_overline: "Featured Project",
        open_case_study: "Open case study",
        btn_project_details: "Case study",
        btn_details_short: "Details",
        other_projects_title: "Other projects & prototypes",
        projects_empty: "No projects match this filter.",
        reset_filters: "Show all projects",

        role_solo_tools: "Solo · Gameplay & Tools",
        role_solo_physics: "Solo · Physics & Architecture",
        role_gamefeel: "Gameplay & Game Feel",

        p_terrain_title: "3D Procedural Terrain",
        p_terrain_desc:
            "Modular real-time procedural 3D terrain generator built in <strong>Unity 6 (URP)</strong> with C#. Multi-octave fractal Perlin noise (<strong>fBm</strong>), non-linear height curves via <strong>AnimationCurve</strong>, dynamic biome texture baking, and live 3D mesh synthesis (<strong>MeshData</strong>) with an interactive <strong>Custom Editor</strong>.",
        p_terrain_hl1: "Perlin fBm: octaves, persistence & lacunarity",
        p_terrain_hl2: "On-the-fly MeshData & dynamic MeshCollider",
        p_terrain_hl3: "Dynamic biome texture baking (water, sand, rock, snow)",

        p_rider_title: "Rider Skate",
        p_rider_desc:
            "Hybrid 2.5D mobile arcade runner combining deterministic 2D physics with dynamic 3D rendering (URP). Built with a modular <strong>State Machine</strong> and <strong>Data-Driven</strong> architecture (ScriptableObjects), featuring custom loop adherence, Bézier spline grinds, and persistent procedural quests.",
        p_rider_hl1: "Custom vector Ground Stick force for loops",
        p_rider_hl2: "Magnetic Bézier Spline grinds with Pumping",
        p_rider_hl3: "Perfect Stomp (±5°) landings & Procedural Quests",

        p_shmup_title: "AEGIS OVERDRIVE (SHMUP)",
        p_shmup_desc:
            "Shoot 'em up built in Godot with C# on a clean <strong>Command Pattern</strong> architecture. Heavy focus on <strong>Game Feel</strong> and <strong>Juiciness</strong>: dynamic <em>Hit Stop</em> on impact, adaptive screen shake, and zero-GC entity pooling.",
        p_shmup_hl1: "Decoupled Command Pattern architecture",
        p_shmup_hl2: "Dynamic Hit Stop & proportional Screen Shake",
        p_shmup_hl3: "Rhythm-synced bullet patterns & zero-GC pooling",

        p_zelda_title: "Zelda Remake",
        p_zelda_desc:
            "Solo refactor in Unity: player/combat State Machine, Stateless Behavior Tree for enemy AI, and encrypted disk persistence via IDataPersistence.",
        p_sokoban_title: "SOKOBAN (Fake 3D in 2D)",
        p_sokoban_desc:
            "Casino-themed reimagining of Sokoban: discrete rolling-dice physics, Command Pattern (infinite Undo/Redo), and A* pathfinding.",
        p_mobile_title: "Mobile Mini Game OFG",
        p_mobile_desc:
            "Local 2-player One Finger Game on a single touchscreen, driven by polar coordinate math and applied trigonometry for fluid touch feel.",
        tag_polar: "Polar Coordinates",
        tag_trigo: "Trigonometry",
        p_unreal_title: "Unreal Engine Project",
        p_unreal_desc_short:
            "3D gameplay mechanics prototyping: modular health system and procedural climbing built with Unreal Engine Blueprints.",
        p_short_title: "Short Creation Engine",
        p_short_desc:
            "Automated video pipeline converting long-form footage into 9:16 vertical shorts, accelerated with NVIDIA CUDA, multiprocessing, and a Tkinter GUI.",
        p_isart_title: "ISART Summer School Project",
        p_isart_desc1:
            "Top-down 2D action game in Unity featuring bow/projectile combat, wave management, and a State Machine boss pattern.",
        p_skatformer_title: "SkatFormer (3D Platformer)",
        p_skatformer_desc:
            "3D skate platformer ported to Nintendo Switch: modular State Machine, tangential orbital grapple, Coyote Time, and DOTween FX.",
        p_rush_title: "RUSH (3D Puzzle)",
        p_rush_desc:
            "Grid-based 3D puzzle driven by a variable TickManager (x0.1 to x32), 11-state cube FSM, portals, and conveyors.",

        video_title: "videos & devlogs",
        video_desc:
            "My technical devlogs, gameplay walkthroughs, and video edits.",
        v_badge_devlog: "Devlog",
        v_badge_edit: "Edit",
        v_badge_walkthrough: "Walkthrough",
        v_terrain_title: "3D World Generator (Unity)",
        v_terrain_desc:
            "Full devlog covering the creation of a real-time procedural terrain generator in Unity 6.",
        v_trailer1_title: "Zelda Remake (Unity)",
        v_trailer1_desc:
            "Devlog on building a Zelda: Link's Awakening remake in Unity.",
        v_trailer2_title: "Best Of REPO",
        v_trailer2_desc:
            "Fast-paced gaming montage of a REPO session with friends.",
        v_shmup_title: "SHMUP Walkthrough",
        v_shmup_desc: "Complete gameplay overview of Aegis Overdrive.",

        art_title: "visual gallery",
        art_desc:
            "A curated selection of my illustrations and photography — composition, light, and mood.",
        filter_all: "All",
        filter_art: "Drawing",
        filter_photo: "Photography",
        art_btn_more: "Show more",
        art_btn_less: "Show less",

        contact_overline: "contact",
        contact_status:
            "Internship: May 5 – August 31 • Gameplay Programmer / Tech Designer",
        contact_title: "Let's Discuss Opportunities",
        contact_text:
            "Looking for a driven Gameplay Programmer with strong software architecture foundations (C#, Unity, Godot) and keen attention to Game Feel? Let's connect about your project or team.",
        contact_btn_email: "Send an email",
        copy_email_btn: "Copy email",
        copy_email_done: "Email copied",
        copy_email_aria: "Copy email address",
        copy_email_status: "Email address copied to clipboard.",
        phone_aria: "Call +33 6 09 13 48 80",

        footer_tagline: "Gameplay Programmer & Game Designer",
        back_to_top: "Back to top ↑",

        dialog_close_aria: "Close dialog",
        lightbox_prev_aria: "Previous image",
        lightbox_next_aria: "Next image",
        pm_challenge_title: "Technical challenge",
        pm_pipeline_title: "Architecture pipeline",
        pm_architecture_title: "Technical highlights & architecture",
        pm_code_title: "Code excerpt",
        pm_stack_title: "Tech stack",
        pm_btn_github: "View code on GitHub",
        pm_btn_request_code: "Private repo · Request access",
        pm_btn_video: "Watch devlog",

        achievement_title: "ACHIEVEMENT UNLOCKED!",
        achievement_desc: "Retro Master: Konami Code Executed! (+5000 XP)"
    }
};

// ============================================================================
// 2. PROJECT CASE STUDIES DATA (for <dialog id="project-modal">)
// ============================================================================
const projectCaseStudies = {
    terrain: {
        engine: "Unity 6 · URP",
        image: "assets/Projects/Terrain_Procedural/Gameplay_clean.webp",
        gallery: [
            {
                src: "assets/Projects/Terrain_Procedural/Gameplay_clean.webp",
                captionFr: "Maillage 3D généré en temps réel et biomes par altitude",
                captionEn: "Real-time generated 3D mesh and elevation biomes"
            },
            {
                src: "assets/Projects/Terrain_Procedural/youtube_thumb.webp",
                captionFr: "Du bruit fractal fBm (heightmap) au rendu 3D texturé",
                captionEn: "From fBm noise heightmap to textured 3D mesh"
            }
        ],
        github: "https://github.com/crocs-rouges/Terrain-Procedural-Generation",
        youtubeEmbed: "https://www.youtube.com/embed/VFNAJGFIzn0?autoplay=1",
        pipeline: ["Perlin fBm", "AnimationCurve", "MeshData", "Biome Map", "MeshCollider"],
        code: {
            filename: "NoiseMapGenerator.cs",
            snippet: `float amplitude = 1f, frequency = 1f, noiseHeight = 0f;
for (int o = 0; o < octaves; o++) {
    float sampleX = (x - halfW) / scale * frequency + octaveOffsets[o].x;
    float sampleY = (y - halfH) / scale * frequency + octaveOffsets[o].y;
    noiseHeight += (Mathf.PerlinNoise(sampleX, sampleY) * 2f - 1f) * amplitude;
    amplitude *= persistance;
    frequency *= lacunarity;
}`
        },
        tech: [
            "Unity 6",
            "C#",
            "Fractal Perlin Noise (fBm)",
            "Procedural 3D Mesh",
            "AnimationCurve",
            "Biome Texture Baking",
            "Custom Editor Tooling",
            "URP"
        ],
        fr: {
            title: "Génération Procédurale 3D",
            role: "Solo · Gameplay & Tools",
            imageAlt: "Générateur de terrain 3D procédural sous Unity 6",
            challenge: "Générer des îles cohérentes avec côtes plates, vallées et sommets escarpés en gardant un Custom Editor réactif à la frame.",
            desc: "Générateur de terrain 3D procédural et modulaire temps réel développé sous Unity 6 (URP) en C#. Conçu comme un pipeline éditeur et runtime réutilisable permettant de sculpter des îles et continents cohérents en ajustant chaque paramètre mathématique en direct.",
            highlights: [
                "Implémentation d'un bruit de Perlin fractal multi-octaves (fBm) paramétrable : octaves, persistance, lacunarité, seed et offset.",
                "Remapping non-linéaire de l'élévation via AnimationCurve pour préserver des océans plats et accentuer les pics montagneux.",
                "Synthèse de maillage 3D optimisée (MeshData : sommets, triangles, UVs) couplée à un MeshCollider reconstruit dynamiquement.",
                "Baking de textures par seuils de biomes (eau profonde, sable, plaine, roche, neige) et Custom Editor Unity interactif."
            ]
        },
        en: {
            title: "3D Procedural Terrain",
            role: "Solo · Gameplay & Tools",
            imageAlt: "Real-time procedural 3D terrain generator in Unity 6",
            challenge: "Generate coherent islands with flat coastlines and sharp alpine peaks while keeping a responsive live Custom Editor.",
            desc: "Modular real-time procedural 3D terrain generator built in Unity 6 (URP) with C#. Architected as a reusable editor and runtime pipeline for sculpting coherent islands and biomes with instant live parameter feedback.",
            highlights: [
                "Multi-octave fractal Brownian motion (fBm) Perlin noise with tunable octaves, persistence, lacunarity, seed, and scroll offset.",
                "Non-linear elevation shaping through Unity AnimationCurve to flatten sea levels while sharpening alpine ridges.",
                "Real-time 3D mesh synthesis (MeshData: vertices, triangles, UVs) paired with dynamic MeshCollider generation.",
                "Dynamic biome texture baking (deep water, sand, grass, rock, snow) driven from an interactive Custom Editor."
            ]
        }
    },
    rider: {
        engine: "Unity 6 · 2.5D URP",
        image: "assets/Projects/Rider_Skate/Gameplay.webp",
        gallery: [
            {
                src: "assets/Projects/Rider_Skate/Gameplay.webp",
                captionFr: "Direction artistique 2.5D URP et grind électrique sur câble",
                captionEn: "2.5D URP art direction and electric cable grind"
            },
            {
                src: "assets/Projects/Rider_Skate/Gameplay_proto.webp",
                captionFr: "Prototype physique pur : validation du KickFlip et des rampes avant habillage",
                captionEn: "Pure physics prototype: validating KickFlip and ramps pre-art"
            },
            {
                src: "assets/Projects/Rider_Skate/Ground.webp",
                captionFr: "Calibration de la réception au sol et du système de tricks",
                captionEn: "Ground landing calibration and trick feedback"
            }
        ],
        github: "https://github.com/crocs-rouges/Rider-Skate",
        pipeline: ["Input Buffer", "State Machine", "Ground Stick", "Bézier Spline", "Quest SO"],
        code: {
            filename: "SkatePhysicsController.cs",
            snippet: `Vector2 surfaceNormal = groundHit.normal;
Vector2 tangent = new Vector2(surfaceNormal.y, -surfaceNormal.x);
rb.AddForce(-surfaceNormal * groundStickForce, ForceMode2D.Force);
if (isAccelerating)
    rb.AddForce(tangent * tangentialAccel, ForceMode2D.Force);`
        },
        tech: [
            "Unity 6 & C#",
            "Hybrid 2.5D Physics",
            "State Machine",
            "Bézier Splines",
            "Ground Stick Vector",
            "ScriptableObjects",
            "Quest & Save System"
        ],
        fr: {
            title: "Rider Skate",
            role: "Solo · Physics & Architecture",
            imageAlt: "Capture de gameplay Rider Skate sur rails électriques",
            challenge: "Garantir une adhérence déterministe dans des loopings 360° et des transitions fluides vers les grinds sur splines Bézier.",
            desc: "Runner arcade mobile 2.5D combinant une physique 2D déterministe ultra-réactive et un rendu 3D stylisé (URP). Pensé autour d'un feeling arcade exigeant récompensant le timing de réception et le rythme de glisse.",
            highlights: [
                "Physique custom hybride : accélération tangentielle locale et force vectorielle Ground Stick garantissant une adhérence fiable dans les loopings.",
                "Système de grinds magnétiques sur Splines Bézier avec mécanique de Pumping pour convertir le relief en vitesse.",
                "Réceptions skill-based Perfect Stomp (tolérance angulaire ±5°) déclenchant boost de vitesse et feedback visuel/sonore.",
                "Architecture modulaire en State Machine + données ScriptableObjects alimentant un système de quêtes procédurales persistant."
            ]
        },
        en: {
            title: "Rider Skate",
            role: "Solo · Physics & Architecture",
            imageAlt: "Rider Skate gameplay showing electric rail grind",
            challenge: "Deliver deterministic 360° loop adherence and seamless transitions onto Bézier spline grinds on mobile.",
            desc: "Hybrid 2.5D mobile arcade runner pairing deterministic 2D physics with stylized 3D URP visuals. Tuned around tight arcade feel that rewards clean landings, rail momentum, and flow.",
            highlights: [
                "Custom hybrid physics: local tangential acceleration and a vector Ground Stick force for reliable adherence through extreme loops.",
                "Magnetic grinds along Bézier Splines with Pumping mechanics to convert slopes into forward momentum.",
                "Skill-based Perfect Stomp landings (±5° surface alignment tolerance) awarding speed boosts and punchy visual feedback.",
                "Modular State Machine and ScriptableObject Data-Driven design powering a persistent procedural quest system."
            ]
        }
    },
    shmup: {
        engine: "Godot · C#",
        image: "assets/Projects/SHMUP/special feature.webp",
        github: "https://github.com/crocs-rouges/SHMUP",
        youtubeEmbed: "https://www.youtube.com/embed/PX2R_gI4D14?autoplay=1",
        pipeline: ["Input", "ICommand", "Zero-GC Pool", "HitStop", "Trauma Shake"],
        code: {
            filename: "HitStopService.cs",
            snippet: `public async void TriggerHitStop(float duration, float timeScale = 0.05f) {
    Engine.TimeScale = timeScale;
    await ToSignal(GetTree().CreateTimer(duration, true, false, true), "timeout");
    Engine.TimeScale = 1.0f;
}`
        },
        tech: [
            "Godot & C#",
            "Command Pattern",
            "Game Feel & Juiciness",
            "Hit Stop",
            "Adaptive Screen Shake",
            "Zero-GC Object Pooling"
        ],
        fr: {
            title: "AEGIS OVERDRIVE (SHMUP)",
            role: "Gameplay & Game Feel",
            imageAlt: "Capture de gameplay AEGIS OVERDRIVE avec laser",
            challenge: "Soutenir des vagues denses de projectiles et des effets de Hit Stop / Screen Shake en C# sans déclencher le Garbage Collector.",
            desc: "Shoot 'em up arcade développé sous Godot en C# avec un objectif clair : prouver qu'une architecture propre (Command Pattern, Object Pooling) permet de pousser très loin la sensation d'impact sans jamais sacrifier le framerate.",
            highlights: [
                "Architecture découplée par Command Pattern séparant les entrées joueur, les capacités spéciales (bombe intelligente, laser) et leur exécution.",
                "Travail poussé sur la Juiciness : Hit Stop calibré sur les gros impacts, trauma-based Screen Shake et flashs de lisibilité.",
                "Patterns de projectiles rythmés et Object Pooling complet des tirs/ennemis évitant les pics de Garbage Collector en C#."
            ]
        },
        en: {
            title: "AEGIS OVERDRIVE (SHMUP)",
            role: "Gameplay & Game Feel",
            imageAlt: "AEGIS OVERDRIVE laser beam gameplay screenshot",
            challenge: "Sustain dense bullet patterns with punchy Hit Stop and Screen Shake in C# without Garbage Collector frame spikes.",
            desc: "Arcade shoot 'em up built in Godot with C#, designed around pairing clean software architecture (Command Pattern, Object Pooling) with punchy, readable Game Feel at locked frame times.",
            highlights: [
                "Decoupled Command Pattern architecture separating player inputs, special abilities (smart bomb, laser), and execution.",
                "High-impact Juiciness: tuned Hit Stop on heavy hits, trauma-based adaptive Screen Shake, and crisp readability flashes.",
                "Rhythm-synced enemy bullet patterns backed by zero-GC Object Pooling for projectiles and entities."
            ]
        }
    },
    zelda: {
        engine: "Unity · C#",
        image: "assets/Projects/Zelda_LA_Unity/Gameplay.webp",
        github: null,
        youtubeEmbed: "https://www.youtube.com/embed/oznwVu8Eul4?autoplay=1",
        pipeline: ["Player FSM", "Behavior Tree", "Weapon Swap", "IDataPersistence", "Room Cam"],
        tech: [
            "Unity & C#",
            "State Machine",
            "Stateless Behavior Tree",
            "IDataPersistence",
            "Scriptable Inventory"
        ],
        fr: {
            title: "Remake Zelda (Link's Awakening)",
            role: "Solo · Architecture & IA",
            imageAlt: "Remake Zelda sous Unity",
            challenge: "Découpler complètement les états de combat du joueur, les comportements d'ennemis réutilisables et la sauvegarde chiffrée.",
            desc: "Refactor complet en solo sous Unity inspiré de Link's Awakening, pensé comme un terrain d'application de design patterns propres : séparation claire entre mouvement, combat, IA ennemie et sauvegarde.",
            highlights: [
                "State Machine dédiée au joueur (déplacement, attaque, esquive, knockback, interactions).",
                "IA ennemie construite sur un Stateless Behavior Tree modulaire et réutilisable entre archétypes.",
                "Contrat IDataPersistence assurant une sérialisation propre et chiffrée sur disque + inventaire scriptable et caméra par salle façon Koholint."
            ]
        },
        en: {
            title: "Zelda Remake (Link's Awakening)",
            role: "Solo · Architecture & AI",
            imageAlt: "Zelda Link's Awakening remake in Unity",
            challenge: "Fully decouple player combat states, reusable enemy AI archetypes, and encrypted disk save persistence.",
            desc: "Solo Unity refactor inspired by Link's Awakening, engineered as a clean architecture showcase separating player combat, modular enemy AI, and encrypted save persistence.",
            highlights: [
                "Dedicated player State Machine handling locomotion, sword/item combat, knockback, and world interactions.",
                "Enemy AI powered by a reusable Stateless Behavior Tree shared across multiple enemy archetypes.",
                "IDataPersistence contract for encrypted disk saves, paired with a scriptable inventory and Koholint-style room camera."
            ]
        }
    },
    sokoban: {
        engine: "Godot · C#",
        image: "assets/Projects/SOKOBAN/level1.webp",
        gallery: [
            {
                src: "assets/Projects/SOKOBAN/level1.webp",
                captionFr: "Grille de jeu casino : dés roulants, jetons et boutons Undo/Redo",
                captionEn: "In-game casino grid: rolling dice, chips, and Undo/Redo controls"
            },
            {
                src: "assets/Projects/SOKOBAN/level2.webp",
                captionFr: "Niveau intermédiaire avec contraintes d'orientation des faces",
                captionEn: "Mid-game puzzle with face-orientation constraints"
            },
            {
                src: "assets/Projects/SOKOBAN/Selection.webp",
                captionFr: "Sélecteur de niveaux et suivi de progression (Par)",
                captionEn: "Level selector and Par score tracking"
            },
            {
                src: "assets/Projects/SOKOBAN/TitleCard.webp",
                captionFr: "Écran titre stylisé table de jeu",
                captionEn: "Card-table themed title screen"
            }
        ],
        github: "https://github.com/crocs-rouges/SOKOBAN-basic-prototype",
        pipeline: ["Grid Input", "MoveCommand", "6-Face Matrix", "A* Solver", "Undo Stack"],
        tech: [
            "Godot & C#",
            "Command Pattern",
            "A* Pathfinding",
            "Discrete 3D-in-2D Math",
            "Game Feel"
        ],
        fr: {
            title: "SOKOBAN (Fake 3D in 2D)",
            role: "Solo · Puzzle Logic & Feel",
            imageAlt: "Grille de puzzle casino Sokoban",
            challenge: "Simuler la rotation exacte des 6 faces d'un dé en 2D pure tout en garantissant un Undo/Redo infini sans désynchronisation.",
            desc: "Réinterprétation casino de Sokoban où les caisses deviennent des dés roulants en fausse 3D. Chaque déplacement met à jour l'orientation mathématique des 6 faces et s'enregistre dans une pile d'historique réversible.",
            highlights: [
                "Simulation discrète de rotation de dés en 2D avec suivi exact des faces et animations de bascule satisfaisantes.",
                "Command Pattern permettant un Undo / Redo illimité et instantané sans corruption d'état.",
                "Pathfinding A* sur grille pour le déplacement assisté et la validation de parcours."
            ]
        },
        en: {
            title: "SOKOBAN (Fake 3D in 2D)",
            role: "Solo · Puzzle Logic & Feel",
            imageAlt: "Casino-themed Sokoban gameplay grid",
            challenge: "Simulate exact 6-face dice rotations in pure 2D while keeping infinite Undo/Redo 100% deterministic.",
            desc: "Casino-themed twist on Sokoban featuring fake-3D rolling dice in 2D. Every move computes exact 6-face orientation state and records reversible commands.",
            highlights: [
                "Discrete 2D rolling-dice state simulation tracking all 6 face orientations with snappy tactile feedback.",
                "Command Pattern supporting infinite, instant Undo/Redo without state desynchronization.",
                "Grid-based A* pathfinding for assisted movement and traversal validation."
            ]
        }
    },
    ofg: {
        engine: "Godot · C#",
        image: "assets/Projects/One_Button_Game/Gameplay_clean.webp",
        gallery: [
            {
                src: "assets/Projects/One_Button_Game/Gameplay_clean.webp",
                captionFr: "Duel tactile 2 joueurs sur un seul écran en coordonnées polaires",
                captionEn: "Single-screen 2-player touch duel driven by polar coordinates"
            },
            {
                src: "assets/Projects/One_Button_Game/Rules.webp",
                captionFr: "Onboarding visuel immédiat des règles en une touche",
                captionEn: "Instant visual onboarding for one-touch controls"
            },
            {
                src: "assets/Projects/One_Button_Game/Win_Loose.webp",
                captionFr: "Écran de résolution de manche 2 joueurs",
                captionEn: "2-player round victory screen"
            }
        ],
        github: "https://github.com/crocs-rouges/One-Button-Game",
        pipeline: ["1-Touch Input", "Polar (r, θ)", "Trig Physics", "2P Split Zone"],
        tech: [
            "Godot & C#",
            "Polar Coordinates",
            "Applied Trigonometry",
            "Local 2P Touch"
        ],
        fr: {
            title: "Mobile Mini Game OFG",
            role: "Gameplay & Math Systems",
            imageAlt: "Gameplay du mini-jeu mobile One Finger Game",
            challenge: "Offrir une profondeur compétitive à 2 joueurs sur un seul écran tactile avec un unique bouton par joueur.",
            desc: "Jeu mobile « One Finger Game » pensé pour 2 joueurs en local sur un seul écran tactile. L'accessibilité d'un seul bouton est compensée par une lecture spatiale précise basée sur les coordonnées polaires.",
            highlights: [
                "Système de mouvement et d'orbites en coordonnées polaires (rayon/angle) pour des trajectoires fluides et prévisibles.",
                "Résolution des collisions et trajectoires par trigonométrie appliquée.",
                "Partage d'écran tactile 2 joueurs avec zéro ambiguïté d'entrée."
            ]
        },
        en: {
            title: "Mobile Mini Game OFG",
            role: "Gameplay & Math Systems",
            imageAlt: "One Finger Game mobile gameplay screenshot",
            challenge: "Create competitive 2-player tactical depth on one shared touchscreen using only a single input per player.",
            desc: "Local 2-player One Finger Game designed for a single touchscreen. Single-input simplicity is backed by crisp polar-coordinate motion and readable spatial feedback.",
            highlights: [
                "Polar coordinate (radius/angle) orbital motion system producing smooth, predictable trajectories.",
                "Applied trigonometry for trajectories, angular velocities, and responsive interactions.",
                "Split single-screen local 2-player touch input handling."
            ]
        }
    },
    unreal: {
        engine: "Unreal Engine · Blueprints",
        image: "assets/Projects/Proto_Zelda_Unreal/Climbing.webp",
        gallery: [
            {
                src: "assets/Projects/Proto_Zelda_Unreal/Climbing.webp",
                captionFr: "Escalade procédurale par multi-line traces sur géométrie quelconque",
                captionEn: "Procedural wall climbing via multi-line traces on arbitrary geometry"
            },
            {
                src: "assets/Projects/Proto_Zelda_Unreal/Project_Screen.webp",
                captionFr: "Environnement de test 3D et composant de santé modulaire",
                captionEn: "3D test gym and modular health component HUD"
            }
        ],
        github: null,
        pipeline: ["Line Traces", "Surface Normal", "Climb State", "Health Component"],
        tech: [
            "Unreal Engine",
            "Blueprints",
            "Procedural Climbing",
            "Modular Health Component"
        ],
        fr: {
            title: "Unreal Engine Project",
            role: "Solo · 3D Mechanics Prototype",
            imageAlt: "Prototype 3D Unreal Engine avec escalade",
            challenge: "Détecter automatiquement les parois et rebords escaladables sans balisage manuel de level design.",
            desc: "Prototype de mécaniques d'aventure 3D sous Unreal Engine visant à construire des briques de gameplay réutilisables en Blueprints : escalade détectée par raycasts et composant de santé découplé.",
            highlights: [
                "Détection de parois et ledges par multi-line traces pour une escalade procédurale adaptable à la géométrie.",
                "Composant de santé modulaire (événements dégâts/soin/mort) réutilisable sur le joueur comme sur les ennemis."
            ]
        },
        en: {
            title: "Unreal Engine Project",
            role: "Solo · 3D Mechanics Prototype",
            imageAlt: "Unreal Engine 3D climbing prototype",
            challenge: "Detect climbable walls and ledges procedurally via traces without manual level-design markup.",
            desc: "3D action-adventure mechanics prototype in Unreal Engine focusing on reusable Blueprint building blocks: raycast-driven procedural climbing and a decoupled health component.",
            highlights: [
                "Multi-line trace surface and ledge detection enabling procedural climbing across arbitrary geometry.",
                "Event-driven modular Health Component reusable across both player and enemy actors."
            ]
        }
    },
    short: {
        engine: "Python · NVIDIA CUDA",
        image: "assets/Projects/Short_Creation/Video_Clipper_Pro.webp",
        github: "https://github.com/crocs-rouges/Video-Clipper-Pro",
        pipeline: ["Tkinter UI", "Multiprocessing", "FFmpeg", "NVENC CUDA", "9:16 Export"],
        tech: ["Python", "NVIDIA CUDA", "FFmpeg", "Multiprocessing", "Tkinter GUI"],
        fr: {
            title: "Short Création (Video Clipper Pro)",
            role: "Solo · Tools & Automation",
            imageAlt: "Interface de Video Clipper Pro en Python",
            challenge: "Accélérer l'encodage vidéo multi-segments sans jamais figer l'interface graphique Tkinter.",
            desc: "Outil desktop d'automatisation vidéo conçu pour découper et reformater des vidéos longues en format vertical 9:16 (YouTube Shorts / TikTok) en exploitant l'accélération matérielle GPU.",
            highlights: [
                "Pipeline d'encodage accéléré par GPU NVIDIA (CUDA / NVENC) réduisant drastiquement les temps d'export.",
                "Parallélisation par multiprocessing Python pour traiter plusieurs segments simultanément sans bloquer l'interface.",
                "Interface graphique Tkinter pensée pour un workflow créateur rapide."
            ]
        },
        en: {
            title: "Short Creation Engine (Video Clipper Pro)",
            role: "Solo · Tools & Automation",
            imageAlt: "Video Clipper Pro Python desktop GUI",
            challenge: "Accelerate batch vertical video exports via GPU hardware while keeping the Tkinter UI non-blocking.",
            desc: "Automated desktop video tool designed to slice and reframe long-form videos into 9:16 vertical shorts (YouTube Shorts / TikTok) leveraging GPU hardware acceleration.",
            highlights: [
                "NVIDIA CUDA / NVENC hardware-accelerated encoding pipeline dramatically cutting export times.",
                "Python multiprocessing workers keeping the GUI responsive while batch-processing clips.",
                "Streamlined Tkinter interface tailored for rapid creator workflows."
            ]
        }
    },
    isart: {
        engine: "Unity · 2D Action",
        image: "assets/Projects/Isart_Summer/Gameplay.webp",
        github: null,
        pipeline: ["Aim & Bow", "Wave Spawner", "Boss FSM", "Telegraphs"],
        tech: ["Unity", "2D Top-Down", "Visual Scripting", "Wave Spawner", "Boss AI"],
        fr: {
            title: "ISART Summer School Project",
            role: "Gameplay & Boss Design",
            imageAlt: "Jeu d'action 2D top-down ISART Summer School",
            challenge: "Livrer une boucle de combat complète avec télégraphies de boss lisibles sous contrainte de temps de jam.",
            desc: "Jeu d'action top-down 2D développé en temps limité lors de l'ISART Summer School. Accent sur la lisibilité des combats à distance et la montée en tension jusqu'à l'affrontement de boss.",
            highlights: [
                "Système de combat à l'arc et projectiles avec gestion de visée et feedback d'impact.",
                "Gestionnaire de vagues progressif équilibrant rythme et pression sur le joueur.",
                "State Machine de boss structurant télégraphies d'attaques, phases et fenêtres de vulnérabilité."
            ]
        },
        en: {
            title: "ISART Summer School Project",
            role: "Gameplay & Boss Design",
            imageAlt: "ISART Summer School top-down 2D action game",
            challenge: "Ship a complete combat loop with readable boss attack telegraphs under tight jam deadlines.",
            desc: "Top-down 2D action game created under tight deadlines during ISART Summer School, focusing on crisp ranged combat readability and escalating boss encounters.",
            highlights: [
                "Bow and projectile combat loop with responsive aiming and hit feedback.",
                "Progressive enemy wave spawner balancing combat pacing and arena control.",
                "Boss AI State Machine structuring clear attack telegraphs, phases, and punish windows."
            ]
        }
    },
    skatformer: {
        engine: "Unity 6 · C# · Switch",
        image: "assets/Projects/SkatFormer/Full_Speed.webp",
        gallery: [
            {
                src: "assets/Projects/SkatFormer/Full_Speed.webp",
                captionFr: "Prise de vitesse sur rampe avec traînées dynamiques et HUD Switch",
                captionEn: "High-speed ramp momentum with speed trails and Switch HUD"
            },
            {
                src: "assets/Projects/SkatFormer/Grapple.webp",
                captionFr: "Grappin orbital tangentiel autour d'un pilier avec conservation d'inertie",
                captionEn: "Tangential orbital grapple around a pillar preserving momentum"
            },
            {
                src: "assets/Projects/SkatFormer/In_Game.webp",
                captionFr: "Contrôleur skate 3D et gestion de l'accélération au sol",
                captionEn: "3D skate controller and ground acceleration handling"
            },
            {
                src: "assets/Projects/SkatFormer/Collectible.webp",
                captionFr: "Système de collectibles persistants (lettres & roues) par niveau",
                captionEn: "Persistent per-level collectibles (letters & wheels)"
            },
            {
                src: "assets/Projects/SkatFormer/Title_Screen.webp",
                captionFr: "Écran titre et survol du parcours 3D SkatFormer",
                captionEn: "Title screen and 3D course overview in SkatFormer"
            }
        ],
        github: null,
        pipeline: ["Switch Inputs", "Player FSM", "Orbital Grapple", "DOTween FX", "JSON Save"],
        code: {
            filename: "PlayerGrappleState.cs",
            snippet: `activeMinOrbitRadius = Mathf.Max(player.minOrbitRadius, lPillarRadius + 2f);
Vector3 lToAnchor = player.grapplePosition - player.transform.position;
lToAnchor.y = 0f;
float lDistance = lToAnchor.magnitude;
ropeLength = Mathf.Clamp(lDistance, activeMinOrbitRadius, player.grappleDistance);
lastFlatRadialDir = lDistance > 0.001f ? (lToAnchor / lDistance) : player.transform.forward;
orbitSpeed = Mathf.Max(player.minOrbitSpeed, new Vector3(lVelocity.x, 0f, lVelocity.z).magnitude);`
        },
        tech: [
            "Unity 6 & C#",
            "Nintendo Switch Port",
            "State Machine (4 States)",
            "Orbital Grapple Physics",
            "DOTween",
            "JSON Persistence"
        ],
        fr: {
            title: "SkatFormer (Platformer 3D — Switch)",
            role: "Solo · Gameplay & Port Switch",
            imageAlt: "SkatFormer platformer 3D skate porté sur Nintendo Switch",
            challenge: "Conserver une sensation de vitesse fluide et un grappin orbital tangentiel précis tout en respectant les contraintes CPU/inputs du build Nintendo Switch.",
            desc: "Platformer 3D arcade autour du skate développé sous Unity 6 et compilé pour Nintendo Switch (.nsp). Architecture orientée State Machine séparant clairement sol, air, grappin orbital et respawn avec sauvegarde JSON persistante.",
            highlights: [
                "State Machine joueur modulaire (Ground, Air, Grapple, Dead) gérant Coyote Time, Jump Buffer, Dash directionnel et Tuck aérien.",
                "Mécanique de grappin orbital tangentiel calculant le rayon minimum autour du pilier et injectant un boost proportionnel à l'angle accumulé.",
                "Game Feel DOTween dédié (FOV dynamique selon la vitesse, particules de vitesse, Squash & Stretch) calibré dans PlayerEffectController.",
                "Portage et packaging Nintendo Switch complet avec mapping manette Switch dédié et persistance JSON (SavingManager)."
            ]
        },
        en: {
            title: "SkatFormer (3D Platformer — Switch)",
            role: "Solo · Gameplay & Switch Port",
            imageAlt: "SkatFormer 3D skate platformer ported to Nintendo Switch",
            challenge: "Preserve high-speed flow and precise tangential orbital grappling within Nintendo Switch hardware and controller constraints.",
            desc: "3D skate arcade platformer built in Unity 6 and packaged for Nintendo Switch (.nsp). Clean State Machine architecture separating ground, air, orbital grapple, and death states alongside JSON persistence.",
            highlights: [
                "Modular 4-state Player FSM (Ground, Air, Grapple, Dead) implementing Coyote Time, Jump Buffering, directional Dash, and aerial Tuck.",
                "Tangential orbital grapple clamping rope radius around pillar bounds and awarding angular-momentum release boosts.",
                "Dedicated DOTween Game Feel layer (speed-driven FOV, speedlines, squash-and-stretch) isolated in PlayerEffectController.",
                "Full Nintendo Switch build pipeline with native Switch controller prompts and JSON save persistence."
            ]
        }
    },
    rush: {
        engine: "Unity 6 · C# · DOTween",
        image: "assets/Projects/RUSH/Level_Custom_4.webp",
        gallery: [
            {
                src: "assets/Projects/RUSH/Level_Custom_4.webp",
                captionFr: "Niveau avancé combinant cubes multi-couleurs, flèches et portails de téléportation",
                captionEn: "Advanced level combining multi-color cubes, directional tiles, and teleporters"
            },
            {
                src: "assets/Projects/RUSH/Teleportation.webp",
                captionFr: "Résolution synchronisée de téléporteurs et contrôle de vitesse x3",
                captionEn: "Tick-synchronized teleporter resolution at x3 simulation speed"
            },
            {
                src: "assets/Projects/RUSH/Level_Custom_3.webp",
                captionFr: "Grille complexe avec convoyeurs, stoppers et croisements temporels",
                captionEn: "Complex grid layout featuring conveyors, stoppers, and timing intersections"
            },
            {
                src: "assets/Projects/RUSH/Cube_Falling.webp",
                captionFr: "Animation de chute et détection de vide entre plateformes",
                captionEn: "Edge-fall transition and void detection across platforms"
            }
        ],
        github: null,
        pipeline: ["Placement Cam", "PreTick / Tick", "11-State Cube FSM", "DOTween Roll", "MaterialCache"],
        code: {
            filename: "RollState.cs",
            snippet: `Vector3Int lOldGridPos = cube.gridPos;
Vector3Int lForward = Vector3Int.RoundToInt(cube.transform.forward);
rotationCenter = (Vector3)lOldGridPos + ((Vector3)lForward * 0.5f) + (Vector3.down * 0.5f);
rotationAxis = cube.transform.right;
cube.MoveToNewPos(lOldGridPos + lForward);
UsefulValues.ResetLocalTransform(visual);
visual.position = lOldGridPos;
PlayRollTween();`
        },
        tech: [
            "Unity 6 & C#",
            "TickManager (x0.1–x32)",
            "11-State Cube FSM",
            "DOTween Sequences",
            "Level Selector & Save",
            "MaterialCache"
        ],
        fr: {
            title: "RUSH (3D Grid Puzzle)",
            role: "Solo · Systems & Architecture",
            imageAlt: "RUSH jeu de puzzle 3D sur grille sous Unity 6",
            challenge: "Garantir un déterminisme parfait sur grille même en accélérant la simulation jusqu'à x32, sans désynchroniser les animations DOTween.",
            desc: "Jeu de puzzle 3D déterministe sur grille inspiré de RUSH, développé sous Unity 6. Les mécaniques s'appuient sur une boucle en deux phases (OnPreTick / OnTick) pilotant des cubes à 11 états, spawners, convoyeurs, tourniquets et téléporteurs.",
            highlights: [
                "TickManager découplant logique et rendu avec contrôle de vitesse temps réel de x0.1 à x32 et mise à jour logique instantanée.",
                "State Machine de cube à 11 états (Roll, Move, Fall, ConvoyerLerp, Teleport, WallBump, Stop, Spawner, Kill, Dead, Void).",
                "Animations DOTween calculées autour de l'arête de bascule avec Squash & Stretch proportionnel à la durée du tick.",
                "Inventaire de tuiles interactif, caméra de placement/rotation et prévisualisation de niveaux persistante."
            ]
        },
        en: {
            title: "RUSH (3D Grid Puzzle)",
            role: "Solo · Systems & Architecture",
            imageAlt: "RUSH 3D grid-based puzzle game in Unity 6",
            challenge: "Maintain 100% deterministic grid state up to x32 simulation speed without visual DOTween desynchronization.",
            desc: "Deterministic 3D grid puzzle inspired by RUSH, built in Unity 6. Driven by a two-phase OnPreTick / OnTick loop orchestrating an 11-state cube FSM alongside spawners, conveyors, turnstiles, and portals.",
            highlights: [
                "TickManager separating simulation from visuals with live speed scaling (x0.1 to x32) and immediate logical grid updates.",
                "11-state Cube FSM (Roll, Move, Fall, ConvoyerLerp, Teleport, WallBump, Stop, Spawner, Kill, Dead, Void).",
                "Edge-pivot DOTween roll sequences with tick-scaled Squash & Stretch feedback.",
                "Interactive placement inventory, orbital/placement camera modes, and level preview & save system."
            ]
        }
    }
};

// ============================================================================
// 3. SOUND MANAGER (Muted by default, explicit SFX toggle — Apple Utility)
// ============================================================================
const SoundManager = {
    ctx: null,
    enabled: false,

    init() {
        if (!this.enabled) return;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            this.ctx = new AudioCtx();
        }
        if (this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {});
        }
    },

    setEnabled(value) {
        this.enabled = Boolean(value);
        try {
            localStorage.setItem("sfx", this.enabled ? "true" : "false");
        } catch (_) {}
        if (this.enabled) {
            this.init();
            this.playClick();
        }
    },

    playClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx || this.ctx.state === "suspended") return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.035);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
    },

    playStartup() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx || this.ctx.state === "suspended") return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.22);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.34);
    },

    playShutdown() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx || this.ctx.state === "suspended") return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.2);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
    },

    playShatter() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx || this.ctx.state === "suspended") return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.24);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.28);
    },

    playFanfare() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx || this.ctx.state === "suspended") return;

        const notes = [
            { freq: 783.99, duration: 0.1 },
            { freq: 739.99, duration: 0.1 },
            { freq: 622.25, duration: 0.1 },
            { freq: 440.0, duration: 0.1 },
            { freq: 415.3, duration: 0.1 },
            { freq: 659.25, duration: 0.1 },
            { freq: 830.61, duration: 0.11 },
            { freq: 1046.5, duration: 0.42 }
        ];
        let noteTime = this.ctx.currentTime + 0.02;
        notes.forEach((note) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "square";
            osc.frequency.setValueAtTime(note.freq, noteTime);

            gain.gain.setValueAtTime(0.001, noteTime);
            gain.gain.linearRampToValueAtTime(0.08, noteTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(
                0.001,
                noteTime + note.duration
            );

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(noteTime);
            osc.stop(noteTime + note.duration);
            noteTime += note.duration * 0.94;
        });
    }
};

// ============================================================================
// MAIN APP INITIALIZATION
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const reducedMotionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );
    const fineHoverQuery = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    const prefersReducedMotion = () => reducedMotionQuery.matches;

    let currentLang = "fr";
    try {
        const savedLang = localStorage.getItem("lang");
        if (savedLang === "en" || savedLang === "fr") currentLang = savedLang;
    } catch (_) {}

    let isGameMode = false;

    const t = (key) =>
        (translations[currentLang] && translations[currentLang][key]) ||
        translations.fr[key] ||
        "";

    // ========================================================================
    // 4. SFX TOGGLE
    // ========================================================================
    const sfxToggleBtn = document.getElementById("sfx-toggle");
    try {
        SoundManager.enabled = localStorage.getItem("sfx") === "true";
    } catch (_) {
        SoundManager.enabled = false;
    }

    const syncSfxButton = () => {
        if (!sfxToggleBtn) return;
        sfxToggleBtn.setAttribute("aria-pressed", String(SoundManager.enabled));
        sfxToggleBtn.setAttribute(
            "aria-label",
            SoundManager.enabled ? t("sfx_toggle_off") : t("sfx_toggle_on")
        );
    };

    if (sfxToggleBtn) {
        syncSfxButton();
        sfxToggleBtn.addEventListener("click", () => {
            SoundManager.setEnabled(!SoundManager.enabled);
            syncSfxButton();
        });
    }

    // ========================================================================
    // 5. I18N ENGINE (100% DOM + ARIA + Gallery captions)
    // ========================================================================
    const langToggle = document.getElementById("language-toggle");
    const gameModeBtn = document.getElementById("game-mode-toggle");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");

    const syncGameModeAria = () => {
        if (!gameModeBtn) return;
        gameModeBtn.setAttribute("aria-pressed", String(isGameMode));
        gameModeBtn.setAttribute(
            "aria-label",
            isGameMode ? t("game_mode_aria_off") : t("game_mode_aria_on")
        );
    };

    const syncGalleryCaptions = () => {
        const attr = currentLang === "en" ? "data-caption-en" : "data-caption-fr";
        document.querySelectorAll("#art-gallery-grid .gallery-card").forEach((card) => {
            const caption = card.getAttribute(attr);
            if (!caption) return;
            const span = card.querySelector(".gallery-card-caption");
            const img = card.querySelector("img");
            if (span) span.textContent = caption;
            if (img) img.alt = caption;
        });
    };

    let updateGalleryMoreLabel = () => {};

    const setLanguage = (lang) => {
        currentLang = lang === "en" ? "en" : "fr";
        document.documentElement.lang = currentLang;

        try {
            localStorage.setItem("lang", currentLang);
        } catch (_) {}

        if (langToggle) {
            langToggle.textContent = currentLang === "fr" ? "EN" : "FR";
            langToggle.setAttribute(
                "aria-label",
                currentLang === "fr" ? "Switch to English" : "Passer en français"
            );
        }

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            const translated = t(key);
            if (!translated) return;
            if (translated.includes("<")) {
                el.innerHTML = translated;
            } else {
                el.textContent = translated;
            }
        });

        document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
            const key = el.getAttribute("data-i18n-aria");
            const translated = t(key);
            if (translated) el.setAttribute("aria-label", translated);
        });

        syncSfxButton();
        syncGameModeAria();
        syncGalleryCaptions();
        updateGalleryMoreLabel();

        if (mobileMenuBtn) {
            const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
            mobileMenuBtn.setAttribute(
                "aria-label",
                expanded ? t("menu_close_aria") : t("menu_open_aria")
            );
        }
    };

    if (langToggle) {
        langToggle.addEventListener("click", () => {
            SoundManager.playClick();
            setLanguage(currentLang === "fr" ? "en" : "fr");
        });
    }

    // ========================================================================
    // 6. TACTILE SCREEN SHAKE (strictly reduced-motion guarded)
    // ========================================================================
    function triggerScreenShake(duration = 260) {
        if (prefersReducedMotion() || body.classList.contains("menu-open")) return;
        body.classList.remove("screen-shake");
        void body.offsetWidth;
        body.classList.add("screen-shake");
        setTimeout(() => {
            body.classList.remove("screen-shake");
        }, duration);
    }

    // ========================================================================
    // 7. GAME MODE & KONAMI CODE EASTER EGG
    // ========================================================================
    let onThemeColorChanged = () => {};
    let gameFontLoaded = false;

    const ensureGameFont = () => {
        if (gameFontLoaded || document.querySelector("link[data-game-font]")) {
            gameFontLoaded = true;
            return;
        }
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
            "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";
        link.setAttribute("data-game-font", "true");
        document.head.appendChild(link);
        gameFontLoaded = true;
    };

    function applyGameMode(nextState) {
        isGameMode = Boolean(nextState);
        if (isGameMode) ensureGameFont();
        // Suppress CSS transition smears during full palette swap (better-motion)
        document.documentElement.setAttribute("data-theme-switching", "");
        body.classList.toggle("game-mode", isGameMode);
        syncGameModeAria();
        void document.documentElement.offsetWidth;
        requestAnimationFrame(() => {
            document.documentElement.removeAttribute("data-theme-switching");
            onThemeColorChanged();
        });
    }

    if (gameModeBtn) {
        gameModeBtn.addEventListener("click", () => {
            const next = !isGameMode;
            applyGameMode(next);
            if (next) {
                SoundManager.playStartup();
                triggerScreenShake(240);
            } else {
                SoundManager.playShutdown();
            }
        });
    }

    const konamiSequence = [
        "arrowup",
        "arrowup",
        "arrowdown",
        "arrowdown",
        "arrowleft",
        "arrowright",
        "arrowleft",
        "arrowright",
        "b",
        "a"
    ];
    let konamiIndex = 0;
    let toastTimeout = null;

    function triggerKonamiEasterEgg() {
        SoundManager.playFanfare();
        triggerScreenShake(320);

        if (!isGameMode) {
            applyGameMode(true);
        }

        const xpContainer = document.querySelector(".xp-bar-container");
        if (xpContainer && !prefersReducedMotion()) {
            xpContainer.classList.add("xp-bar-boosted");
            setTimeout(() => {
                xpContainer.classList.remove("xp-bar-boosted");
            }, 4500);
        }

        const toast = document.getElementById("achievement-toast");
        if (toast) {
            toast.classList.add("show");
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.remove("show");
            }, 4500);
        }
    }

    window.addEventListener("keydown", (e) => {
        const key = e.key.toLowerCase();
        if (key === konamiSequence[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiSequence.length) {
                konamiIndex = 0;
                triggerKonamiEasterEgg();
            }
        } else {
            konamiIndex = key === konamiSequence[0] ? 1 : 0;
        }
    });

    // ========================================================================
    // 8. HEADER SCROLL GLASS, ACTIVE NAV & MOBILE DRAWER
    // ========================================================================
    const header = document.getElementById("site-header");
    const navLinks = document.getElementById("nav-links");
    const navAnchors = navLinks ? Array.from(navLinks.querySelectorAll("a")) : [];

    const updateHeaderScroll = () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    updateHeaderScroll();

    // Active nav highlight via IntersectionObserver
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && navAnchors.length > 0) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute("id");
                    navAnchors.forEach((link) => {
                        link.classList.toggle(
                            "is-current",
                            link.getAttribute("href") === `#${id}`
                        );
                    });
                });
            },
            { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
        );
        sections.forEach((sec) => sectionObserver.observe(sec));
    }

    // Accessible Mobile Drawer
    const closeMobileMenu = (restoreFocus = false) => {
        if (!navLinks || !mobileMenuBtn) return;
        if (!navLinks.classList.contains("active")) return;
        navLinks.classList.remove("active");
        body.classList.remove("menu-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.setAttribute("aria-label", t("menu_open_aria"));
        if (restoreFocus) mobileMenuBtn.focus();
    };

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener("click", () => {
            SoundManager.playClick();
            const isOpen = navLinks.classList.toggle("active");
            body.classList.toggle("menu-open", isOpen);
            mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
            mobileMenuBtn.setAttribute(
                "aria-label",
                isOpen ? t("menu_close_aria") : t("menu_open_aria")
            );
            if (isOpen && navAnchors[0]) {
                navAnchors[0].focus();
            }
        });

        navAnchors.forEach((link) => {
            link.addEventListener("click", () => closeMobileMenu(false));
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && navLinks.classList.contains("active")) {
                closeMobileMenu(true);
            }
        });

        window.addEventListener(
            "resize",
            () => {
                if (window.innerWidth > 768) {
                    closeMobileMenu(false);
                }
            },
            { passive: true }
        );
    }

    // ========================================================================
    // 9. GPU XP PROGRESS BAR (scaleX + ResizeObserver)
    // ========================================================================
    const xpBarFill = document.querySelector(".xp-bar-fill");
    let maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
    );
    let xpRafPending = false;

    const recalcScrollHeight = () => {
        maxScroll = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
        );
        if (xpBarFill) {
            const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
            xpBarFill.style.transform = `scaleX(${ratio})`;
        }
    };

    if ("ResizeObserver" in window) {
        new ResizeObserver(recalcScrollHeight).observe(document.body);
    }
    window.addEventListener("resize", recalcScrollHeight, { passive: true });
    window.addEventListener(
        "scroll",
        () => {
            if (xpRafPending) return;
            xpRafPending = true;
            requestAnimationFrame(() => {
                if (xpBarFill) {
                    const ratio = Math.min(
                        1,
                        Math.max(0, window.scrollY / maxScroll)
                    );
                    xpBarFill.style.transform = `scaleX(${ratio})`;
                }
                xpRafPending = false;
            });
        },
        { passive: true }
    );
    recalcScrollHeight();

    // ========================================================================
    // 10. GPU AMBIENT GLOW (fine hover pointers only, no reduced-motion)
    // ========================================================================
    const ambientGlow = document.querySelector(".ambient-glow");
    if (ambientGlow && fineHoverQuery.matches && !prefersReducedMotion()) {
        let glowX = 0;
        let glowY = 0;
        let glowRaf = null;

        const paintGlow = () => {
            ambientGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
            glowRaf = null;
        };

        document.addEventListener(
            "pointermove",
            (e) => {
                if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
                glowX = e.clientX;
                glowY = e.clientY;
                ambientGlow.classList.add("is-active");
                if (!glowRaf) glowRaf = requestAnimationFrame(paintGlow);
            },
            { passive: true }
        );

        document.addEventListener("pointerleave", () => {
            ambientGlow.classList.remove("is-active");
        });
    }

    // ========================================================================
    // 11. HERO ENGINE SHOWCASE TABS & LAZY ASCII PORTRAIT ENGINE
    // ========================================================================
    let asciiInitialized = false;
    let asciiLoading = false;

    const initAsciiPortrait = () => {
        if (asciiInitialized) return;
        const canvas = document.getElementById("ascii-canvas");
        const stage = document.getElementById("ascii-stage");
        const shatterBtn = document.getElementById("ascii-shatter-btn");
        if (!canvas || !stage || typeof window.asciiData === "undefined") return;
        asciiInitialized = true;

        const getStageSize = () => {
            const w = stage.clientWidth || 360;
            const h = stage.clientHeight || 260;
            return Math.max(180, Math.round(Math.min(w, h)));
        };

        let size = getStageSize();
        let particles = [];
        let animationId = null;
        let isVisible = true;
        let isAnimating = false;
        let staticCanvas = null;
        let startTime = performance.now();
        let lastInteraction = 0;
        let rgbColor = "235, 111, 146";
        const mouse = { x: -1000, y: -1000, active: false };
        const mouseTarget = { x: -1000, y: -1000 };

        const hexToRgb = (hex) => {
            const clean = hex.trim();
            if (clean.length === 4) {
                return `${parseInt(clean[1] + clean[1], 16)}, ${parseInt(
                    clean[2] + clean[2],
                    16
                )}, ${parseInt(clean[3] + clean[3], 16)}`;
            }
            if (clean.length === 7) {
                return `${parseInt(clean.slice(1, 3), 16)}, ${parseInt(
                    clean.slice(3, 5),
                    16
                )}, ${parseInt(clean.slice(5, 7), 16)}`;
            }
            return "235, 111, 146";
        };

        const updateColor = () => {
            const accent = getComputedStyle(body)
                .getPropertyValue("--accent")
                .trim();
            rgbColor = accent.startsWith("#") ? hexToRgb(accent) : "235, 111, 146";
        };

        const normalizeEntry = (entry) =>
            Array.isArray(entry)
                ? { x: entry[0], y: entry[1], char: entry[2], alpha: entry[3] }
                : entry;

        const buildParticles = (targetSize) => {
            const key = targetSize <= 310 ? "320" : "500";
            const raw = window.asciiData[key] || window.asciiData["320"];
            if (!raw || raw.length === 0) return [];

            const normalized = raw.map(normalizeEntry);
            let minX = Infinity,
                maxX = -Infinity,
                minY = Infinity,
                maxY = -Infinity;
            for (const p of normalized) {
                if (p.x < minX) minX = p.x;
                if (p.x > maxX) maxX = p.x;
                if (p.y < minY) minY = p.y;
                if (p.y > maxY) maxY = p.y;
            }

            const contentW = Math.max(1, maxX - minX);
            const contentH = Math.max(1, maxY - minY);
            const pad = targetSize * 0.08;
            const scale = Math.min(
                (targetSize - pad * 2) / contentW,
                (targetSize - pad * 2) / contentH
            );
            const offsetX =
                (targetSize - contentW * scale) / 2 - minX * scale;
            const offsetY =
                (targetSize - contentH * scale) / 2 - minY * scale;

            const fontSize = Math.max(4, Math.round(targetSize * 0.0125));
            const reduced = prefersReducedMotion();

            return normalized.map((p) => {
                const tx = p.x * scale + offsetX;
                const ty = p.y * scale + offsetY;
                return {
                    x: reduced ? tx : tx + (Math.random() - 0.5) * (targetSize * 0.45),
                    y: reduced ? ty : ty + (Math.random() - 0.5) * (targetSize * 0.45),
                    targetX: tx,
                    targetY: ty,
                    vx: 0,
                    vy: 0,
                    char: p.char,
                    fontSize,
                    baseAlpha: p.alpha,
                    currentAlpha: reduced ? p.alpha : 0,
                    delay: reduced ? 0 : Math.random() * 0.28,
                    shimmer: Math.random() * Math.PI * 2
                };
            });
        };

        let ctx = null;

        const renderStaticSnapshot = () => {
            if (!ctx || particles.length === 0) return;
            staticCanvas = document.createElement("canvas");
            staticCanvas.width = canvas.width;
            staticCanvas.height = canvas.height;
            const sCtx = staticCanvas.getContext("2d");
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            sCtx.scale(dpr, dpr);
            sCtx.font = `${particles[0].fontSize}px monospace`;
            sCtx.textAlign = "center";
            sCtx.textBaseline = "middle";
            sCtx.fillStyle = `rgb(${rgbColor})`;
            for (const p of particles) {
                sCtx.globalAlpha = p.baseAlpha;
                sCtx.fillText(p.char, p.targetX, p.targetY);
            }
            ctx.clearRect(0, 0, size, size);
            ctx.drawImage(staticCanvas, 0, 0, size, size);
        };

        const setupCanvas = () => {
            size = getStageSize();
            staticCanvas = null;
            updateColor();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(size * dpr);
            canvas.height = Math.round(size * dpr);
            canvas.style.width = `${size}px`;
            canvas.style.height = `${size}px`;
            ctx = canvas.getContext("2d");
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            particles = buildParticles(size);
            startTime = performance.now();
            lastInteraction = 0;

            if (prefersReducedMotion()) {
                renderStaticSnapshot();
            } else {
                wake();
            }
        };

        const sleep = () => {
            isAnimating = false;
            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        };

        const wake = () => {
            if (!isVisible || document.hidden || prefersReducedMotion()) return;
            if (!isAnimating) {
                isAnimating = true;
                animationId = requestAnimationFrame(draw);
            }
        };

        const draw = () => {
            if (!isVisible || document.hidden) {
                sleep();
                return;
            }

            const elapsed = (performance.now() - startTime) / 1000;
            if (mouse.active) lastInteraction = elapsed;

            mouse.x += (mouseTarget.x - mouse.x) * 0.16;
            mouse.y += (mouseTarget.y - mouse.y) * 0.16;

            const isSettled =
                !mouse.active &&
                elapsed > 2.4 &&
                elapsed - lastInteraction > 1.8;

            if (isSettled) {
                if (!staticCanvas) renderStaticSnapshot();
                else {
                    ctx.clearRect(0, 0, size, size);
                    ctx.drawImage(staticCanvas, 0, 0, size, size);
                }
                sleep();
                return;
            }

            staticCanvas = null;
            ctx.clearRect(0, 0, size, size);
            if (particles.length === 0) {
                sleep();
                return;
            }

            ctx.font = `${particles[0].fontSize}px monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = `rgb(${rgbColor})`;

            const repelRadius = size * 0.2;
            const repelRadiusSq = repelRadius * repelRadius;

            for (const p of particles) {
                const pt = elapsed - p.delay;
                if (pt < 0) continue;

                const fadeP = Math.min(pt / 1.1, 1);
                const easedFade = 1 - Math.pow(1 - fadeP, 2);
                const active = mouse.active || pt < 2.2;
                const shimmer = active ? Math.sin(elapsed * 2 + p.shimmer) * 0.08 : 0;
                p.currentAlpha = Math.max(0, p.baseAlpha * easedFade + shimmer);

                if (mouse.active) {
                    const mdx = p.x - mouse.x;
                    const mdy = p.y - mouse.y;
                    const distSq = mdx * mdx + mdy * mdy;
                    if (distSq < repelRadiusSq && distSq > 0.01) {
                        const dist = Math.sqrt(distSq);
                        const force = (1 - dist / repelRadius) * 3.6;
                        p.vx += (mdx / dist) * force;
                        p.vy += (mdy / dist) * force;
                    }
                }

                const dx = p.targetX - p.x;
                const dy = p.targetY - p.y;
                p.vx += dx * 0.085;
                p.vy += dy * 0.085;
                p.vx *= 0.86;
                p.vy *= 0.86;
                p.x += p.vx;
                p.y += p.vy;

                ctx.globalAlpha = p.currentAlpha;
                ctx.fillText(p.char, p.x, p.y);
            }
            ctx.globalAlpha = 1;
            animationId = requestAnimationFrame(draw);
        };

        const shatterAt = (localX, localY) => {
            if (prefersReducedMotion()) return;
            SoundManager.playShatter();
            triggerScreenShake(220);
            staticCanvas = null;
            lastInteraction = (performance.now() - startTime) / 1000 + 0.6;

            for (const p of particles) {
                const dx = p.x - localX;
                const dy = p.y - localY;
                const dist = Math.hypot(dx, dy) || 1;
                const maxR = size * 0.65;
                const force = Math.max(6, (1 - Math.min(dist / maxR, 1)) * 28);
                const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.45;
                p.vx = Math.cos(angle) * force;
                p.vy = Math.sin(angle) * force;
            }
            wake();
        };

        canvas.addEventListener(
            "pointermove",
            (e) => {
                if (prefersReducedMotion()) return;
                const rect = canvas.getBoundingClientRect();
                mouseTarget.x = e.clientX - rect.left;
                mouseTarget.y = e.clientY - rect.top;
                mouse.active = true;
                wake();
            },
            { passive: true }
        );

        const endPointer = () => {
            mouse.active = false;
            mouseTarget.x = -1000;
            mouseTarget.y = -1000;
        };
        canvas.addEventListener("pointerleave", endPointer, { passive: true });
        canvas.addEventListener("pointercancel", endPointer, { passive: true });

        canvas.addEventListener("click", (e) => {
            const rect = canvas.getBoundingClientRect();
            shatterAt(e.clientX - rect.left, e.clientY - rect.top);
        });

        if (shatterBtn) {
            shatterBtn.addEventListener("click", () => {
                shatterAt(size / 2, size / 2);
            });
        }

        if ("ResizeObserver" in window) {
            let resizeTimer = null;
            new ResizeObserver(() => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => {
                    const nextSize = getStageSize();
                    if (Math.abs(nextSize - size) > 12) {
                        setupCanvas();
                    }
                }, 140);
            }).observe(stage);
        }

        if ("IntersectionObserver" in window) {
            new IntersectionObserver(
                (entries) => {
                    isVisible = entries[0].isIntersecting;
                    if (isVisible) wake();
                    else sleep();
                },
                { threshold: 0.05 }
            ).observe(canvas);
        }

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) sleep();
            else wake();
        });

        onThemeColorChanged = () => {
            updateColor();
            staticCanvas = null;
            if (prefersReducedMotion()) renderStaticSnapshot();
            else {
                lastInteraction = (performance.now() - startTime) / 1000;
                wake();
            }
        };

        setupCanvas();
    };

    const loadAsciiAndInit = () => {
        if (typeof window.asciiData !== "undefined") {
            initAsciiPortrait();
            return;
        }
        if (asciiLoading) return;
        asciiLoading = true;
        const script = document.createElement("script");
        script.src = "src/assets/asciiData.js";
        script.onload = () => {
            asciiLoading = false;
            initAsciiPortrait();
        };
        script.onerror = () => {
            asciiLoading = false;
        };
        document.body.appendChild(script);
    };

    const initHeroShowcase = () => {
        const tabs = Array.from(document.querySelectorAll(".viewport-tab"));
        const panels = Array.from(document.querySelectorAll(".showcase-panel"));
        const vpTitle = document.getElementById("hero-vp-title");
        const vpCaseBtn = document.getElementById("hero-vp-case-btn");
        const shatterBtn = document.getElementById("ascii-shatter-btn");
        if (tabs.length === 0 || panels.length === 0) return;

        const activateTab = (tab) => {
            const target = tab.getAttribute("data-vp-target");
            const title = tab.getAttribute("data-vp-title");
            if (!target) return;

            tabs.forEach((btn) => {
                const active = btn === tab;
                btn.classList.toggle("is-active", active);
                btn.setAttribute("aria-selected", String(active));
            });

            panels.forEach((panel) => {
                const match = panel.id === `vp-panel-${target}`;
                panel.classList.toggle("is-active", match);
                panel.hidden = !match;
            });

            if (vpTitle && title) vpTitle.textContent = title;

            const isAscii = target === "ascii";
            if (shatterBtn) shatterBtn.hidden = !isAscii;
            if (vpCaseBtn) {
                vpCaseBtn.hidden = isAscii;
                if (!isAscii) vpCaseBtn.setAttribute("data-open-project", target);
            }

            if (isAscii) {
                requestAnimationFrame(() => loadAsciiAndInit());
            }
        };

        tabs.forEach((tab, idx) => {
            tab.addEventListener("click", () => {
                SoundManager.playClick();
                activateTab(tab);
            });

            tab.addEventListener("keydown", (e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const dir = e.key === "ArrowRight" ? 1 : -1;
                    const nextTab = tabs[(idx + dir + tabs.length) % tabs.length];
                    nextTab.focus();
                    activateTab(nextTab);
                }
            });
        });
    };
    initHeroShowcase();

    // ========================================================================
    // 12. SUBTLE INTERACTIVE BACKGROUND CANVAS (Reduced-motion respectful)
    // ========================================================================
    const initBgCanvas = () => {
        const bgCanvas = document.getElementById("bg-canvas");
        if (!bgCanvas || !fineHoverQuery.matches) return;

        const ctx = bgCanvas.getContext("2d");
        let width = 0;
        let height = 0;
        let particles = [];
        let rafId = null;
        let running = false;
        const pointer = { x: null, y: null, radius: 130 };

        const getAccentRgb = () =>
            isGameMode ? "74, 222, 128" : "235, 111, 146";

        const initParticles = () => {
            particles = [];
            const count = Math.min(42, Math.max(16, Math.floor((width * height) / 36000)));
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    dx: (Math.random() - 0.5) * 0.45,
                    dy: (Math.random() - 0.5) * 0.45,
                    r: Math.random() * 1.6 + 0.9
                });
            }
        };

        const paintFrame = (advance) => {
            ctx.clearRect(0, 0, width, height);
            const rgb = getAccentRgb();

            ctx.fillStyle = `rgba(${rgb}, 0.34)`;
            for (const p of particles) {
                if (advance) {
                    p.x += p.dx;
                    p.y += p.dy;
                    if (p.x < 0 || p.x > width) p.dx *= -1;
                    if (p.y < 0 || p.y > height) p.dy *= -1;

                    if (pointer.x !== null) {
                        const dx = p.x - pointer.x;
                        const dy = p.y - pointer.y;
                        const dist = Math.hypot(dx, dy);
                        if (dist < pointer.radius && dist > 0.1) {
                            const push = ((pointer.radius - dist) / pointer.radius) * 1.4;
                            p.x += (dx / dist) * push;
                            p.y += (dy / dist) * push;
                        }
                    }
                }
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }

            const maxDist = 115;
            const maxDistSq = maxDist * maxDist;
            ctx.beginPath();
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    if (Math.abs(dx) > maxDist) continue;
                    const dy = particles[i].y - particles[j].y;
                    if (Math.abs(dy) > maxDist) continue;
                    if (dx * dx + dy * dy <= maxDistSq) {
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                    }
                }
            }
            ctx.lineWidth = 0.8;
            ctx.strokeStyle = `rgba(${rgb}, 0.11)`;
            ctx.stroke();
        };

        let lastFrameTime = 0;
        let lastActiveTime = performance.now();

        const loop = (now) => {
            if (!running) return;
            if (now - lastActiveTime > 4000) {
                stop();
                return;
            }
            if (now - lastFrameTime >= 32) {
                lastFrameTime = now;
                paintFrame(true);
            }
            rafId = requestAnimationFrame(loop);
        };

        const start = () => {
            lastActiveTime = performance.now();
            if (prefersReducedMotion()) {
                paintFrame(false);
                return;
            }
            if (!running && !document.hidden) {
                running = true;
                rafId = requestAnimationFrame(loop);
            }
        };

        const stop = () => {
            running = false;
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        };

        const resize = () => {
            width = bgCanvas.width = window.innerWidth;
            height = bgCanvas.height = window.innerHeight;
            initParticles();
            paintFrame(false);
        };

        window.addEventListener(
            "pointermove",
            (e) => {
                pointer.x = e.clientX;
                pointer.y = e.clientY;
                start();
            },
            { passive: true }
        );
        window.addEventListener(
            "scroll",
            () => {
                start();
            },
            { passive: true }
        );
        window.addEventListener("pointerleave", () => {
            pointer.x = null;
            pointer.y = null;
        });

        let resizeTimer = null;
        window.addEventListener(
            "resize",
            () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(resize, 200);
            },
            { passive: true }
        );

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) stop();
            else start();
        });

        resize();
        start();
    };
    initBgCanvas();

    // ========================================================================
    // 13. STAGED HERO ENTRANCE & SCROLL REVEAL (Total stagger < 300ms)
    // ========================================================================
    const setupReveals = () => {
        const heroItems = document.querySelectorAll(".hero-reveal");
        const revealItems = document.querySelectorAll(".reveal-up");

        if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
            heroItems.forEach((el) => el.classList.add("visible"));
            revealItems.forEach((el) => el.classList.add("visible"));
            return;
        }

        heroItems.forEach((el, idx) => {
            const delay = Math.min(idx * 55, 240);
            el.style.transitionDelay = `${delay}ms`;
            requestAnimationFrame(() => el.classList.add("visible"));
            setTimeout(() => {
                el.style.transitionDelay = "";
            }, delay + 360);
        });

        const io = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
        );

        revealItems.forEach((el) => io.observe(el));
    };
    setupReveals();

    // ========================================================================
    // 14. PROJECT FILTERS (2-tier visibility + empty state + polite status)
    // ========================================================================
    const projectFilterBtns = document.querySelectorAll(
        ".project-filters .project-filter-btn"
    );
    const featuredCards = Array.from(
        document.querySelectorAll("#featured-projects-list .featured-project")
    );
    const secondaryCards = Array.from(
        document.querySelectorAll("#secondary-projects-block .showcase-card")
    );
    const featuredList = document.getElementById("featured-projects-list");
    const secondaryBlock = document.getElementById("secondary-projects-block");
    const emptyState = document.getElementById("projects-empty-state");
    const resetFilterBtn = document.getElementById("reset-project-filters");
    const filterStatus = document.getElementById("projects-filter-status");

    const applyProjectFilter = (filterValue, announce = true) => {
        projectFilterBtns.forEach((btn) => {
            const active = btn.getAttribute("data-filter") === filterValue;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", String(active));
        });

        let featuredVisible = 0;
        let secondaryVisible = 0;

        featuredCards.forEach((card) => {
            const tech = (card.getAttribute("data-tech") || "").toLowerCase();
            const match =
                filterValue === "all" || tech.includes(filterValue.toLowerCase());
            card.classList.toggle("project-hidden", !match);
            if (match) {
                featuredVisible++;
                card.classList.add("visible");
            }
        });

        secondaryCards.forEach((card) => {
            const tech = (card.getAttribute("data-tech") || "").toLowerCase();
            const match =
                filterValue === "all" || tech.includes(filterValue.toLowerCase());
            card.classList.toggle("project-hidden", !match);
            if (match) {
                secondaryVisible++;
                card.classList.add("visible");
            }
        });

        if (featuredList) {
            featuredList.style.display = featuredVisible > 0 ? "" : "none";
        }
        if (secondaryBlock) {
            secondaryBlock.style.display = secondaryVisible > 0 ? "" : "none";
        }
        const totalVisible = featuredVisible + secondaryVisible;
        if (emptyState) {
            emptyState.hidden = totalVisible > 0;
        }
        if (announce && filterStatus) {
            filterStatus.textContent =
                currentLang === "en"
                    ? `${totalVisible} project${totalVisible === 1 ? "" : "s"} displayed.`
                    : `${totalVisible} projet${totalVisible > 1 ? "s" : ""} affiché${totalVisible > 1 ? "s" : ""}.`;
        }

        try {
            const url = new URL(window.location.href);
            if (!filterValue || filterValue === "all") {
                url.searchParams.delete("tech");
            } else {
                url.searchParams.set("tech", filterValue);
            }
            window.history.replaceState({}, "", url.toString());
        } catch (_) {}

        recalcScrollHeight();
    };

    projectFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            SoundManager.playClick();
            applyProjectFilter(btn.getAttribute("data-filter") || "all", true);
        });
    });

    if (resetFilterBtn) {
        resetFilterBtn.addEventListener("click", () => {
            SoundManager.playClick();
            applyProjectFilter("all", true);
        });
    }

    // ========================================================================
    // 15. NATIVE <dialog> HELPERS (backdrop click + focus restoration)
    // ========================================================================
    const bindDialogBasics = (dialog, onCloseCleanup) => {
        if (!dialog) return;
        let lastTrigger = null;

        dialog.addEventListener("click", (e) => {
            if (e.target === dialog) {
                dialog.close();
            }
        });

        dialog.querySelectorAll("[data-close-dialog]").forEach((btn) => {
            btn.addEventListener("click", () => {
                SoundManager.playClick();
                dialog.close();
            });
        });

        dialog.addEventListener("close", () => {
            if (onCloseCleanup) onCloseCleanup();
            if (lastTrigger && typeof lastTrigger.focus === "function") {
                lastTrigger.focus();
            }
            lastTrigger = null;
        });

        return {
            open(triggerEl) {
                lastTrigger = triggerEl || document.activeElement;
                if (!dialog.open) dialog.showModal();
            }
        };
    };

    // ========================================================================
    // 16. VIDEO DIALOG
    // ========================================================================
    const videoDialog = document.getElementById("video-modal");
    const vmTitle = document.getElementById("vm-title");
    const modalVideoContainer = document.getElementById("modal-video-container");

    const videoCtrl = bindDialogBasics(videoDialog, () => {
        if (modalVideoContainer) modalVideoContainer.innerHTML = "";
    });

    const openVideoDialog = (title, embedSrc, triggerEl) => {
        if (!videoDialog || !modalVideoContainer || !embedSrc) return;
        if (vmTitle) vmTitle.textContent = title || "";
        modalVideoContainer.innerHTML = "";
        const iframe = document.createElement("iframe");
        iframe.src = embedSrc;
        iframe.title = title || "Video";
        iframe.loading = "lazy";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        modalVideoContainer.appendChild(iframe);
        videoCtrl.open(triggerEl);
    };

    document.querySelectorAll(".video-card").forEach((card) => {
        card.addEventListener("click", () => {
            const src = card.getAttribute("data-src");
            const titleKey = card.getAttribute("data-title-key");
            const heading = card.querySelector("h3");
            const title = (titleKey && t(titleKey)) || (heading && heading.textContent) || "";
            if (src) {
                SoundManager.playClick();
                openVideoDialog(title, src, card);
            }
        });
    });

    document.querySelectorAll("[data-open-video]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const src = btn.getAttribute("data-open-video");
            const titleKey = btn.getAttribute("data-video-title-key");
            const title = (titleKey && t(titleKey)) || "";
            if (src) {
                SoundManager.playClick();
                openVideoDialog(title, src, btn);
            }
        });
    });

    // ========================================================================
    // 17. PROJECT CASE STUDY DIALOG (Multi-Image Carousel + Pipeline + Code)
    // ========================================================================
    const projectDialog = document.getElementById("project-modal");
    const pmEngine = document.getElementById("pm-engine");
    const pmRole = document.getElementById("pm-role");
    const pmImg = document.getElementById("pm-img");
    const pmPrev = document.getElementById("pm-prev");
    const pmNext = document.getElementById("pm-next");
    const pmCaption = document.getElementById("pm-caption");
    const pmThumbs = document.getElementById("pm-thumbs");
    const pmTitle = document.getElementById("pm-title");
    const pmDesc = document.getElementById("pm-desc");
    const pmChallenge = document.getElementById("pm-challenge");
    const pmPipeline = document.getElementById("pm-architecture-flow");
    const pmHighlights = document.getElementById("pm-highlights");
    const pmCodeSection = document.getElementById("pm-code-section");
    const pmCodeFilename = document.getElementById("pm-code-filename");
    const pmCode = document.getElementById("pm-code");
    const pmTech = document.getElementById("pm-tech");
    const pmActions = document.getElementById("pm-actions");

    let pmGallery = [];
    let pmGalleryIndex = 0;

    const projectCtrl = bindDialogBasics(projectDialog, () => {
        if (pmImg) pmImg.removeAttribute("src");
        if (pmThumbs) pmThumbs.innerHTML = "";
        pmGallery = [];
    });

    const renderProjectSlide = (idx) => {
        if (pmGallery.length === 0 || !pmImg) return;
        pmGalleryIndex = (idx + pmGallery.length) % pmGallery.length;
        const slide = pmGallery[pmGalleryIndex];
        const caption =
            currentLang === "en" ? slide.captionEn : slide.captionFr;
        pmImg.src = slide.src;
        pmImg.alt = caption || "";
        if (pmCaption) {
            pmCaption.textContent = caption || "";
            pmCaption.hidden = !caption;
        }
        if (pmThumbs) {
            pmThumbs.querySelectorAll(".pm-thumb-btn").forEach((b, i) => {
                b.classList.toggle("is-active", i === pmGalleryIndex);
            });
        }
    };

    if (pmPrev) {
        pmPrev.addEventListener("click", () => {
            SoundManager.playClick();
            renderProjectSlide(pmGalleryIndex - 1);
        });
    }
    if (pmNext) {
        pmNext.addEventListener("click", () => {
            SoundManager.playClick();
            renderProjectSlide(pmGalleryIndex + 1);
        });
    }
    if (projectDialog) {
        projectDialog.addEventListener("keydown", (e) => {
            if (!projectDialog.open || pmGallery.length <= 1) return;
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                renderProjectSlide(pmGalleryIndex - 1);
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                renderProjectSlide(pmGalleryIndex + 1);
            }
        });
    }

    const openProjectModal = (projectId, triggerEl) => {
        const data = projectCaseStudies[projectId];
        if (!data || !projectDialog) return;
        const localized = data[currentLang] || data.fr;

        if (pmEngine) pmEngine.textContent = data.engine;
        if (pmRole) pmRole.textContent = localized.role;

        pmGallery =
            Array.isArray(data.gallery) && data.gallery.length > 0
                ? data.gallery
                : [
                      {
                          src: data.image,
                          captionFr: localized.imageAlt,
                          captionEn: localized.imageAlt
                      }
                  ];

        const hasMulti = pmGallery.length > 1;
        if (pmPrev) pmPrev.hidden = !hasMulti;
        if (pmNext) pmNext.hidden = !hasMulti;
        if (pmThumbs) {
            pmThumbs.innerHTML = "";
            pmThumbs.hidden = !hasMulti;
            if (hasMulti) {
                pmGallery.forEach((item, idx) => {
                    const thumbBtn = document.createElement("button");
                    thumbBtn.type = "button";
                    thumbBtn.className = "pm-thumb-btn";
                    thumbBtn.setAttribute(
                        "aria-label",
                        `${localized.title} (${idx + 1}/${pmGallery.length})`
                    );
                    const tImg = document.createElement("img");
                    tImg.src = item.src;
                    tImg.alt = "";
                    thumbBtn.appendChild(tImg);
                    thumbBtn.addEventListener("click", () => {
                        SoundManager.playClick();
                        renderProjectSlide(idx);
                    });
                    pmThumbs.appendChild(thumbBtn);
                });
            }
        }
        renderProjectSlide(0);

        if (pmTitle) pmTitle.textContent = localized.title;
        if (pmDesc) pmDesc.textContent = localized.desc;
        if (pmChallenge) pmChallenge.textContent = localized.challenge || "";

        if (pmPipeline) {
            pmPipeline.innerHTML = "";
            const steps = Array.isArray(data.pipeline) ? data.pipeline : [];
            steps.forEach((step, idx) => {
                const node = document.createElement("span");
                node.className = "pm-pipe-node";
                node.textContent = step;
                pmPipeline.appendChild(node);
                if (idx < steps.length - 1) {
                    const arrow = document.createElement("span");
                    arrow.className = "pm-pipe-arrow";
                    arrow.setAttribute("aria-hidden", "true");
                    arrow.textContent = "→";
                    pmPipeline.appendChild(arrow);
                }
            });
        }

        if (pmHighlights) {
            pmHighlights.innerHTML = "";
            localized.highlights.forEach((item) => {
                const li = document.createElement("li");
                li.textContent = item;
                pmHighlights.appendChild(li);
            });
        }

        if (pmCodeSection && pmCodeFilename && pmCode) {
            if (data.code && data.code.snippet) {
                pmCodeFilename.textContent = data.code.filename || "Snippet.cs";
                pmCode.textContent = data.code.snippet;
                pmCodeSection.hidden = false;
            } else {
                pmCodeSection.hidden = true;
                pmCode.textContent = "";
            }
        }

        if (pmTech) {
            pmTech.innerHTML = "";
            data.tech.forEach((tag) => {
                const li = document.createElement("li");
                li.textContent = tag;
                pmTech.appendChild(li);
            });
        }

        if (pmActions) {
            pmActions.innerHTML = "";
            if (data.github) {
                const ghLink = document.createElement("a");
                ghLink.href = data.github;
                ghLink.target = "_blank";
                ghLink.rel = "noopener noreferrer";
                ghLink.className = "btn-primary";
                ghLink.textContent = t("pm_btn_github");
                pmActions.appendChild(ghLink);
            } else {
                const reqBtn = document.createElement("button");
                reqBtn.type = "button";
                reqBtn.className = "btn-primary";
                reqBtn.textContent = t("pm_btn_request_code");
                reqBtn.addEventListener("click", () => {
                    SoundManager.playClick();
                    projectDialog.close();
                    const contact = document.getElementById("contact");
                    if (contact) {
                        contact.scrollIntoView({
                            behavior: prefersReducedMotion() ? "auto" : "smooth"
                        });
                    }
                });
                pmActions.appendChild(reqBtn);
            }
            if (data.youtubeEmbed) {
                const ytBtn = document.createElement("button");
                ytBtn.type = "button";
                ytBtn.className = "btn-secondary";
                ytBtn.textContent = t("pm_btn_video");
                ytBtn.addEventListener("click", () => {
                    SoundManager.playClick();
                    projectDialog.close();
                    openVideoDialog(localized.title, data.youtubeEmbed, triggerEl);
                });
                pmActions.appendChild(ytBtn);
            }
        }

        projectCtrl.open(triggerEl);
    };

    document.querySelectorAll("[data-open-project]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-open-project");
            if (!id) return;
            SoundManager.playClick();
            openProjectModal(id, btn);
        });
    });

    // ========================================================================
    // 17b. 3D PARALLAX TILT, GLARE & CARD CLICK ON SECONDARY PROJECT CARDS
    // ========================================================================
    const initShowcaseTilt = () => {
        const cards = document.querySelectorAll(".showcase-card");
        if (cards.length === 0) return;

        cards.forEach((card) => {
            card.addEventListener("click", (e) => {
                if (e.target.closest("a, button")) return;
                const id = card.getAttribute("data-project-id");
                const trigger = card.querySelector("[data-open-project]");
                if (!id) return;
                SoundManager.playClick();
                openProjectModal(id, trigger || card);
            });
        });

        if (!fineHoverQuery.matches || prefersReducedMotion()) return;

        cards.forEach((card) => {
            const glare = card.querySelector(".tilt-glare");
            let rafId = null;
            let rect = null;

            const resetCard = () => {
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
                card.style.transition = "";
                card.style.transform = "";
                if (glare) {
                    glare.style.background =
                        "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.18) 0%, transparent 62%)";
                }
            };

            card.addEventListener("pointerenter", () => {
                if (prefersReducedMotion()) return;
                rect = card.getBoundingClientRect();
                card.style.transition =
                    "border-color 220ms ease-out, box-shadow 220ms ease-out";
            });

            card.addEventListener(
                "pointermove",
                (e) => {
                    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
                    const clientX = e.clientX;
                    const clientY = e.clientY;
                    if (rafId) cancelAnimationFrame(rafId);

                    rafId = requestAnimationFrame(() => {
                        rect = card.getBoundingClientRect();
                        if (!rect.width || !rect.height) {
                            rafId = null;
                            return;
                        }
                        const x = clientX - rect.left;
                        const y = clientY - rect.top;
                        const nx = Math.max(-1, Math.min(1, (x / rect.width) * 2 - 1));
                        const ny = Math.max(-1, Math.min(1, (y / rect.height) * 2 - 1));

                        const rotateX = -ny * 8.5;
                        const rotateY = nx * 8.5;

                        card.style.transform = `perspective(1000px) translateY(-6px) rotateX(${rotateX.toFixed(
                            2
                        )}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

                        if (glare) {
                            const gx = ((x / rect.width) * 100).toFixed(1);
                            const gy = ((y / rect.height) * 100).toFixed(1);
                            glare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(235, 111, 146, 0.22) 0%, rgba(255, 255, 255, 0.14) 24%, transparent 64%)`;
                        }
                        rafId = null;
                    });
                },
                { passive: true }
            );

            card.addEventListener("pointerleave", resetCard);
            card.addEventListener("pointercancel", resetCard);
        });
    };
    initShowcaseTilt();

    // ========================================================================
    // 18. ART GALLERY FILTER, "VOIR PLUS" & LIGHTBOX WITH PREV / NEXT
    // ========================================================================
    const galleryFilterBtns = document.querySelectorAll(
        ".gallery-filters .filter-btn"
    );
    const artGrid = document.getElementById("art-gallery-grid");
    const artCards = Array.from(
        document.querySelectorAll("#art-gallery-grid .gallery-card")
    );
    const galleryMoreContainer = document.getElementById(
        "gallery-more-container"
    );
    const galleryMoreBtn = document.getElementById("gallery-more-btn");
    const galleryMoreCount = document.getElementById("gallery-more-count");

    const GALLERY_VISIBLE_LIMIT = 4;
    let isGalleryExpanded = false;
    let currentGalleryFilter = "all";
    let lastMatchingCount = artCards.length;

    updateGalleryMoreLabel = () => {
        if (!galleryMoreBtn) return;
        const textSpan = galleryMoreBtn.querySelector(".btn-more-text");
        if (textSpan) {
            textSpan.textContent = isGalleryExpanded
                ? t("art_btn_less")
                : t("art_btn_more");
        }
        if (galleryMoreCount) {
            const remaining = Math.max(0, lastMatchingCount - GALLERY_VISIBLE_LIMIT);
            galleryMoreCount.textContent =
                !isGalleryExpanded && remaining > 0 ? `(+${remaining})` : "";
        }
    };

    const updateGalleryItems = () => {
        let matchingCount = 0;

        artCards.forEach((card) => {
            const category = card.getAttribute("data-category");
            const matches =
                currentGalleryFilter === "all" || category === currentGalleryFilter;

            if (!matches) {
                card.classList.add("hidden");
                card.classList.remove("gallery-overflow");
            } else {
                card.classList.remove("hidden");
                matchingCount++;
                if (!isGalleryExpanded && matchingCount > GALLERY_VISIBLE_LIMIT) {
                    card.classList.add("gallery-overflow");
                } else {
                    card.classList.remove("gallery-overflow");
                }
            }
        });

        lastMatchingCount = matchingCount;

        const visibleCount = isGalleryExpanded
            ? matchingCount
            : Math.min(matchingCount, GALLERY_VISIBLE_LIMIT);
        if (artGrid) {
            artGrid.classList.toggle(
                "is-masonry",
                visibleCount > GALLERY_VISIBLE_LIMIT
            );
        }

        if (galleryMoreContainer) {
            galleryMoreContainer.style.display =
                matchingCount > GALLERY_VISIBLE_LIMIT ? "flex" : "none";
        }
        if (galleryMoreBtn) {
            galleryMoreBtn.classList.toggle("expanded", isGalleryExpanded);
            galleryMoreBtn.setAttribute(
                "aria-expanded",
                String(isGalleryExpanded)
            );
        }
        updateGalleryMoreLabel();
        recalcScrollHeight();
    };

    if (galleryMoreBtn) {
        galleryMoreBtn.addEventListener("click", () => {
            SoundManager.playClick();
            isGalleryExpanded = !isGalleryExpanded;
            updateGalleryItems();

            if (!isGalleryExpanded) {
                const artSection = document.getElementById("art");
                if (artSection) {
                    artSection.scrollIntoView({
                        behavior: prefersReducedMotion() ? "auto" : "smooth",
                        block: "start"
                    });
                }
            }
        });
    }

    galleryFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            SoundManager.playClick();
            galleryFilterBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-pressed", String(active));
            });
            currentGalleryFilter = btn.getAttribute("data-filter") || "all";
            isGalleryExpanded = false;
            updateGalleryItems();
        });
    });

    // Lightbox Dialog with Keyboard & Button Navigation
    const imageDialog = document.getElementById("image-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxCounter = document.getElementById("lightbox-counter");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");

    let activeLightboxCards = [];
    let activeLightboxIndex = 0;

    const imageCtrl = bindDialogBasics(imageDialog, () => {
        if (lightboxImg) lightboxImg.removeAttribute("src");
        if (lightboxCaption) lightboxCaption.textContent = "";
    });

    const renderLightboxIndex = (index) => {
        if (activeLightboxCards.length === 0) return;
        activeLightboxIndex =
            (index + activeLightboxCards.length) % activeLightboxCards.length;
        const card = activeLightboxCards[activeLightboxIndex];
        const img = card.querySelector("img");
        const captionAttr =
            currentLang === "en" ? "data-caption-en" : "data-caption-fr";
        const caption =
            card.getAttribute(captionAttr) || (img && img.alt) || "";

        if (lightboxImg && img) {
            lightboxImg.src = img.src;
            lightboxImg.alt = caption;
        }
        if (lightboxCaption) lightboxCaption.textContent = caption;
        if (lightboxCounter) {
            lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxCards.length}`;
        }
    };

    artCards.forEach((card) => {
        card.addEventListener("click", () => {
            SoundManager.playClick();
            activeLightboxCards = artCards.filter(
                (c) => !c.classList.contains("hidden")
            );
            const idx = Math.max(0, activeLightboxCards.indexOf(card));
            renderLightboxIndex(idx);
            imageCtrl.open(card);
        });
    });

    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", () => {
            SoundManager.playClick();
            renderLightboxIndex(activeLightboxIndex - 1);
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener("click", () => {
            SoundManager.playClick();
            renderLightboxIndex(activeLightboxIndex + 1);
        });
    }

    if (imageDialog) {
        imageDialog.addEventListener("keydown", (e) => {
            if (!imageDialog.open) return;
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                renderLightboxIndex(activeLightboxIndex - 1);
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                renderLightboxIndex(activeLightboxIndex + 1);
            }
        });
    }

    // ========================================================================
    // 19. COPY EMAIL (Dual inline SVG cross-fade — zero detached node bug!)
    // ========================================================================
    const copyEmailBtn = document.getElementById("copy-email-btn");
    const copyEmailText = document.getElementById("copy-email-text");
    const copyEmailStatus = document.getElementById("copy-email-status");
    let copyTimer = null;

    if (copyEmailBtn && copyEmailText) {
        copyEmailBtn.addEventListener("click", async () => {
            const email = "romain.chevalier40@gmail.com";
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const tmp = document.createElement("textarea");
                    tmp.value = email;
                    tmp.setAttribute("readonly", "");
                    tmp.style.position = "fixed";
                    tmp.style.opacity = "0";
                    document.body.appendChild(tmp);
                    tmp.select();
                    document.execCommand("copy");
                    document.body.removeChild(tmp);
                }

                SoundManager.playClick();
                copyEmailBtn.classList.add("is-on");
                copyEmailText.textContent = t("copy_email_done");
                if (copyEmailStatus) {
                    copyEmailStatus.textContent = t("copy_email_status");
                }

                clearTimeout(copyTimer);
                copyTimer = setTimeout(() => {
                    copyEmailBtn.classList.remove("is-on");
                    copyEmailText.textContent = t("copy_email_btn");
                    if (copyEmailStatus) copyEmailStatus.textContent = "";
                }, 2400);
            } catch (err) {
                console.error("Clipboard copy failed:", err);
            }
        });
    }

    // Apply saved language, initial gallery limit & URL filter deep-link
    setLanguage(currentLang);
    updateGalleryItems();
    try {
        const techParam = new URLSearchParams(window.location.search).get("tech");
        if (techParam && ["unity", "godot", "python", "unreal"].includes(techParam.toLowerCase())) {
            applyProjectFilter(techParam.toLowerCase(), false);
        }
    } catch (_) {}
});
