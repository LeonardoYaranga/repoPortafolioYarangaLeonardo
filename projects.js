/**
 * INFORMACIÓN DETALLADA Y BILINGÜE DE PROYECTOS (ES / EN)
 * Estructura desacoplada y enriquecida con doble perspectiva y retos técnicos.
 */

const projectsData = [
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
