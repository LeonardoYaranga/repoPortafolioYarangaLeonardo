/**
 * INFORMACIÓN DETALLADA Y BILINGÜE DE PROYECTOS (ES / EN)
 * Estructura desacoplada y enriquecida con doble perspectiva y retos técnicos.
 */

const projectsData = [
  {
    id: "a-chambear",
    title: "¡A Chambear!",
    category: "game",
    badgeIcon: "fa-solid fa-gamepad",
    badgeLabel: {
      es: "Videojuego / Simulador Económico & Visual Novel",
      en: "Video Game / Economic Sim & Visual Novel",
    },
    tagline: {
      es: "Simulador de gestión financiera y novela visual isekai con minijuegos en Godot 4, con UI diseñada en Krita, bocetado colaborativo en Figma, documentación visual en Obsidian Canvas y gestión ágil con Kanban.",
      en: "Financial management simulator and isekai visual novel with minigames in Godot 4, featuring custom UI art in Krita, collaborative Figma ideation, visual Obsidian Canvas documentation, and Kanban agile workflow.",
    },
    thumbnail: "./images/projects/AChambear/itch_cover.png",
    role: {
      es: "Director de Game Design, Arquitecto de Sistemas Económicos, Programador & UI Artist",
      en: "Lead Game Designer, Economic Systems Architect, Programmer & UI Artist",
    },
    technologies: [
      "Godot Engine 4",
      "GDScript",
      "Dialogic 2",
      "i18n (ES/EN)",
      "Krita (UI & 2D Art)",
      "Obsidian (.canvas GDD)",
      "Figma",
      "Kanban",
      "Git",
    ],
    links: {
      github: "https://github.com/AxelHerrera4/GameJamFinanciero",
      githubPrivate: true, // Cambiar a false cuando el repositorio pase a ser público
      itchio: "https://wyes-lje.itch.io/a-chambear",
    },
    details: {
      summary: {
        es: "Proyecto desarrollado en equipo de 7 integrantes (LLAJP Games) para la Zoud GameLab Financial Literacy (FinLit) Jam 2026 (Noviembre 2026, tema: 'Make FinLit Fun'). Es un simulador de gestión financiera y novela visual isekai de 21 días donde debes sobrevivir trabajando en distintos oficios para pagar cuotas semanales con intereses moratorios y evitar tentaciones. Dirigí el diseño económico y de sistemas, programé el núcleo del juego (`GameManager`, `GameState`, `LocalizationManager` ES/EN, Cartilla Nocturna, Mapa de Despacho, Skills y múltiples minijuegos), diseñé e ilustré las interfaces principales (Daily Ledger, Mapa y HUD) junto con assets de minijuegos en Krita, prototipé ideas iniciales en Figma, estructuré la documentación técnica de forma visual en Obsidian (`.canvas`) y coordiné el flujo ágil del equipo en Kanban.",
        en: "Built with a 7-person multidisciplinary team (LLAJP Games) for Zoud GameLab Financial Literacy (FinLit) Jam 2026 (November 2026, theme: 'Make FinLit Fun'). It is a 21-day isekai financial management simulator and visual novel where players juggle jobs to pay weekly debt installments with compound penalties while avoiding financial temptations. I directed economic and systems design, programmed core architecture (`GameManager`, `GameState`, `LocalizationManager` ES/EN, Daily Ledger, Dispatch Map, Skills, and several minigames), designed and drew the main UI (Daily Ledger, Map, HUD) and minigame assets in Krita, ideated early minigame drafts in Figma, migrated specs into visual Obsidian `.canvas` boards, and coordinated agile delivery via Kanban.",
      },
      mainMedia: {
        type: "image",
        src: "./images/projects/AChambear/map_and_ledger_merged.png",
        caption: {
          es: "Mapa interactivo de oficios con HUD superior y Cartilla Contable Nocturna (Daily Ledger), con UI diseñada en Krita.",
          en: "Interactive job dispatch map with top HUD and Daily Accounting Ledger, featuring custom UI designed in Krita.",
        },
      },
      engineeringPerspective: {
        title: {
          es: "Perspectiva de Ingeniería & Sistemas Económicos",
          en: "Engineering & Economic Systems Perspective",
        },
        icon: "fa-solid fa-code",
        points: [
          {
            title: {
              es: "Motor Económico, `GameState` y Persistencia JSON:",
              en: "Economic Engine, `GameState` & JSON Persistence:",
            },
            desc: {
              es: "Implementación del ciclo de 21 días (3 semanas) con cálculo de saldo proyectado en tiempo real en la Cartilla Nocturna, cobros dominicales con interés compuesto moratorio (+15% y +30%), saturación dinámica por oferta/demanda de oficios y 4 finales financieros según salud, ánimo y solvencia.",
              en: "Built the 21-day (3-week) loop featuring real-time projected balance calculation in the Daily Ledger, Sunday debt collection with compound penalty interest (+15% / +30%), dynamic job market saturation, and 4 endings driven by health, mood, and solvency.",
            },
          },
          {
            title: {
              es: "Localización Bilingüe Integral (`LocalizationManager` ES/EN) & Dialogic 2:",
              en: "Full Bilingual Localization (`LocalizationManager` ES/EN) & Dialogic 2:",
            },
            desc: {
              es: "Arquitectura de internacionalización en tiempo real para menús, HUD, minijuegos y líneas de tiempo de novela visual en Dialogic 2 mediante `DialogicBridge` y guardado automático.",
              en: "Real-time internationalization system spanning menus, HUD, minigames, and Dialogic 2 visual novel timelines via `DialogicBridge` alongside automatic JSON save/load.",
            },
          },
          {
            title: {
              es: "Minijuegos Modulares, Sistema de Skills & Builds de Producción:",
              en: "Modular Minigames, Skills Progression & Production Builds:",
            },
            desc: {
              es: "Programación de minijuegos (Reencarnación, Herrería, Casino y Mercado Negro con eventos de éxito/fracaso diferidos en días), progresión de niveles por oficio que reduce el coste energético, shaders 2D (`legendary_sword_glow.gdshader`) y configuración segura de builds ocultando hacks de debug.",
              en: "Programmed playable minigames (Reincarnation, Blacksmith, Casino, and Black Market with delayed multi-day outcome popups), skill progression reducing energy costs, 2D shaders (`legendary_sword_glow.gdshader`), and clean production builds stripping debug cheats.",
            },
          },
        ],
      },
      gamePerspective: {
        title: {
          es: "Perspectiva de Game Design, Arte UI en Krita & Gestión Ágil",
          en: "Game Design, Krita UI Art & Agile Production Perspective",
        },
        icon: "fa-solid fa-compass-drafting",
        points: [
          {
            title: {
              es: "De Bocetos Rápidos en Figma a Documentación Visual en Obsidian (`.canvas`):",
              en: "From Rapid Figma Ideation to Visual Obsidian (`.canvas`) Documentation:",
            },
            desc: {
              es: "Uso colaborativo de Figma para aterrizar ideas tempranas y fases de los minijuegos, trasladando luego las especificaciones detalladas a más de 18 tableros visuales `.canvas` en Obsidian (`DailyLedger.canvas`, `Debt.canvas`, `DispatchMap.canvas`, `Skills.canvas`, etc.) para lograr mayor claridad que los `.md` planos.",
              en: "Used Figma collaboratively to sketch early minigame concepts and phases, then consolidated detailed system specs and wireframes into 18+ visual Obsidian `.canvas` boards (`DailyLedger.canvas`, `Debt.canvas`, `DispatchMap.canvas`, `Skills.canvas`, etc.) for instant team clarity over plain Markdown.",
            },
          },
          {
            title: {
              es: "Diseño e Ilustración de Interfaces y Assets en Krita:",
              en: "UI Design & Minigame Asset Illustration in Krita:",
            },
            desc: {
              es: "Creación directa en Krita de las pantallas del **Daily Ledger**, **Mapa de Despacho**, **HUD** y diversos assets para los minijuegos, acoplándonos entre programadores para cubrir el arte funcional mientras los ilustradores se enfocaban en personajes y escenarios.",
              en: "Designed and illustrated the **Daily Ledger**, **Dispatch Map**, **HUD**, and minigame sprites directly in Krita—teaming up with fellow programmers on functional assets so lead artists could focus on character portraits and backgrounds.",
            },
          },
          {
            title: {
              es: "Metodología Ágil Kanban & Educación Financiera Lúdica:",
              en: "Kanban Agile Workflow & Playful Financial Literacy:",
            },
            desc: {
              es: "Coordinación de entregables entre 7 integrantes mediante tablero Kanban y traducción de conceptos financieros (presupuesto, sesgo del presente, interés compuesto) en decisiones con humor isekai.",
              en: "Coordinated deliverables across 7 team members using a Kanban board while translating real financial concepts (budgeting, present bias, compound interest) into humorous isekai choices.",
            },
          },
        ],
      },
      challengesAndLearnings: [
        {
          challenge: {
            es: "Mantener alineado a un equipo de 7 personas (programación, diseño, arte y audio) con sistemas económicos interconectados en los tiempos ajustados de una Game Jam.",
            en: "Keeping a 7-person multidisciplinary team (engineering, design, art, audio) aligned around interconnected economic systems under tight Game Jam deadlines.",
          },
          learning: {
            es: "Combinar bocetos rápidos en Figma con documentación modular visual en Obsidian `.canvas` y seguimiento en Kanban redujo drásticamente las dudas entre áreas y aceleró la integración.",
            en: "Pairing rapid Figma sketches with modular visual Obsidian `.canvas` boards and a Kanban tracker eliminated cross-discipline ambiguity and sped up feature integration.",
          },
        },
        {
          challenge: {
            es: "Cubrir la gran demanda de interfaces y sprites para 6 minijuegos sin saturar a los artistas principales de personajes y fondos.",
            en: "Meeting the heavy UI and sprite demand across 6 minigames without bottlenecking lead character and environment artists.",
          },
          learning: {
            es: "Asumir desde programación la creación en Krita del Daily Ledger, Mapa, HUD y assets de minijuegos, logrando una estética coherente y entregas paralelas sin bloqueos.",
            en: "Stepping in with Krita to craft the Daily Ledger, Map, HUD, and minigame assets alongside fellow programmers, keeping production parallel and visually cohesive.",
          },
        },
      ],
      gallery: [
        {
          src: "./images/projects/AChambear/boards/figma_board.png",
          caption: {
            es: "1. Ideación General en Figma: Tablero colaborativo inicial con propuestas conceptuales, flujo general y bocetos rápidos de minijuegos.",
            en: "1. General Figma Ideation: Collaborative board with early game concepts, core flow, and rapid minigame sketches.",
          },
        },
        {
          src: "./images/projects/AChambear/boards/MiniGDDAChambear.png",
          caption: {
            es: "2. MiniGDD Master HUB en Obsidian (.canvas): Arquitectura documental visual que articula pilares, core loop de 21 días, alcance y sistemas.",
            en: "2. MiniGDD Master HUB in Obsidian (.canvas): Visual documentation architecture linking design pillars, 21-day core loop, scope, and systems.",
          },
        },
        {
          src: "./images/projects/AChambear/boards/AchambearHUDWireframe.png",
          caption: {
            es: "3. Wireframe en Obsidian (.canvas) — HUD Superior: Especificación de expresiones chibi reactivas al ánimo, barras de recursos y reloj de fases.",
            en: "3. Obsidian (.canvas) Wireframe — Top HUD: Specification of mood-reactive chibi expressions, resource bars, and daily phase clock.",
          },
        },
        {
          src: "./images/projects/AChambear/boards/obsidian_canvas_daily_ledger.png",
          caption: {
            es: "4. Wireframe en Obsidian (.canvas) — Cartilla Nocturna: Diseño en capas y texturas base en Krita para el balance de ingresos, gastos y deuda.",
            en: "4. Obsidian (.canvas) Wireframe — Daily Ledger: Layered UI specification and Krita base textures for nightly income, expense, and debt balancing.",
          },
        },
        {
          src: "./images/projects/AChambear/boards/obsidian_canvas_dispatch_map.png",
          caption: {
            es: "5. Wireframe en Obsidian (.canvas) — Mapa de Despacho: Estructura de tarjetas Polaroid por oficio, pop-up de oferta/saturación y navegación.",
            en: "5. Obsidian (.canvas) Wireframe — Dispatch Map: Polaroid job cards layout, wage/saturation popup specification, and turn navigation.",
          },
        },
        {
          src: "./images/projects/AChambear/boards/kanban_board.png",
          caption: {
            es: "6. Gestión Ágil con Kanban: Tablero del equipo (LLAJP Games) organizando roadmap de milestones, tareas en progreso y más de 40 entregables completados.",
            en: "6. Agile Kanban Management: Team board (LLAJP Games) tracking milestone roadmaps, active work-in-progress, and 40+ completed deliverables.",
          },
        },
        {
          src: "./images/projects/AChambear/all_minigames_merged.png",
          caption: {
            es: "7. Resultado en el Juego — Minijuegos de Oficios y Tentaciones: Construcción, Tala, Pesca, Casino y Herrería en ejecución.",
            en: "7. In-Game Result — Job & Temptation Minigames: Construction, Logging, Fishing, Casino, and Blacksmithing in action.",
          },
        },
        {
          src: "./images/projects/AChambear/characters_toguether_v2.png",
          caption: {
            es: "8. Resultado en el Juego — Elenco de Personajes: Diseño conceptual y retratos integrados en los diálogos bilingües con Dialogic 2.",
            en: "8. In-Game Result — Character Roster: Concept art and character portraits integrated into bilingual Dialogic 2 visual novel timelines.",
          },
        },
      ],
    },
  },
  {
    id: "i-am",
    title: "I am...?",
    category: "game",
    badgeIcon: "fa-solid fa-gamepad",
    badgeLabel: {
      es: "Videojuego / Sigilo 2D & Suspenso Psicológico",
      en: "Video Game / 2D Stealth & Psychological Thriller",
    },
    tagline: {
      es: "Juego de sigilo cenital 2D y puzles psicológicos en Godot 4 sobre un paciente amnésico en bucle temporal, estructurado con documentación visual en Obsidian Canvas y metodología ágil Kanban.",
      en: "2D top-down stealth and psychological puzzle game in Godot 4 about an amnesiac patient in a time loop, structured with visual Obsidian Canvas documentation and Kanban agile workflow.",
    },
    thumbnail: "./images/projects/IAm/itch_cover.png",
    role: {
      es: "Diseñador de Sistemas, Programador Principal de Gameplay & Arquitecto de Documentación",
      en: "Systems Designer, Lead Gameplay Programmer & Documentation Architect",
    },
    technologies: [
      "Godot Engine 4",
      "GDScript",
      "Dialogic 2",
      "Navigation2D & Stealth AI",
      "Obsidian (.canvas GDD)",
      "Kanban",
      "Git",
    ],
    links: {
      github:
        "https://github.com/AxelHerrera4/GAMEJAM_SANDA_2026_GRUPO_LAMDA_GAMES",
      itchio: "https://delios1104.itch.io/i-am",
    },
    details: {
      summary: {
        es: "Proyecto desarrollado junto a Grupo Lamda Games para la Game Jam SANDA 2026 (Agosto 2026, tema: 'Fragmentos'). Eres el Paciente 6174, un amnésico atrapado en un asilo que debe infiltrarse burlando guardias letales, hackear terminales en tiempo real y recuperar fragmentos de memoria (`hack`, `attack`, `camouflage`) a lo largo de 3 bucles de conciencia. Construí la arquitectura base (`GameManager`, `SignalHub`, `FragmentManager`), la IA de patrullaje y combate de guardias (`PatrolGuard` y `PistolGuard`), el controlador del jugador con estamina y `AnimationTree`, la integración narrativa dinámica por bucle en Dialogic 2 y transformé el GDD a un formato visual modular en Obsidian (`.canvas`) gestionado mediante tablero Kanban.",
        en: "Developed with Grupo Lamda Games for Game Jam SANDA 2026 (August 2026, theme: 'Fragments'). You play as Patient 6174, an amnesiac trapped in an asylum who must sneak past lethal guards, hack real-time consoles, and recover memory fragments (`hack`, `attack`, `camouflage`) across 3 awareness loops. I built the core architecture (`GameManager`, `SignalHub`, `FragmentManager`), guard patrol & combat AI (`PatrolGuard` and `PistolGuard`), player controller with stamina and `AnimationTree`, loop-aware narrative integration in Dialogic 2, and transformed the GDD into visual Obsidian `.canvas` boards tracked under a Kanban workflow.",
      },
      mainMedia: {
        type: "image",
        src: "./images/projects/IAm/MainMenu2.png",
        caption: {
          es: "Pantalla principal y atmósfera psicológica de I am...?",
          en: "Main title screen and psychological atmosphere of I am...?",
        },
      },
      engineeringPerspective: {
        title: {
          es: "Perspectiva de Ingeniería & Sistemas",
          en: "Engineering & Systems Perspective",
        },
        icon: "fa-solid fa-code",
        points: [
          {
            title: {
              es: "Arquitectura de Eventos (`SignalHub`) y Progresión por Bucles (`FragmentManager`):",
              en: "Event Bus (`SignalHub`) & Loop Progression (`FragmentManager`):",
            },
            desc: {
              es: "Desacoplamiento entre escenas de juego, HUD y cinemáticas de ruptura (*Shatter*), controlando la apertura progresiva de zonas y carga de diálogos condicionales en Dialogic 2 según la iteración del bucle (`1th_time`, `2th_time`, `3th_time`).",
              en: "Decoupled gameplay scenes, HUD alerts, and *Shatter* memory cutscenes via a central event bus, gating level progression and loading loop-specific Dialogic 2 timelines (`1th_time` through `3th_time`).",
            },
          },
          {
            title: {
              es: "Jerarquía de IA Enemiga (`PatrolGuard` / `PistolGuard`) & Navigation2D:",
              en: "Enemy AI Hierarchy (`PatrolGuard` / `PistolGuard`) & Navigation2D:",
            },
            desc: {
              es: "Sistema de patrullaje sobre `NavigationRegion2D`, detección por conos de visión con transición a persecución y herencia orientada a objetos para diferenciar guardias cuerpo a cuerpo de guardias armados con instancia de proyectiles (`Bullet`) y knockback.",
              en: "Autonomous patrol over `NavigationRegion2D`, vision-cone detection with pursuit states, and OOP inheritance separating melee guards from ranged `PistolGuard` units firing `Bullet` projectiles with knockback.",
            },
          },
          {
            title: {
              es: "Controlador del Jugador, `AnimationTree` y Renderizado `Y-Sort`:",
              en: "Player Controller, `AnimationTree` & `Y-Sort` Rendering:",
            },
            desc: {
              es: "Gestión de salud, barra de estamina reactiva, animaciones direccionales mediante `AnimationNodeBlendSpace2D`, ordenamiento de profundidad dinámico con `y_sort_enabled`, ocultamiento inteligente de salas (`show_room.gd`) y empaquetado para Web, Linux y Windows.",
              en: "Implemented health and reactive stamina management, 4-way `AnimationNodeBlendSpace2D` transitions, `y_sort_enabled` depth sorting, dynamic room culling (`show_room.gd`), and cross-platform Web, Linux, and Windows exports.",
            },
          },
        ],
      },
      gamePerspective: {
        title: {
          es: "Perspectiva de Game Design, Documentación Visual & Gestión Ágil",
          en: "Game Design, Visual Documentation & Agile Management Perspective",
        },
        icon: "fa-solid fa-sitemap",
        points: [
          {
            title: {
              es: "Arquitectura Documental Visual en Obsidian (`.canvas`):",
              en: "Visual Documentation Architecture in Obsidian (`.canvas`):",
            },
            desc: {
              es: "Conversión del MiniGDD tradicional en una red modular de lienzos visuales (`MiniGDD.canvas`, `Scope.canvas`, `StealthAndVision.canvas`, `FragmentsSystem.canvas`, wireframes y arcos narrativos), permitiendo consultar flujos de sigilo y mecánicas de un vistazo.",
              en: "Transformed a traditional text GDD into an interconnected network of Obsidian `.canvas` boards (`MiniGDD.canvas`, `Scope.canvas`, `StealthAndVision.canvas`, `FragmentsSystem.canvas`, wireframes, and narrative arcs) for instant visual reference.",
            },
          },
          {
            title: {
              es: "Metodología Ágil con Tablero Kanban & Control de Alcance:",
              en: "Kanban Agile Methodology & Scope Management:",
            },
            desc: {
              es: "Planificación del proyecto en 3 horizontes de alcance (*Mínimo, Ideal, Post-Jam*) y seguimiento visual de tareas en Kanban para garantizar un bucle jugable sólido desde las primeras versiones.",
              en: "Structured scope across 3 production tiers (*Minimum, Ideal, Post-Jam*) paired with a Kanban board to track tasks and keep every incremental build playable.",
            },
          },
          {
            title: {
              es: "Diseño de Sigilo Táctico y Narrativa Ambiental:",
              en: "Tactical Stealth Design & Environmental Storytelling:",
            },
            desc: {
              es: "Equilibrio entre patrullas con conos de visión letales, vulnerabilidad por la espalda, minijuegos de hackeo en tiempo real sin pausar la tensión del pasillo y pistas narrativas progresivas en notas y fotografías.",
              en: "Balanced lethal guard vision cones against backstab vulnerability, real-time hacking minigames that preserve corridor tension, and progressive environmental clues.",
            },
          },
        ],
      },
      challengesAndLearnings: [
        {
          challenge: {
            es: "Evitar que la documentación del diseño quedara desactualizada o resultara densa de leer durante el ritmo acelerado de la Game Jam.",
            en: "Preventing design documentation from becoming outdated or too dense to read amid a fast-paced Game Jam.",
          },
          learning: {
            es: "Migrar los documentos `.md` a un HUB visual interactivo en Obsidian `.canvas` articulado con tarjetas Kanban, facilitando la alineación rápida entre programación, diseño de niveles y narrativa.",
            en: "Migrated text-heavy `.md` specs into a visual Obsidian `.canvas` HUB paired with a Kanban board, accelerating alignment across gameplay coding, level layout, and narrative.",
          },
        },
        {
          challenge: {
            es: "Coordinar capas físicas, ordenamiento visual (`Y-Sort`) en pasillos oscuros y el bloqueo de controles cuando se activan diálogos o minijuegos.",
            en: "Coordinating physics layers, `Y-Sort` depth ordering near upper walls, and clean input locking across Dialogic timelines and live minigames.",
          },
          learning: {
            es: "Centralizar los tilesets en grilla de 64x64, gestionar dinámicamente colisiones por sala en `show_room.gd` y conectar señales de Dialogic al controlador del jugador.",
            en: "Standardized tilesets to 64x64, managed per-room physics layer visibility in `show_room.gd`, and hooked Dialogic signals directly into player input gating.",
          },
        },
      ],
      gallery: [
        {
          src: "./images/projects/IAm/boards/obsidian_canvas_board.png",
          caption: {
            es: "1. MiniGDD Master HUB en Obsidian (.canvas): Arquitectura visual del diseño conectando los 3 bucles de conciencia, sistemas de sigilo, minijuegos y wireframes.",
            en: "1. MiniGDD Master HUB in Obsidian (.canvas): Visual design architecture linking the 3 awareness loops, stealth systems, minigames, and UI wireframes.",
          },
        },
        {
          src: "./images/projects/IAm/boards/kanban_board.png",
          caption: {
            es: "2. Gestión Ágil con Kanban: Tablero del equipo (Grupo Lamda Games) estructurado por hitos (M1–M4) y columnas de Game Design, Narrativa, Programación y Arte.",
            en: "2. Agile Kanban Management: Team board (Grupo Lamda Games) organized by milestones (M1–M4) across Game Design, Narrative, Programming, and Art.",
          },
        },
        {
          src: "./images/projects/IAm/gameplay_1.png",
          caption: {
            es: "3. Inicio del Bucle en Celda: Inspección narrativa de la fotografía de la mujer, HUD de salud/estamina y contador de fragmentos.",
            en: "3. Cell Loop Awakening: Narrative clue inspection of the woman's photograph alongside health/stamina HUD and fragment counter.",
          },
        },
        {
          src: "./images/projects/IAm/gameplay_4.png",
          caption: {
            es: "4. Hackeo de Cerradura Electrónica: Minijuego de conexión de circuitos integrado en tiempo real para escapar de la celda y abrir puertas.",
            en: "4. Electronic Lock Hacking: Real-time circuit-wiring minigame integrated into gameplay to unlock cell and corridor doors.",
          },
        },
        {
          src: "./images/projects/IAm/gameplay_3.png",
          caption: {
            es: "5. Infiltración y Sigilo Cenital 2D: Patrullaje de guardias sobre NavigationRegion2D con conos de visión dinámicos en los pasillos.",
            en: "5. 2D Top-Down Stealth Infiltration: Autonomous guard patrol over NavigationRegion2D featuring dynamic flashlight vision cones.",
          },
        },
        {
          src: "./images/projects/IAm/gameplay_2.png",
          caption: {
            es: "6. Terminales de Oficina y Precisión: Minijuego de sincronización en consolas de seguridad para recuperar fragmentos de memoria.",
            en: "6. Office Terminals & Precision Hacking: Timing-bar minigame on security consoles to unlock repressed memory fragments.",
          },
        },
        {
          src: "./images/projects/IAm/extra/Newspaper.png",
          caption: {
            es: "7. Clímax y Revelación Narrativa: Recorte de periódico de la cinemática final que descubre la tragedia detrás de la fotografía.",
            en: "7. Narrative Climax & Revelation: Final cutscene newspaper clipping uncovering the tragedy behind the photograph.",
          },
        },
      ],
    },
  },
  {
    id: "beyond-the-screen",
    title: "Beyond the Screen",
    category: "game",
    badgeIcon: "fa-solid fa-gamepad",
    badgeLabel: {
      es: "Videojuego / Acción 2D",
      en: "Video Game / 2D Action",
    },
    tagline: {
      es: "Juego de acción y aventura 2D en Godot 4 con FSM para IA compleja de jefes, herramientas modulares y narrativa ramificada.",
      en: "2D action-adventure game in Godot 4 featuring modular FSM architecture for complex boss AI, level tooling, and branching narrative.",
    },
    thumbnail: "./images/projects/MainScreenBeyondTheScreen.png",
    role: {
      es: "Desarrollador de Gameplay, Sistemas y Herramientas Base",
      en: "Gameplay, Systems & Core Tools Developer",
    },
    technologies: [
      "Godot Engine 4",
      "GDScript",
      "Finite State Machines (FSM)",
      "Dialogue Manager",
      "JSON Save System",
      "Aseprite",
      "Git",
    ],
    links: {
      github: "https://github.com/LeonardoYaranga/Beyond_The_Screen/tree/main",
      itchio: "https://wyes-lje.itch.io/beyond-the-screen",
    },
    details: {
      summary: {
        es: "Proyecto universitario (Mayo 2025). Videojuego 2D de acción y aventura con combate táctico y narrativa ramificada. Como Gameplay & Tools Developer, diseñé e implementé la arquitectura modular de personajes y enemigos como clase base para que los demás desarrolladores del equipo pudieran instanciar y crear nuevos tipos de enemigos de forma consistente. También centralicé el sistema de salas conectadas por puertas mediante portales y gestioné la integración narrativa mediante diálogos y persistencia.",
        en: "University project (May 2025). 2D action-adventure game with tactical combat and branching storytelling. As Gameplay & Tools Developer, I designed and built the modular base class architecture for characters and enemies, enabling teammates to instantiate consistent enemy archetypes. I also centralized the interconnected room streaming system with portals and integrated branching dialogue state management with asynchronous JSON persistence.",
      },
      mainMedia: {
        type: "image",
        src: "./images/projects/MainScreenBeyondTheScreen.png",
        caption: {
          es: "Pantalla principal y ambientación de Beyond the Screen",
          en: "Main title screen and atmospheric setting of Beyond the Screen",
        },
      },
      engineeringPerspective: {
        title: {
          es: "Perspectiva de Ingeniería & Herramientas",
          en: "Engineering & Tooling Perspective",
        },
        icon: "fa-solid fa-code",
        points: [
          {
            title: {
              es: "Arquitectura Base de FSM (Finite State Machine):",
              en: "Core FSM Architecture (Finite State Machine):",
            },
            desc: {
              es: "Creación de un nodo desacoplado y reutilizable (`FSM.gd`) con control de ciclo de vida (`_state_logic`, `_get_transition`, `_enter_state`, `_exit_state`), sincronizado con el `AnimationPlayer` para gestionar el jugador, NPCs y enemigos.",
              en: "Developed a decoupled, reusable lifecycle node (`FSM.gd`) with strict state transitions synchronized with `AnimationPlayer` to manage Player, NPCs, and enemies.",
            },
          },
          {
            title: {
              es: "IA del Boss Final y Múltiples Patrones de Ataque:",
              en: "Final Boss AI & Multi-Phase Attack Patterns:",
            },
            desc: {
              es: "Implementación del comportamiento más complejo del juego, orquestando múltiples fases, ataques secuenciales, transiciones de animación y ventanas de vulnerabilidad calculadas en el bucle de físicas.",
              en: "Engineered complex boss behaviors orchestrating multi-phase sequences, animation telegraphs, dynamic attack patterns, and vulnerability windows within the physics loop.",
            },
          },
          {
            title: {
              es: "Herramientas de Mapas y Salas Interconectadas:",
              en: "Level Tooling & Interconnected Rooms:",
            },
            desc: {
              es: "Diseño y centralización de la arquitectura de niveles conectada por puertas y transiciones de escena (`VideoSceneTransistor`), permitiendo a los compañeros de equipo construir nuevos mapas sin conflictos de dependencias.",
              en: "Centralized the level streaming architecture connected via portals and scene transitions (`VideoSceneTransistor`), enabling teammates to build maps without dependency collisions.",
            },
          },
          {
            title: {
              es: "GameManager Singleton & Persistencia JSON:",
              en: "GameManager Singleton & JSON Persistence:",
            },
            desc: {
              es: "Gestor global (`Autoload`) que almacena el historial de salas visitadas, contador de muertes y banderas narrativas (misiones de la doncella, herrero y el WarHammer) con guardado y carga asíncrona en `user://game_save.json`.",
              en: "Global Autoload manager handling visited room flags, death counters, and quest states (Maiden, Blacksmith, WarHammer quests) with async JSON serialization.",
            },
          },
        ],
      },
      gamePerspective: {
        title: {
          es: "Perspectiva de Game Design & Narrativa",
          en: "Game Design & Narrative Perspective",
        },
        icon: "fa-solid fa-gamepad",
        points: [
          {
            title: {
              es: "Diseño de Combate y Variedad de Ataques:",
              en: "Combat Design & Weapon Variety:",
            },
            desc: {
              es: "Creación de mecánicas de combate reactivas con cajas de daño (`Hitbox` y `Hurtbox`), combinando armas ligeras con armas pesadas desbloqueables (`WarHammer`).",
              en: "Designed responsive combat mechanics using precise Hitbox/Hurtbox detection, pairing agile light attacks with high-impact heavy weapons (`WarHammer`).",
            },
          },
          {
            title: {
              es: "Narrativa Ramificada con Dialogue Manager:",
              en: "Branching Narrative with Dialogue Manager:",
            },
            desc: {
              es: "Integración del addon `dialogue_manager` para coordinar árboles de diálogo con toma de decisiones que alteran la relación con los personajes y el progreso del jugador.",
              en: "Integrated `dialogue_manager` addon for branching conversation trees where player choices directly alter quest outcomes and NPC dispositions.",
            },
          },
          {
            title: {
              es: "Cinemáticas y Transiciones de Escena:",
              en: "Cinematic Pacing & Scene Transitions:",
            },
            desc: {
              es: "Implementación de transiciones cinemáticas fluidas entre la exploración del pueblo, la caverna y la arena del jefe final para mantener la inmersión.",
              en: "Created seamless cutscenes and environment transitions between town exploration, underground caverns, and the climactic boss arena.",
            },
          },
        ],
      },
      challengesAndLearnings: [
        {
          challenge: {
            es: "La complejidad temporal y lógica al coordinar el gran número de animaciones, estados de ataque y transiciones del Boss final.",
            en: "Temporal and logical complexity when orchestrating numerous animations, attack states, and transitions for the final boss.",
          },
          learning: {
            es: "Uso de una FSM jerárquica desacoplada que valida transiciones de estado estrictas y activa las áreas de daño únicamente en los frames clave de la animación, evitando estados inválidos o bugs de impacto fantasma.",
            en: "Implemented a decoupled hierarchical FSM that validates strict state transitions and activates hitboxes exclusively during key animation frames, eliminating ghost hits.",
          },
        },
        {
          challenge: {
            es: "Conectar la toma de decisiones en los árboles de diálogo con el estado global del juego y los mapas sin acoplar fuertemente los scripts.",
            en: "Bridging branching dialogue choices with global save state and level triggers without tight script coupling.",
          },
          learning: {
            es: "Uso de señales (`Signals`) y un `GameManager` centralizado que actúa como fuente única de verdad para las variables de misiones y salas exploradas.",
            en: "Leveraged Godot Signals and a centralized `GameManager` acting as the single source of truth for quest variables and explored territories.",
          },
        },
      ],
      gallery: [
        {
          src: "./images/projects/BeyondTheScreen/BossFight.gif",
          caption: {
            es: "Combate contra el Boss Final y patrones de ataque coordinados por FSM.",
            en: "Final Boss battle showcasing FSM-driven attack sequences and telegraphs.",
          },
        },
        {
          src: "./images/projects/BeyondTheScreen/TownInteraction.gif",
          caption: {
            es: "Interacción con NPCs y toma de decisiones en diálogos con Dialogue Manager.",
            en: "NPC interaction and choice-driven branching dialogues.",
          },
        },
        {
          src: "./images/projects/BeyondTheScreen/Cavern.gif",
          caption: {
            es: "Conexión de salas, portales y ambientación de niveles (Escenario Caverna).",
            en: "Interconnected room streaming and atmospheric environmental design.",
          },
        },
        {
          src: "./images/projects/BeyondTheScreen/CharacterTransition.gif",
          caption: {
            es: "Transiciones cinemáticas y cambio de estados entre exploración y escenas.",
            en: "Cinematic scene transitions and gameplay state shifts.",
          },
        },
      ],
    },
  },
  {
    id: "uncooked-dish-or-die",
    title: "Uncooked: Dish or Die",
    category: "game",
    badgeIcon: "fa-solid fa-gamepad",
    badgeLabel: {
      es: "Videojuego / Roguelike de Acción 2D",
      en: "Video Game / 2D Action Roguelike",
    },
    tagline: {
      es: "Roguelike y beat 'em up en Unity para la Takernal Game Jam 2026, con mecánicas de delivery, ScriptableObjects, spawn por oleadas y selección dinámica de ingredientes.",
      en: "Action roguelike & beat 'em up built in Unity for Takernal Game Jam 2026, featuring order delivery mechanics, ScriptableObjects, wave spawners, and interactive UI.",
    },
    thumbnail: "./images/projects/UncookedDishOrDie/fondotomate.jpg",
    role: {
      es: "Diseñador y Desarrollador de Sistemas & UI",
      en: "Systems & UI Designer and Developer",
    },
    technologies: [
      "Unity",
      "C#",
      "ScriptableObjects",
      "Prefabs & Spawners",
      "Unity UI (Canvas)",
      "Drag & Drop",
      "Git",
    ],
    links: {
      github: "https://github.com/SandroCJ210/Takernal-GameJam",
      itchio: "https://sandrocj210.itch.io/uncooked-dish-or-die",
    },
    details: {
      summary: {
        es: "Proyecto desarrollado en equipo para la Takernal Game Jam 2026 (Agosto 2026). Uncooked: Dish or Die es un roguelike y beat 'em up donde encarnas a ingredientes que se combinan para preparar platillos mientras combaten hordas de enemigos. Como diseñador y desarrollador de sistemas con UI, diseñé y programé la arquitectura central del sistema de Delivery y Clientes, el bucle de riesgo/recompensa con penalizaciones y mejoras de estadísticas, los spawners de enemigos por oleadas y la interfaz interactiva basada en prefabs y ScriptableObjects.",
        en: "Team project developed for Takernal Game Jam 2026 (August 2026). Uncooked: Dish or Die is a culinary action roguelike where you play as sentient ingredients battling enemy hordes to deliver gourmet dishes. As Systems & UI Developer, I architected the core Customer Delivery loop, the risk/reward penalty and stat upgrade system, modular wave spawners, and the drag-and-drop recipe interaction UI.",
      },
      mainMedia: {
        type: "image",
        src: "./images/projects/UncookedDishOrDie/fondotomate.jpg",
        caption: {
          es: "Portada y concepto principal de Uncooked: Dish or Die",
          en: "Main cover and visual concept of Uncooked: Dish or Die",
        },
      },
      engineeringPerspective: {
        title: {
          es: "Perspectiva de Ingeniería & Sistemas",
          en: "Engineering & Systems Perspective",
        },
        icon: "fa-solid fa-code",
        points: [
          {
            title: {
              es: "Arquitectura Data-Driven con ScriptableObjects:",
              en: "Data-Driven Architecture with ScriptableObjects:",
            },
            desc: {
              es: "Estructuración de datos de clientes (`CustomerData`), pedidos y penalizaciones (`PunishmentData`) en ScriptableObjects desacoplados del código fuente, facilitando balancear tiempos de espera, recetas y castigos sin recompilar.",
              en: "Structured customer profiles (`CustomerData`), orders, and punishments (`PunishmentData`) into modular ScriptableObjects, allowing rapid gameplay balancing without recompilation.",
            },
          },
          {
            title: {
              es: "Controlador Central de Delivery y Lógica de Pedidos:",
              en: "Central Delivery Controller & Order Logic:",
            },
            desc: {
              es: "Programación de un gestor de estados para entregas (`DeliveryController`), validando ingredientes arrastrados por el jugador, temporizadores de satisfacción del cliente y disparadores de penalización al expirar el tiempo.",
              en: "Developed a centralized delivery state machine validating player drag-and-drop recipe combinations, satisfaction countdown timers, and penalty triggers upon timeout.",
            },
          },
          {
            title: {
              es: "Spawners Modulares por Oleadas y Clientes:",
              en: "Modular Wave & Customer Spawners:",
            },
            desc: {
              es: "Diseño de generadores basados en Prefabs configurables para spawnear oleadas progresivas de enemigos y clientes en la barra de atención según la dificultad de la ronda.",
              en: "Engineered Prefab-based configurable spawners handling scaling enemy wave counts and customer counter arrivals tied to round progression.",
            },
          },
          {
            title: {
              es: "Sistema de Mejoras y Penalizaciones Dinámicas (UpgradeManager):",
              en: "Dynamic Upgrade & Penalty System (UpgradeManager):",
            },
            desc: {
              es: "Lógica modular para aplicar buffs y debuffs instantáneos sobre las estadísticas del jugador (velocidad, daño, enfriamiento) al completar o fallar órdenes de delivery.",
              en: "Created real-time stat modifier logic (speed, attack power, cooldowns) applying buffs and debuffs based on successful deliveries or failed customer orders.",
            },
          },
        ],
      },
      gamePerspective: {
        title: {
          es: "Perspectiva de Game Design & UX de Interfaz",
          en: "Game Design & Interface UX Perspective",
        },
        icon: "fa-solid fa-gamepad",
        points: [
          {
            title: {
              es: "Diseño del Bucle de Riesgo/Recompensa en Delivery:",
              en: "Risk/Reward Delivery Loop Design:",
            },
            desc: {
              es: "Conceptualización de la mecánica de servicio bajo presión: ignorar a los clientes causa penalizaciones acumulativas, obligando a alternar entre combate cuerpo a cuerpo y preparación de comida.",
              en: "Designed high-stakes time-management tension where neglecting customer timers inflicts severe stat debuffs, forcing constant shifts between combat and cooking.",
            },
          },
          {
            title: {
              es: "HUD Interactivo y Selección Dinámica de Ingredientes:",
              en: "Interactive HUD & Dynamic Ingredient Selection:",
            },
            desc: {
              es: "Diseño de la interfaz visual de pedidos con indicadores de urgencia visual, paneles de selección de ingredientes y slots de entrega accesibles con mínima fricción.",
              en: "Crafted an intuitive order HUD with urgency color codes, ingredient selection trays, and responsive drop zones optimized for fast-paced gameplay.",
            },
          },
          {
            title: {
              es: "Feedback Visual y Animaciones de UI en Loop:",
              en: "Visual Polish & UI Animation Loops:",
            },
            desc: {
              es: "Implementación de animaciones cíclicas de sprites en UI (`UISpriteAnimationLoop`) para dar vida a los avatares de clientes, reacciones de éxito y alertas de peligro.",
              en: "Implemented frame-based sprite animation loops (`UISpriteAnimationLoop`) to bring customer portraits, delivery reactions, and danger alerts to life.",
            },
          },
        ],
      },
      challengesAndLearnings: [
        {
          challenge: {
            es: "Gestionar el flujo de delivery sin que la interacción con la UI interfiriera con los controles de combate durante las oleadas intensas.",
            en: "Balancing UI interaction for cooking orders without disrupting real-time action combat controls during intense enemy waves.",
          },
          learning: {
            es: "Desacoplar los eventos de UI mediante controladores de entrada context-aware y zonas interactivas claras con retroalimentación visual inmediata.",
            en: "Decoupled UI drag-and-drop inputs through context-aware event handlers and clear drop target highlights with immediate sound and visual cues.",
          },
        },
        {
          challenge: {
            es: "Mantener la escalabilidad del código bajo la fuerte restricción de tiempo de una Game Jam de 10 días.",
            en: "Maintaining clean modular code architecture under the tight 10-day Game Jam time constraint.",
          },
          learning: {
            es: "El uso de ScriptableObjects y componentes reutilizables permitió al equipo iterar sobre nuevos platillos y enemigos sin tocar la lógica central.",
            en: "Adopting ScriptableObjects and component-based prefabs allowed the entire team to balance recipes and enemies without breaking core game loops.",
          },
        },
      ],
      gallery: [
        {
          src: "./images/projects/UncookedDishOrDie/customersHUD.png",
          caption: {
            es: "Interfaz de clientes, barra de satisfacción y sistema de pedidos.",
            en: "Customer order HUD with satisfaction timers and recipe requirements.",
          },
        },
        {
          src: "./images/projects/UncookedDishOrDie/delivery.png",
          caption: {
            es: "Mecánica de preparación y entrega de platillos en el mostrador.",
            en: "Cooking and dish delivery interaction at the kitchen counter.",
          },
        },
        {
          src: "./images/projects/UncookedDishOrDie/ingSelection.png",
          caption: {
            es: "Panel interactivo de selección y combinación de ingredientes.",
            en: "Interactive ingredient selection and crafting interface.",
          },
        },
        {
          src: "./images/projects/UncookedDishOrDie/howtoplay.gif",
          caption: {
            es: "Tutorial animado del bucle de juego: combate, cocina y delivery.",
            en: "Animated gameplay tutorial demonstrating the combat, cooking, and delivery loop.",
          },
        },
      ],
    },
  },
  {
    id: "ai-companion-adk",
    title: "AI Companion",
    category: "software",
    badgeIcon: "fa-solid fa-robot",
    badgeLabel: {
      es: "Software / Agente Virtual & Game NPC AI",
      en: "Software / Virtual Agent & Game NPC AI",
    },
    tagline: {
      es: "Compañero virtual inteligente con Google ADK y Gemini, diseñado como prototipo de NPC conversacional para videojuegos con Function Calling para cambio dinámico de emociones y animación lip-sync 2D.",
      en: "Smart virtual companion built with Google ADK and Gemini, designed as a conversational NPC prototype for games featuring Function Calling for dynamic emotion switching and 2D lip-sync animation.",
    },
    thumbnail: "./images/projects/ADKCompanion/happy_closed.png",
    role: {
      es: "Diseñador de Arquitectura de IA & Desarrollador Fullstack",
      en: "AI Architecture Designer & Fullstack Developer",
    },
    technologies: [
      "Google ADK",
      "Gemini 3.1 Flash Lite",
      "Python / Flask",
      "Function Calling",
      "Edge TTS",
      "Game AI / Smart NPCs",
      "JavaScript",
      "Git",
    ],
    links: {
      github: "https://github.com/LeonardoYaranga/ADKCompanion",
    },
    details: {
      summary: {
        es: "Prototipo de compañero virtual y arquitectura de NPC inteligente para videojuegos desarrollado con Google ADK (Agent Development Kit), Gemini y Flask. Sustituye los árboles de diálogo estáticos tradicionales mediante interacción contextual abierta, donde el modelo de lenguaje decide en tiempo real las respuestas y ejecuta Function Calling local (set_emotion) para alternar dinámicamente entre expresiones faciales (feliz, enojado, avergonzado, intrigado, etc.) y coordinar la animación 2D de apertura/cierre de boca al reproducir voz sintetizada con Edge TTS.",
        en: "Virtual companion prototype and intelligent game NPC architecture built with Google ADK (Agent Development Kit), Gemini, and Flask. Replaces traditional static branching dialogue trees with emergent contextual interactions, where the LLM generates real-time dialogue and triggers local Function Calling (set_emotion) to dynamically swap facial expressions and synchronize 2D lip-sync sprite animation during Edge TTS audio playback.",
      },
      mainMedia: {
        type: "image",
        src: "./images/projects/ADKCompanion/happy_closed.png",
        caption: {
          es: "Avatar del Compañero Virtual con expresión reactiva y procesamiento de voz con Google ADK.",
          en: "Virtual Companion avatar featuring reactive expressions and Google ADK voice processing.",
        },
      },
      engineeringPerspective: {
        title: {
          es: "Perspectiva de Ingeniería de Software & Agentes de IA",
          en: "Software Engineering & AI Agents Perspective",
        },
        icon: "fa-solid fa-code",
        points: [
          {
            title: {
              es: "Function Calling Local sin Sobrecarga de Red:",
              en: "Local Function Calling without Network Overhead:",
            },
            desc: {
              es: "Uso de Google ADK para integrar herramientas y funciones (`set_emotion`) directamente a nivel de código en el backend en lugar de intermediarios pesados (como MCP), reduciendo la latencia y el consumo computacional en cada turno conversacional.",
              en: "Leveraged Google ADK to expose local Python functions (`set_emotion`) as native agent tools, avoiding external protocol overhead (like MCP) to minimize turn latency and computational cost.",
            },
          },
          {
            title: {
              es: "Pipeline de Voz y Simulación Ligera de Lip-Sync 2D:",
              en: "Voice Pipeline & Lightweight 2D Lip-Syncing:",
            },
            desc: {
              es: "Integración de Edge TTS / Web Audio API con un sistema de animación por pares de sprites (`_closed.png` y `_open.png`), logrando una sincronización visual fluida en el navegador mientras el audio se reproduce, sin requerir renderizado 3D pesado.",
              en: "Integrated Edge TTS / Web Audio API with a paired sprite animation loop (`_closed.png` and `_open.png`), delivering smooth visual speaking cues during playback without GPU-heavy 3D rigging.",
            },
          },
          {
            title: {
              es: "Optimización con Gemini 3.1 Flash-Lite y Escalabilidad:",
              en: "Gemini 3.1 Flash-Lite Optimization & Modularity:",
            },
            desc: {
              es: "Selección estratégica de `gemini-3.1-flash-lite` para maximizar la velocidad de respuesta en diálogos continuos y optimizar cuotas, con una arquitectura modular en Flask preparada para conectar futuros modelos locales (SLMs/Gemma).",
              en: "Strategically selected `gemini-3.1-flash-lite` for ultra-fast conversational turnaround and quota efficiency, with a modular Flask structure ready for local on-device SLMs (e.g. Gemma).",
            },
          },
        ],
      },
      gamePerspective: {
        title: {
          es: "Perspectiva de Game Design & Inteligencia de NPCs",
          en: "Game Design & NPC Intelligence Perspective",
        },
        icon: "fa-solid fa-gamepad",
        points: [
          {
            title: {
              es: "Evolución de Diálogos: De Árboles Rígidos a Interacción Contextual:",
              en: "Dialogue Evolution: From Rigid Trees to Emergent Context:",
            },
            desc: {
              es: "Planteamiento para videojuegos donde los NPCs reciben directivas de personalidad, memoria y contexto del mundo, permitiendo al jugador comunicarse con texto libre o voz sin depender de árboles de decisión prefabricados.",
              en: "Architected for game environments where NPCs receive personality prompts and world lore variables, allowing free-form player dialogues rather than pre-scripted decision branches.",
            },
          },
          {
            title: {
              es: "Emociones Emergentes y Variabilidad Narrativa:",
              en: "Emergent Emotional States & Narrative Unpredictability:",
            },
            desc: {
              es: "El cambio reactivo de expresiones no está guionado fijamente, sino inferido por el contexto de la charla, logrando que cada partida o conversación ofrezca matices emocionales únicos y mayor inmersión narrativa.",
              en: "Emotional state switching is inferred dynamically from conversation context rather than hardcoded cues, creating unique, non-linear character reactions in every interaction.",
            },
          },
          {
            title: {
              es: "Estética 2D Ligera Inspirada en Series Animadas:",
              en: "Lightweight 2D Aesthetic Inspired by Animated Media:",
            },
            desc: {
              es: "Aprovechamiento del formato de ilustración 2D y cambios de expresiones para conseguir un estilo visual expresivo, limpio y de bajo consumo de recursos, ideal para juegos livianos o interfaces interactivas.",
              en: "Utilized 2D illustrated character sprites with dynamic expression switching, achieving an expressive anime-inspired visual style with minimal resource consumption.",
            },
          },
        ],
      },
      challengesAndLearnings: [
        {
          challenge: {
            es: "Minimizar la latencia al invocar herramientas de cambio de estado emocional sin sobrecargar el flujo conversacional.",
            en: "Minimizing latency when triggering emotional state transitions without adding conversational overhead.",
          },
          learning: {
            es: "Descartar arquitecturas de middleware pesadas en favor de Function Calling local dentro de Google ADK, logrando que el modelo ejecute `set_emotion` de manera atómica junto a la generación de texto.",
            en: "Replaced heavy protocol middlewares with Google ADK native function tools, allowing the agent to atomically execute `set_emotion` alongside text generation.",
          },
        },
        {
          challenge: {
            es: "Lograr una sensación de vida y naturalidad en el personaje sin la complejidad computacional de un rig 3D.",
            en: "Achieving believable character presence and natural interaction without the computational weight of 3D facial rigging.",
          },
          learning: {
            es: "Diseñar un sistema de intercambio de pares de sprites 2D (`_closed.png` / `_open.png`) gobernado por la duración del audio, demostrando que una solución visual ligera y bien estilizada puede brindar una experiencia inmersiva y altamente responsiva.",
            en: "Designed a 2D sprite-toggling system governed by audio duration, proving that a stylized, lightweight 2D presentation delivers an engaging and ultra-responsive user experience.",
          },
        },
      ],
      gallery: [
        {
          src: "./images/projects/ADKCompanion/adkcompanion.gif",
          caption: {
            es: "Demostración en vivo de la interacción con el Compañero Virtual, cambio dinámico de emociones y animación de voz.",
            en: "Live demonstration of the Virtual Companion interaction, dynamic emotion switching, and speech animation.",
          },
        },
        {
          src: "./images/projects/ADKCompanion/happy_closed.png",
          caption: {
            es: "Sprite base del personaje en estado de reposo (expresión 'happy').",
            en: "Base character sprite in resting state ('happy' emotion).",
          },
        },
        {
          src: "./images/projects/ADKCompanion/happy_open.png",
          caption: {
            es: "Sprite con boca abierta para simulación de habla y animación lip-sync 2D.",
            en: "Mouth-open sprite for speaking simulation and 2D lip-sync.",
          },
        },
      ],
    },
  },
  // {
  //   id: "resources-dashboard",
  //   title: "Resources Dashboard",
  //   category: "software",
  //   badgeIcon: "fa-solid fa-server",
  //   badgeLabel: {
  //     es: "Software / Monitor de Recursos Linux",
  //     en: "Software / Linux Hardware Monitor"
  //   },
  //   tagline: {
  //     es: "Dashboard de telemetría y monitoreo de hardware en Linux en tiempo real mediante FastAPI, WebSockets y lectura directa de /proc y sysfs.",
  //     en: "Real-time Linux hardware telemetry and resource monitoring dashboard built with FastAPI, WebSockets, and direct /proc & sysfs parsing."
  //   },
  //   thumbnail: "./images/projects/MainScreenBeyondTheScreen.png",
  //   role: {
  //     es: "Desarrollador de Backend, Telemetría Linux & Frontend",
  //     en: "Backend, Linux Telemetry & Frontend Developer"
  //   },
  //   technologies: [
  //     "Python",
  //     "FastAPI",
  //     "WebSockets",
  //     "Linux (/proc & sysfs)",
  //     "Chart.js",
  //     "JavaScript (ES6+)",
  //     "CSS3",
  //     "Git"
  //   ],
  //   links: {
  //     github: "https://github.com/LeonardoYaranga/Resources-Dashboard"
  //   },
  //   details: {
  //     summary: {
  //       es: "Aplicación de monitorización de sistemas y telemetría de hardware en tiempo real para entornos Linux. El backend en Python/FastAPI extrae métricas de bajo nivel directamente desde el pseudo-sistema de archivos del kernel (`/proc/stat`, `/proc/meminfo`, `/sys/class/thermal`) y las transmite mediante WebSockets hacia un frontend reactivo con gráficos interactivos construidos con Chart.js.",
  //       en: "Real-time system monitoring and hardware telemetry application for Linux environments. The Python/FastAPI backend parses low-level kernel pseudo-filesystems (`/proc/stat`, `/proc/meminfo`, `/sys/class/thermal`) and streams telemetry data over WebSockets to a reactive frontend with interactive Chart.js visualizations."
  //     },
  //     mainMedia: {
  //       type: "image",
  //       src: "./images/projects/MainScreenBeyondTheScreen.png",
  //       caption: {
  //         es: "Visualización en tiempo real de uso de CPU, Memoria y Red",
  //         en: "Real-time visualization of CPU usage, Memory, and Network telemetry"
  //       }
  //     },
  //     engineeringPerspective: {
  //       title: {
  //         es: "Perspectiva de Ingeniería de Sistemas & Backend",
  //         en: "Systems Engineering & Backend Perspective"
  //       },
  //       icon: "fa-solid fa-code",
  //       points: [
  //         {
  //           title: {
  //             es: "Extracción de Métricas de Bajo Nivel sin Dependencias Pesadas:",
  //             en: "Low-Level Metrics Extraction without Heavy Overheads:"
  //           },
  //           desc: {
  //             es: "Lectura y cálculo diferencial de ticks de CPU (`/proc/stat`), particiones de memoria activa/buffer (`/proc/meminfo`) y lecturas térmicas en tiempo real.",
  //             en: "Direct parsing and differential delta computation of CPU time ticks (`/proc/stat`), active/buffer memory breakdowns, and thermal sensors."
  //           }
  //         },
  //         {
  //           title: {
  //             es: "Streaming Asíncrono con WebSockets & FastAPI:",
  //             en: "Asynchronous Streaming via WebSockets & FastAPI:"
  //           },
  //           desc: {
  //             es: "Canal bidireccional de baja latencia con bucle de muestreo continuo en `asyncio`, reduciendo drásticamente la sobrecarga frente al polling tradicional HTTP.",
  //             en: "Low-latency bidirectional WebSocket connection powered by `asyncio` background tasks, dramatically minimizing network overhead compared to HTTP polling."
  //           }
  //         },
  //         {
  //           title: {
  //             es: "Estructuración Modular y Manejo Eficiente de Conexiones:",
  //             en: "Modular Structure & Connection Pool Management:"
  //           },
  //           desc: {
  //             es: "Gestor de conexiones activas (ConnectionManager) para emitir métricas broadcast a múltiples clientes conectados de forma concurrente sin bloqueo del hilo principal.",
  //             en: "Engineered a robust ConnectionManager handling concurrent WebSocket client broadcasts without blocking asynchronous event loops."
  //           }
  //         }
  //       ]
  //     },
  //     gamePerspective: {
  //       title: {
  //         es: "Perspectiva de UX & Visualización de Datos",
  //         en: "UX & Data Visualization Perspective"
  //       },
  //       icon: "fa-solid fa-chart-line",
  //       points: [
  //         {
  //           title: {
  //             es: "Gráficos de Línea Dinámicos y Suaves con Chart.js:",
  //             en: "Smooth Dynamic Line Charts with Chart.js:"
  //           },
  //           desc: {
  //             es: "Renderizado de series temporales con animación fluida en ventanas deslizantes (últimos 60 segundos), optimizado para evitar fugas de memoria en el DOM.",
  //             en: "Sliding-window time series charts (last 60 seconds) with smooth transitions, optimized for high FPS rendering without DOM memory leaks."
  //           }
  //         },
  //         {
  //           title: {
  //             es: "Umbrales de Alerta Visual y Estado de Salud del Sistema:",
  //             en: "Visual Health Indicators & Threshold Alerts:"
  //           },
  //           desc: {
  //             es: "Codificación por color en base a umbrales de saturación (verde, ámbar, rojo) para identificación instantánea de cuellos de botella en hardware.",
  //             en: "Dynamic color-coded health indicators (normal, warning, critical) enabling administrators to identify hardware bottlenecks at a glance."
  //           }
  //         }
  //       ]
  //     },
  //     challengesAndLearnings: [
  //       {
  //         challenge: {
  //           es: "Calcular el porcentaje exacto de uso de CPU por núcleo sin retrasos perceptibles en la transmisión de datos.",
  //           en: "Accurately calculating per-core CPU utilization percentage without introducing perceptible transmission latency."
  //         },
  //         learning: {
  //           es: "Implementación de fórmulas de cálculo de deltas entre muestras sucesivas de ticks (user, nice, system, idle, iowait) en memoria volátil.",
  //           en: "Implemented in-memory delta sampling between consecutive tick readings across user, system, idle, and iowait metrics."
  //         }
  //       }
  //     ],
  //     gallery: [
  //       {
  //         src: "./images/projects/MainScreenBeyondTheScreen.png",
  //         caption: {
  //           es: "Panel de control general con estadísticas del servidor y consumo de hardware.",
  //           en: "General system overview dashboard with real-time server telemetry."
  //         }
  //       }
  //     ]
  //   }
  // },
];
