import { Project, CVExperience, CVEducation, CVSkillCategory } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'shell-we-go',
    title: 'Shell We Go!',
    subtitle: '2D Narrative Platformer',
    engine: 'Unity',
    engineVersion: 'Unity 2022.3 LTS',
    genre: '2D Narrative Puzzle Platformer',
    role: 'Gameplay & Systems Programmer',
    teamSize: 'Team of 5 (2 Programmers, 2 Artists, 1 Game Designer)',
    duration: 'March 2025 – July 2025',
    context: 'Game Design Course Project — Cinema and New Media Engineering, Politecnico di Torino',
    shortDescription:
      'A story-driven platformer in Unity where the player controls a hermit crab searching for its lost mother in the ocean depths. Each level introduces unique shells granting special abilities to solve environmental puzzles and navigate hazardous currents.',
    fullDescription:
      'Shell We Go! is a prototype developed for the Game Design course at Politecnico di Torino. In my role as Gameplay Programmer, I collaborated closely with another programmer, level designer, and 2D artists, primarily focusing on implementing core gameplay mechanics and their interactions with the level.\n\nI worked on the hermit crab\'s movement system and the abilities tied to different magical shells, including double jumping, dashing, bioluminescence, and obstacle breaking. I also developed the oxygen management system, its real-time UI feedback, and interactions with enemies, environmental hazards, and level elements.',
    coverImage: '/GiuliaCeretto-portfolio/images/ShellWeGo.png',
    gallery: [
      {
        url: '/GiuliaCeretto-portfolio/images/ShellWeGo.png',
        caption: 'Shell We Go! — Gameplay and atmospheric underwater environment'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/ShellWeGo1.png',
        caption: 'Shell We Go! — Platforming level and exploration mechanics'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/ShellWeGo2.png',
        caption: 'Shell We Go! — Game dynamics, environmental puzzles, and shell abilities'
      }
    ],
    tags: ['Unity', 'C#', '2D Physics', 'UI Systems', 'State Management'],
    techStack: [
      {
        category: 'Engine & Tools',
        items: ['Unity 2022.3 LTS', 'Visual Studio 2022', 'Git / GitHub', 'Aseprite (sprite integration)']
      },
      {
        category: 'Systems & Architecture',
        items: ['Singleton Pattern (Oxygen)', 'Event-Driven UI', 'Rigidbody2D Buoyancy', 'ScriptableObjects for Shells']
      },
      {
        category: 'Gameplay Programming',
        items: ['Shell Ability Switcher', 'Oxygen Timer Depletion', 'Environmental Hazards AI', 'Checkpoint & Life Controller']
      }
    ],
    codeHighlights: [
      {
        title: 'Modular Oxygen Depletion System (Ossigeno.cs)',
        language: 'csharp',
        description:
          'Created a modular oxygen‑depletion system with timed UI bubble feedback, state management, and seamless integration with the player life controller (shown in action in Clip 2 - GIF Loop above).',
        codeOrGraph: `public class Ossigeno : MonoBehaviour
{
    public static Ossigeno Instance;

    [Header("Ossigeno")]
    [SerializeField] private float maxOxygenTime = 20f;
    private float currentOxygenTime;
    private bool isConsuming = false;

    [Header("Interfaccia Bollicine")]
    [SerializeField] private Image[] bollicineOssigeno;

    private LifeController lifeController;
    private float bubbleUpdateInterval = 2f;
    private float bubbleTimer;
    private int currentBubbleIndex;

    private void Awake()
    {
        if (Instance == null)
            Instance = this;
        else
            Destroy(gameObject);
    }

    private void Start()
    {
        currentOxygenTime = maxOxygenTime;
        lifeController = FindObjectOfType<LifeController>();
        ShowOxygenBubbles(false);
    }

    private void Update()
    {
        if (!isConsuming) return;

        currentOxygenTime -= Time.deltaTime;
        bubbleTimer -= Time.deltaTime;

        if (bubbleTimer <= 0f)
        {
            bubbleTimer = bubbleUpdateInterval;
            UpdateNextBubble();
        }

        if (currentOxygenTime <= 0f)
        {
            isConsuming = false;
            ShowOxygenBubbles(false);
            lifeController.Die();
        }
    }

    public void StartOxygenConsumption()
    {
        currentOxygenTime = maxOxygenTime;
        isConsuming = true;
        bubbleTimer = bubbleUpdateInterval;
        currentBubbleIndex = 0;
        ShowOxygenBubbles(true);
    }

    public void StopOxygenConsumption()
    {
        isConsuming = false;
        ShowOxygenBubbles(false);
    }

    private void ShowOxygenBubbles(bool show)
    {
        foreach (Image bubble in bollicineOssigeno)
            bubble.enabled = show;
    }

    private void UpdateNextBubble()
    {
        if (currentBubbleIndex < bollicineOssigeno.Length)
        {
            bollicineOssigeno[currentBubbleIndex].enabled = false;
            currentBubbleIndex++;
        }
    }
}`,
        keyConcepts: [
          'Singleton Pattern for clean global access',
          'Decoupling between timing logic and UI rendering',
          'Direct integration with LifeController lifecycle',
          'Zero runtime garbage collection by pre-allocating sprite arrays'
        ]
      },
      {
        title: 'Shell Ability Architecture (ShellAbilityController.cs)',
        language: 'csharp',
        description:
          'Modular ScriptableObject-based pattern allowing instant modification of the crab\'s mass, gravity, water drag, and collision radius upon equipping a new shell.',
        codeOrGraph: `[CreateAssetMenu(fileName = "NewShellData", menuName = "Gameplay/Shell Data")]
public class ShellData : ScriptableObject
{
    public string shellName;
    public float massModifier = 1.0f;
    public float gravityScale = 1.2f;
    public float swimSpeedBonus = 0f;
    public bool canBreakObstacles = false;
    public bool canFloat = false;
    public Sprite shellSprite;
}

public class ShellController : MonoBehaviour
{
    [SerializeField] private Rigidbody2D rb;
    [SerializeField] private SpriteRenderer shellRenderer;
    private ShellData currentShell;

    public void EquipShell(ShellData newShell)
    {
        currentShell = newShell;
        shellRenderer.sprite = newShell.shellSprite;
        rb.mass = newShell.massModifier;
        rb.gravityScale = newShell.gravityScale;
        
        // Trigger sound & particle feedback
        AudioManager.PlaySound("Shell_Equip");
    }
}`,
        keyConcepts: [
          'Data-Driven architecture using ScriptableObjects',
          'Dynamic 2D physics applied at runtime on Rigidbody2D',
          'Immediate audiovisual feedback on shell equip'
        ]
      }
    ],
    architectureHighlights: [
      {
        title: 'UI Separation from Gameplay Logic',
        explanation:
          'The oxygen system does not handle complex animations directly; instead, it notifies UI elements, avoiding tight coupling and simplifying isolated scene testing.'
      },
      {
        title: 'Prefab Pipeline & Scene Organization',
        explanation:
          'Created nested prefabs for checkpoints, hazards (stinging jellyfish, sea urchins), and collectibles to maintain level design integrity across team iterations.'
      }
    ],
    playableDemo: {
      hasWebDemo: true,
      webDemoType: 'crab-swimming',
      demoInstructions:
        'Use ARROW KEYS or W/A/S/D to swim and steer the hermit crab. Press SPACEBAR to switch shells and trigger special abilities. Collect air bubbles to avoid running out of oxygen!',
      downloadOptions: [
        {
          platform: 'Windows',
          version: 'v1.2.0-stable',
          fileSize: '142 MB',
          fileName: 'ShellWeGo_Windows_x64_v1.2.zip',
          downloadUrl: '#download-shellwego-win',
          releaseDate: 'February 2025'
        },
        {
          platform: 'macOS',
          version: 'v1.2.0-stable',
          fileSize: '158 MB',
          fileName: 'ShellWeGo_macOS_Universal_v1.2.zip',
          downloadUrl: '#download-shellwego-mac',
          releaseDate: 'February 2025'
        },
        {
          platform: 'Linux',
          version: 'v1.2.0-stable',
          fileSize: '138 MB',
          fileName: 'ShellWeGo_Linux_x64_v1.2.tar.gz',
          downloadUrl: '#download-shellwego-linux',
          releaseDate: 'February 2025'
        }
      ],
      requirements: {
        os: 'Windows 10/11 64-bit or macOS 12+ or Ubuntu 20.04+',
        processor: 'Intel Core i3 2.0 GHz or equivalent',
        memory: '4 GB RAM',
        graphics: 'Integrated GPU with DirectX 11 or OpenGL 4.1 support',
        controls: 'Keyboard & Mouse or Xbox/PlayStation Controller'
      }
    },
    videoEmbedUrl: '/GiuliaCeretto-portfolio/videos/SWG_trailer_low.mp4',
    gameplayVideo: {
      title: 'Shell We Go! — Official Trailer',
      duration: '01:15',
      timestamps: []
    },
    contributions: [
      {
        category: 'Gameplay, Shell Abilities & UI Interactions',
        items: [
          'I collaborated with another programmer on developing the core gameplay mechanics, integrating them with level design and 2D visual assets created by the artists. I implemented the ability system for the different shells: double jump, dash, and bioluminescence. I also contributed to overall system integration and debugging, ensuring mechanics functioned smoothly throughout the levels.'
        ],
        video: '/GiuliaCeretto-portfolio/videos/SWG_clip1_low.mp4',
        image: '/GiuliaCeretto-portfolio/images/ShellWeGo1.png',
        imageCaption: 'Shell We Go gameplay: interactions, level layout, and hermit crab locomotion',
        videoCaption: 'Clip 1 — Gameplay, shell abilities, and UI interactions (continuous loop)'
      },
      {
        category: 'Modular Oxygen System & Visual Feedback',
        items: [
          'I developed a modular oxygen management system linked to player health, coding the progressive consumption logic and real-time HUD bubble updates in C#. I also configured underwater hazard zones where oxygen depletion is active and integrated game over / respawn conditions when air is exhausted.'
        ],
        video: '/GiuliaCeretto-portfolio/videos/SWG_clip2_low.mp4',
        image: '/GiuliaCeretto-portfolio/images/ShellWeGo.png',
        imageCaption: 'Oxygen depletion system and user interface in Shell We Go',
        videoCaption: 'Clip 2 — Modular oxygen system and visual feedback (continuous loop)',
        codeSnippet: {
          title: 'Oxygen Management Script (Ossigeno.cs)',
          language: 'csharp',
          description: 'C# timed oxygen depletion logic, HUD bubble updates, and game over/respawn triggering.',
          codeOrGraph: `public class Ossigeno : MonoBehaviour
{
    public static Ossigeno Instance;

    [Header("Ossigeno")]
    [SerializeField] private float maxOxygenTime = 20f;
    private float currentOxygenTime;
    private bool isConsuming = false;

    [Header("Interfaccia Bollicine")]
    [SerializeField] private Image[] bollicineOssigeno;

    private LifeController lifeController;
    private float bubbleUpdateInterval = 2f;
    private float bubbleTimer;
    private int currentBubbleIndex;

    private void Awake()
    {
        if (Instance == null)
            Instance = this;
        else
            Destroy(gameObject);
    }

    private void Start()
    {
        currentOxygenTime = maxOxygenTime;
        lifeController = FindObjectOfType<LifeController>();
        ShowOxygenBubbles(false);
    }

    private void Update()
    {
        if (!isConsuming) return;

        currentOxygenTime -= Time.deltaTime;
        bubbleTimer -= Time.deltaTime;

        if (bubbleTimer <= 0f)
        {
            bubbleTimer = bubbleUpdateInterval;
            UpdateNextBubble();
        }

        if (currentOxygenTime <= 0f)
        {
            isConsuming = false;
            ShowOxygenBubbles(false);
            lifeController.Die();
        }
    }

    public void StartOxygenConsumption()
    {
        currentOxygenTime = maxOxygenTime;
        isConsuming = true;
        bubbleTimer = bubbleUpdateInterval;
        currentBubbleIndex = 0;
        ShowOxygenBubbles(true);
    }

    public void StopOxygenConsumption()
    {
        isConsuming = false;
        ShowOxygenBubbles(false);
    }

    private void ShowOxygenBubbles(bool show)
    {
        foreach (Image bubble in bollicineOssigeno)
            bubble.enabled = show;
    }

    private void UpdateNextBubble()
    {
        if (currentBubbleIndex < bollicineOssigeno.Length)
        {
            bollicineOssigeno[currentBubbleIndex].enabled = false;
            currentBubbleIndex++;
        }
    }
}`
        }
      },
      {
        category: 'Hazards & Environmental Interactions',
        items: [
          'I implemented several environmental hazards, including spikes and obstacles, along with enemy interactions. I also helped build interactive environmental elements such as crumbling platforms and schools of fish that propel the player forward.'
        ],
        video: '/GiuliaCeretto-portfolio/videos/SWG_clip3_low.mp4',
        image: '/GiuliaCeretto-portfolio/images/ShellWeGo2.png',
        imageCaption: 'Environmental puzzles and special shell abilities',
        videoCaption: 'Clip 3 — Hazards and environmental interactions (continuous loop)'
      }
    ],
    learnings: [
      'Gained deeper proficiency with Unity, particularly with Inspector workflows, Prefabs, and Scene hierarchy organization.',
      'Learned to design modular, maintainable scripts, streamlining debugging and mechanic integration.',
      'Enhanced collaborative workflow with programmers, level designers, and artists using version control and constant communication.',
      'Deepened knowledge of linking gameplay logic with UI and visual feedback to make mechanics intuitive and responsive.',
      'Developed greater autonomy in task management and maintaining stable builds across development milestones.'
    ]
  },
  {
    id: 'kima',
    title: 'Kima',
    subtitle: '3D Sand-Swimming & Traversal Adventure',
    engine: 'Unreal Engine',
    engineVersion: 'Unreal Engine 5.3',
    genre: '3D Sand-Swimming & Traversal Adventure',
    role: 'Gameplay Programmer',
    teamSize: 'Level Up Lab (7 members: 2 Programmers, 2 Designers, 2 Artists, 1 Audio)',
    duration: 'October 2025 – June 2026',
    context: 'Student Team Level Up Lab — Politecnico di Torino',
    shortDescription:
      'An atmospheric adventure in Unreal Engine 5 where the player controls a manta ray gliding and diving across a vast desert. Gameplay focuses on fluid traversal, environmental navigation, and interactive elements including bounce pads and high-speed transit lines.',
    fullDescription:
      'Kima is an atmospheric adventure developed in Unreal Engine by the multidisciplinary student team Level Up Lab at Politecnico di Torino, completed in June 2026. The player controls a manta ray gliding over an expansive desert landscape in an experience centered around fluid motion, platforming, and environmental navigation—combining open exploration with traversal challenges to evoke a sense of discovery and progression.\n\nAs Gameplay Programmer, I worked closely with another programmer, game designers, 3D artists, and the sound designer. As my first project in Unreal Engine, this was instrumental in learning the engine from the ground up and mastering visual scripting with Blueprints, giving me methodology, rigor, and autonomy in prototyping core gameplay mechanics.',
    coverImage: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_1.png',
    externalLink: 'https://giuliaceretto.itch.io/kima',
    videoEmbedUrl: 'https://www.youtube.com/embed/ayhpmbmGy9A',
    gallery: [
      {
        url: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_1.png',
        caption: 'Manta ray gliding and swimming across the sea of golden sand.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_2.png',
        caption: 'Dynamic sand diving and surface breaching with wave-like physics.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_3.png',
        caption: 'Aerial gliding through ancient rock formations and ruins.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_4.png',
        caption: 'Impact physics, roll banking control, and sandy particle trails.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_5.png',
        caption: 'Atmospheric panoramic view of the alien desert dunes.'
      }
    ],
    tags: ['Unreal Engine 5', 'C++', 'Blueprints', 'Custom Movement', 'FMOD Studio', '3Cs & Game Feel'],
    homeTags: ['Unreal Engine 5', 'C++', 'Blueprints', 'FMOD Studio'],
    techStack: [
      {
        category: 'Engine & Audio',
        items: ['Unreal Engine 5.3', 'FMOD Studio 2.02', 'Perforce Helix Core', 'Blender 4.0']
      },
      {
        category: 'Blueprint & C++ Architecture',
        items: ['Custom Ray Movement Component', 'Timeline-based Lerp Interp', 'Impulse Vector Math', 'Procedural Content Generation (PCG)']
      },
      {
        category: 'Gameplay & UI',
        items: ['Orb Pickup Trigger System', 'Stamina Bar Dynamic Widget', 'Speed Boost Impulse Logic', 'Camera Tilt & FOV Warping']
      }
    ],
    codeHighlights: [
      {
        title: 'Blueprint: Dynamic Stamina Bar Refill (Timeline & FMOD)',
        language: 'blueprint',
        description:
          'Gradual stamina bar refill upon energy orb collection. The Blueprint calculates interpolation via a dedicated Timeline for smooth UI readability, simultaneously triggering a 3D FMOD audio event with speed-based pitch modulation.',
        codeOrGraph: `[Event OnOrbCollected]
       │
       ├──> [Play from Start (TL_AddSprint Timeline)]
       │        │
       │        ├──> [Update Output] ──> [Lerp (A=BarraStart, B=BarraStart + AddSprint, Alpha=TL_Alpha)]
       │        │                             │
       │        │                             └──> [Set Barra Sprint (Percentuale UI)]
       │        │
       │        └──> [Finished] ──> [Print String: "Stamina Refilled"]
       │
       └──> [FMOD Play Event At Location: "event:/SFX/Orbs/Pickup_Whoosh"]
                └── Pitch Parameter set by [CurrentPlayerVelocity / MaxVelocity]`,
        keyConcepts: [
          'Non-linear Timeline interpolation for organic visual feedback',
          'FMOD audio event integration modulated by instantaneous player velocity',
          'Energy boost state handling'
        ]
      },
      {
        title: 'Blueprint: Speed Boost Forward Impulse on Orb Collection',
        language: 'blueprint',
        description:
          'Calculation of forward impulse applied to the Custom Ray Movement Component. The Blueprint extracts the actor\'s forward vector, scales it by configured sprint force, and temporarily boosts max speed parameters with asymptotic decay.',
        codeOrGraph: `[OnComponentBeginOverlap (EnergyOrb_Collision)]
       │
       ├──> [Cast to BP_MantaCharacter]
       │        │
       │        ├──> [Get Actor Forward Vector] ──> [Multiply by SprintForce (Float)]
       │        │                                           │
       │        ├──> [Get Velocity] ────────────────────────+──> [Add Impulse to CustomRayMovement]
       │        │
       │        ├──> [Set SprintMaxWalkSpeed = MaxVelRun + AddPin(SprintBonus)]
       │        │
       │        └──> [Camera: Smooth FOV Interp to 105°]
       │
       └──> [Destroy Actor (Orb)]`,
        keyConcepts: [
          'Vector math based on character forward vector',
          'Physics impulse applied to custom movement component',
          'Visual acceleration effect with dynamic FOV warping'
        ]
      }
    ],
    architectureHighlights: [
      {
        title: 'Custom Ray Movement Component',
        explanation:
          'Rather than relying on the standard Character Movement Component, a tailored module was developed to calculate aerodynamics, pitch angles relative to terrain, and sand dune sliding with variable slopes.'
      },
      {
        title: 'Reactive Audio Pipeline with FMOD',
        explanation:
          'Directly connects physical variables (scalar velocity, altitude above ground, stamina charge) to FMOD mixing buses, crafting a dynamic soundscape of rushing wind and spatialized desert reverberation.'
      }
    ],
    learnings: [
      'Built confidence and mastery in Unreal Engine workflows, Blueprint visual scripting, and component-based design.',
      'Learned to structure clean, modular Blueprints for locomotion, dynamic UI updates, and gameplay interactions.',
      'Integrated audio feedback through FMOD events bound directly to gameplay triggers and character responses.',
      'Explored Procedural Content Generation (PCG) techniques to prototype dynamic elements across the desert environment.',
      'Improved cross-discipline collaboration with designers, artists, and fellow programmers using shared tools and transparent communication.',
      'Practiced rigorous task management and milestone delivery during iterative sprints.'
    ],
    playableDemo: {
      hasWebDemo: true,
      webDemoType: 'manta-gliding',
      demoInstructions:
        'Control the manta ray with MOUSE or W/A/S/D to glide over the dunes. Collect cyan energy orbs to trigger forward speed boost impulses and refill your stamina bar. Hold SHIFT for high-speed gliding.',
      downloadOptions: [
        {
          platform: 'Windows',
          version: 'v1.0 (itch.io release)',
          fileSize: '680 MB',
          fileName: 'Kima_Windows_x64.zip',
          downloadUrl: 'https://giuliaceretto.itch.io/kima',
          releaseDate: '2026'
        }
      ],
      requirements: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel Core i5-8400 or AMD Ryzen 5 2600',
        memory: '8 GB RAM (16 GB recommended)',
        graphics: 'NVIDIA GeForce GTX 1060 6GB or AMD Radeon RX 580',
        controls: 'Xbox / PlayStation Controller recommended, Keyboard & Mouse supported'
      }
    },
    gameplayVideo: {
      title: 'Kima — Official Trailer & Sand-Swimming Traversal Showcase',
      duration: '01:30',
      timestamps: []
    },
    contributions: [
      {
        category: 'Stamina Bar Refill & Speed Boost',
        items: [
          'I implemented Blueprint logic for energy orb pickups: for stamina management, I developed a gradual refill system driven by Timeline interpolation, ensuring smooth and readable HUD feedback — a mechanic later streamlined in the final prototype to prioritize free-flowing traversal. Upon collecting an orb, I also programmed a temporary speed boost applying a Forward Impulse to the character and dynamically adjusting movement parameters for smooth, natural acceleration.'
        ],
        image: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_3.png',
        imageCaption: 'High-speed gliding, energy orb collection, and acceleration effects',
        codeSnippet: {
          title: 'Blueprint: Stamina Refill & Speed Boost (Timeline & Impulse)',
          language: 'blueprint',
          description: 'Timeline-based stamina interpolation and Forward Impulse applied to character movement on orb collection.',
          codeOrGraph: `[OnOrbCollected]
       │
       ├──> [Timeline: TL_StaminaInterpolation] ──> [Lerp Stamina Bar: Start -> Target] ──> [Set Stamina % (HUD)]
       │
       └──> [Get Actor Forward Vector] ──> [Multiply by BoostStrength] ──> [Add Impulse to Character Movement]`
        }
      },
      {
        category: 'Interactive Level Elements & Movement Modifiers',
        items: [
          'I designed and implemented interactive elements that dynamically alter the manta\'s movement in 3D space, showcased in the gameplay clip: the bounce pad, built to provide a powerful vertical launch for scaling elevation and gaining aerial altitude, and the "accelerated transit line," a fast rail guide that latches onto the manta and propels it along preset trajectories through the scenery. To enrich the desert environment and structure gameplay routes, I utilized Procedural Content Generation (PCG) in Unreal Engine to dynamically and coherently distribute these interactive pads, collectibles, and hazards along the dunes.'
        ],
        video: '/GiuliaCeretto-portfolio/videos/Kima_clip1_low.mp4',
        image: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_2.png',
        imageCaption: 'Manta ray locomotion, bounce pad launches, and accelerated transit lines'
      },
      {
        category: 'Audio Integration with FMOD Studio',
        items: [
          'I assisted the sound designer with the technical implementation of in-game audio and music, managing FMOD Studio middleware integration in Unreal Engine. I connected audio events and sonic feedback to gameplay triggers (such as orb pickups and movement modifiers) and synchronized sound parameters in real time with the manta\'s physical responses—including cruising speed, altitude, and diving into or emerging from sand dunes—crafting an immersive and responsive dynamic soundscape.'
        ],
        image: '/GiuliaCeretto-portfolio/images/kima/kima_screenshot_4.png',
        imageCaption: 'Desert ruins, ambient soundscape, and gameplay element placement'
      }
    ]
  },
  {
    id: 'the-greenhouse',
    title: 'The Greenhouse',
    subtitle: 'Technical Art Showcase in Unreal Engine 5',
    engine: 'Unreal Engine',
    engineVersion: 'Unreal Engine 5.4',
    genre: 'Virtual Humans, Dynamic Lighting, Niagara VFX & Cinematics',
    role: 'Technical Art & Unreal Engine 5',
    teamSize: 'Team Project (3 people)',
    duration: 'March 2026 – July 2026',
    context: 'Technical Art Course (A.Y. 2025/2026) — Politecnico di Torino',
    shortDescription:
      'A project developed for the Technical Art course at Politecnico di Torino: an Unreal Engine 5 development track centered around an abandoned greenhouse, featuring night lighting, materials and decals, MetaHuman integration, animation pipelines, and Niagara particle systems.',
    fullDescription:
      'This project aimed to create and integrate technical and artistic elements inside an environment built in Unreal Engine 5.\n\nThe scene is set in an abandoned greenhouse surrounded by an overgrown garden. Starting with the environment layout, we developed lighting and materials to define mood and visual fidelity. We subsequently integrated a MetaHuman with realistic animations, alongside custom visual effects built in Niagara. Finally, we directed a cinematic sequence to highlight and present the overall environment and technical milestones.',
    coverImage: '/GiuliaCeretto-portfolio/images/TechArt4.png',
    videoEmbedUrl: '/GiuliaCeretto-portfolio/videos/Cinematica_low.mp4',
    gallery: [
      {
        url: '/GiuliaCeretto-portfolio/images/TechArt4.png',
        caption: 'Greenhouse environment and Decal authoring: surface wear, moss, moisture, and imperfections on floors and brickwork.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/TechArt2.png',
        caption: 'Dynamic Lighting setup and rendering: moonlit nighttime lighting, historic cast-iron streetlamps with IES profiles, and Lumen GI.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/TechArt3.png',
        caption: 'Niagara Particle Systems: monumental fountain hydrodynamic water jet and firefly swarms with Light Renderer modules.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/greenhouse_bench_anim_1789567119601.jpg',
        caption: 'Shot from final cinematic: elderly woman MetaHuman seated on wooden bench animated with Live Link Face and senior motion timing.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/greenhouse_night_moon_1789567136251.jpg',
        caption: 'Blueprint-driven Day/Night transition: moonlight, volumetric fog, and Niagara firefly swarms.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/greenhouse_metahuman_1789566029284.jpg',
        caption: 'MetaHuman close-up: aged skin shader authoring, expressive wrinkles, and Alembic hair grooming.'
      }
    ],
    tags: [
      'Unreal Engine 5',
      'MetaHuman Animation',
      'Live Link Face',
      'Blueprint Scripting',
      'Dynamic Lighting',
      'Decals (DBuffer)',
      'Niagara VFX',
      'Lumen GI & Nanite',
      'Light Renderer',
      'Sequencer & Cinematics',
      'PCG'
    ],
    homeTags: [
      'Unreal Engine 5',
      'MetaHuman Animation',
      'Live Link Face',
      'Blueprint Scripting'
    ],
    techStack: [
      {
        category: 'Virtual Humans & Animation',
        items: ['MetaHuman Creator', 'Live Link Face (iPhone Facial Capture)', 'IK Retargeter (UE5)', 'DeepMotion AI Video Mocap', 'Sequencer Curve Editing & Control Rig', 'Blender Grooming (Alembic)']
      },
      {
        category: 'Blueprint & Dynamic Lighting',
        items: ['Blueprint Visual Scripting (BP_DayNightManager)', 'Dynamic Lighting & IES Profiles', 'Timeline & Rotational Interpolation', 'Lumen Global Illumination', 'DirectionalLight & SkyAtmosphere', 'ExponentialHeightFog (Volumetric Fog)', 'PostProcessVolume (Auto-Exposure)']
      },
      {
        category: 'Particle Systems (Niagara VFX)',
        items: ['Niagara VFX System', 'Light Renderer (Emissive Particles)', 'GPU Depth Buffer Collision (Scene Depth)', 'Curl Noise Forces & Vector Fields', 'Sprite & Mesh Renderers']
      },
      {
        category: 'Worldbuilding, Decals & Cinematics',
        items: ['Material Decals (DBuffer Translucent Normal/Roughness/Color)', 'Level Sequence Master & CineCamera Actor', 'Movie Render Queue (MRQ)', 'PCG Framework', 'Thin Translucent Glass Shaders', 'Landscape & Water Body Plugin']
      }
    ],
    codeHighlights: [
      {
        title: 'Blueprint: Dynamic Day/Night Transition Manager (BP_DayNightManager)',
        language: 'blueprint',
        description:
          'Blueprint logic developed for a smooth, parameterized time-of-day transition from day to night: a Timeline interpolates the zenith rotation and pitch of the DirectionalLight, color-shifts SkyAtmosphere, intensifies nocturnal volumetric fog, and triggers automated streetlamp ignition at dusk.',
        codeOrGraph: `// Event Graph: Transizione Dinamica Giorno -> Notte (BP_DayNightManager)
[Custom Event: StartNightTransition]
       │
       ▼
[Timeline: DayToNight_Curve (Duration = 15.0s)]
       │ (Alpha: 0.0 -> 1.0)
       ├───────────────────────────────────────────┐
       ▼                                           ▼
[SetActorWorldRotation (DirectionalLight)]  [Set Intensity (DirectionalLight)]
Pitch: Lerp(-45.0°, -145.0°, Alpha)         Intensity: Lerp(65000 Lux, 4.5 Lux, Alpha)
Yaw:   Lerp(120.0°, 210.0°,  Alpha)         LightColor: Lerp(#FFF3D6, #C8D8E8, Alpha)
       │                                           │
       └─────────────────────┬─────────────────────┘
                             ▼
     [Set Volumetric Fog Scattering (ExponentialHeightFog)]
     Scattering Distribution: Lerp(0.2, 0.75, Alpha)
     Albedo: Lerp(#B8D0E8, #304860, Alpha)
                             │
                             ▼
         [Branch: If SunPitch < -90.0° (Dusk)]
               │ (True)
               ▼
     [ForEach (StreetLamp_Actors)]
     └──> [Set Visibility (PointLight_IES) = True]
     └──> [Set Intensity = 3500 Lumens (Color: 2800K Warm)]
     └──> [Play Sound At Location (Lamp_Ignite_Cue)]`,
        keyConcepts: [
          'Smooth Timeline interpolation with custom curves for solar/lunar rotation and lux intensity',
          'Real-time synchronization with SkyAtmosphere and volumetric ExponentialHeightFog',
          'Sequential activation of historic streetlamp light sources upon reaching dusk threshold',
          'Color grading calibration to minimize noise artifacts with Lumen indirect light bounces'
        ]
      },
      {
        title: 'Niagara System: Nocturnal Fireflies with Dynamic Light Renderer',
        language: 'ini',
        description:
          'Configuration of the firefly particle system: attaching a Light Renderer to each particle so it casts true dynamic physical lighting onto surrounding vegetation and glass panels.',
        codeOrGraph: `[Niagara System: NS_Fireflies_Ambient]
EmitterSpawn = "Rate = 180 particles/sec"
Lifetime = "Range: 6.0s - 12.0s"
SpawnLocation = "Shape Location: Cylinder (Radius=1400, Height=350, OffsetZ=80)"

[Particle Update Modules]
Force_1 = "Curl Noise Force (Frequency=120.0, Strength=95.0)"
Force_2 = "Point Attraction (Focus around Fountain & Benches, Strength=25.0)"
ColorModulation = "Curve: Emissive Yellow-Orange (HDR Multiplier = 4.5)"

[Renderers Stack]
Renderer_A = "Sprite Renderer (Material = M_Firefly_Glow, Soft Additive Blend)"
Renderer_B = "Light Renderer"
             CastDynamicLight = true
             RadiusScale = 55.0f
             ColorMultiply = 1.8f
             AffectsTranslucent = true (Permette riflessi sui vetri della serra)`,
        keyConcepts: [
          'Light Renderer module transforming particles into true dynamic light sources',
          'Direct optical interaction with Lumen GI and Thin Translucent glass shaders',
          'Erratic natural motion generated by combining Curl Noise fields and sinusoidal oscillation'
        ]
      },
      {
        title: 'Niagara System: Fountain Hydrodynamic Jet with GPU Depth Collision',
        language: 'ini',
        description:
          'Continuous water fountain emitter parameters with real-time GPU Depth Buffer (Scene Depth) collision queries for realistic stone basin splashes and drainage.',
        codeOrGraph: `[Niagara System: NS_Fountain_WaterJet]
SimTarget = "CPUSim -> GPUSim (Required for Scene Depth Query)"
SpawnRate = "3200 particles/sec"
InitialVelocity = "Cone Angle: 8°, Velocity: 480 - 560 cm/s (Z-Upward)"
Gravity = "Gravity Force: -980 cm/s²"

[Collision Module]
CollisionMode = "GPU Depth Buffer"
ZDepthQueryType = "Scene Depth"
Restitution = 0.12f (Rimbalzo smorzato)
SimpleFriction = 0.28f (Scorrimento realistico sulla superficie curva)
CollisionSpread = 0.05f
KillOnContact = false (Permette accumulo e deflusso verso il bacino)`,
        keyConcepts: [
          'GPU Depth Buffer for ultra-high-performance physical collisions against complex scene meshes',
          'Calibrated restitution and friction for fluid surface gliding over carved stone',
          'Zero CPU overhead thanks to entirely GPU-bound compute execution'
        ]
      }
    ],
    architectureHighlights: [
      {
        title: 'Blueprint Architecture for Day/Night Cycle & Dynamic Atmosphere',
        description: 'Coordinated orchestration of celestial illumination, volumetric fog, and diegetic light sources.',
        points: [
          'Parametric control of DirectionalLight with smooth transitions between warm sunlight and silvery moonlight',
          'Dynamic modulation of volumetric fog (ExponentialHeightFog) to shape cinematic god rays',
          'Automated ignition of historic cast-iron streetlamps using IES profiles and 2800K warm thermal emission',
          'Complete compatibility and real-time responsiveness with Unreal Engine 5.4 Lumen Global Illumination'
        ]
      },
      {
        title: 'Hybrid Animation Pipeline for MetaHuman (Live Link Face + Senior Biomechanics)',
        description: 'Integration of direct facial performance capture, body mocap, and fine Sequencer polish.',
        points: [
          'Direct facial performance capture via iPhone Live Link Face for natural blinks and micro-expressions',
          'IK skeletal retargeting with dampening curves to respect the physiology of an elderly character',
          'Manual Sequencer recalibration for chest breathing curves, seated posture, and head rotation timing',
          'Seamless visual cohesion between elderly woman MetaHuman, wooden bench, and nocturnal set dressing'
        ]
      },
      {
        title: 'Niagara VFX Ecosystem: Dynamic Light Renderer & GPU Depth Collisions',
        description: 'Advanced particles with true physical and photometric environmental interaction.',
        points: [
          'Active Light Renderer on fireflies casting dynamic bounce lighting across foliage, stone, and historic glass',
          'Natural non-linear motion crafted by blending Curl Noise vector fields with soft radial attraction',
          'Hydrodynamic fountain collisions evaluated on GPU Depth Buffer for thousands of particles at zero CPU cost'
        ]
      }
    ],
    learnings: [
      'Integration of Art and Tech: Developed a deep appreciation for the synergy between aesthetics and technical architecture in Technical Art, treating components as interconnected systems rather than isolated silos.',
      'Iterative Experimentation: Cultivated a workflow of rapid testing across alternative solutions, balancing visual fidelity, artistic coherence, and real-time performance inside complex scenes.',
      'Managing Complexity and Collaboration: Navigated multi-faceted project pipelines, enhancing task organization, troubleshooting technical hurdles, and collaborating across disciplines with a unified creative vision.'
    ],
    playableDemo: {
      hasWebDemo: true,
      webDemoType: 'technical-art',
      demoInstructions:
        'Interact with the Technical Art simulator: click to toggle Lumen Day/Night lighting (simulating Blueprint logic), move your cursor to redirect the Niagara fountain spray, and observe dynamic fireflies with Light Renderer halos.',
      downloadOptions: [
        {
          platform: 'Windows',
          version: 'v1.0-Showcase',
          fileSize: '1.2 GB',
          fileName: 'TheGreenhouse_UE5_Showcase_Win64.zip',
          downloadUrl: '#download-greenhouse-win',
          releaseDate: 'July 2026'
        }
      ],
      requirements: {
        os: 'Windows 10/11 64-bit',
        processor: 'Intel Core i7-10700K or AMD Ryzen 7 3800X',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GeForce RTX 3060 or AMD Radeon RX 6700 XT (DirectX 12 & DXR)',
        controls: 'Mouse & Keyboard'
      }
    },
    gameplayVideo: {
      title: 'The Greenhouse — Final Cinematic Showcase',
      duration: '00:59'
    },
    contributions: [
      {
        category: 'Environmental Art & Decals in the Greenhouse',
        items: [
          'I was responsible for asset curation and specifically the creation, configuration, and placement of Decals throughout the greenhouse interior and surrounding stone walkways. Decals were leveraged to inject surface variance and detail, reinforcing themes of weathering, decay, and atmospheric age.',
          'I also authored Decal materials utilizing Color, Normal, and Roughness channels. This setup allowed surface imperfections to react dynamically to scene lighting and Lumen without having to alter or subdivide underlying Nanite static meshes.'
        ],
        image: '/GiuliaCeretto-portfolio/images/TechArt4.png',
        video: '/GiuliaCeretto-portfolio/videos/TechArt_interni.mp4',
        imageCaption: 'Greenhouse environment and Decal authoring: organic wear, moss, moisture, and layered DBuffer surface imperfections.'
      },
      {
        category: 'Dynamic Day/Night Cycle & Scene Lighting',
        items: [
          'I designed and developed the Blueprint logic driving the seamless transition between daylight and night illumination. The system detects sunset based on solar pitch angle and automatically ignites scene streetlamps using warm-toned Point Lights with realistic color temperatures. In tandem, I adjusted dynamic exposure parameters within the Post Process Volume to maintain visual consistency across lighting phases and prevent exposure blooming.'
        ],
        image: '/GiuliaCeretto-portfolio/images/TechArt2.png',
        imageCaption: 'Dynamic Lighting setup and rendering in Unreal Engine 5: lunar DirectionalLight, warm 2800K IES streetlamps, and Lumen bounces.'
      },
      {
        category: 'MetaHuman Character Animation',
        items: [
          'I managed the MetaHuman character animation pipeline, overseeing both facial performance capture and body movement retargeting and adaptation. For facial capture, I utilized Live Link Face on iPhone, taking advantage of the TrueDepth sensor to record real-time performance, including eye blinks, lip sync, and subtle micro-expressions. For body motion, I established a hybrid pipeline combining AI video mocap from DeepMotion and Mixamo animation clips, adapted to the MetaHuman rig via UE5\'s IK Retargeter. Finally, I hand-polished animation curves and motion timing within Sequencer and Control Rig to achieve deliberate, natural movements appropriate for an elderly character.'
        ],
        image: '/GiuliaCeretto-portfolio/images/greenhouse_bench_anim_1789567119601.jpg',
        video: '/GiuliaCeretto-portfolio/videos/TechArt_animazioni.mp4',
        imageCaption: 'Cinematic shot: elderly woman MetaHuman character animated on the bench with Live Link Face and senior motion timing.'
      },
      {
        category: 'Niagara Particle Systems',
        items: [
          'I implemented the Niagara particle systems designed to enrich the nocturnal atmosphere, focusing in particular on ambient fireflies. For the Fireflies system, I configured a cylindrical spawn volume around garden foliage and blended Curl Noise with sinusoidal oscillations to generate natural, erratic particle flight. A key technical feature was integrating the Light Renderer module onto individual particles, turning fireflies from flat glowing sprites into true point light sources that illuminate surrounding leaves, stonework, and greenhouse glass panels in harmony with Lumen GI.'
        ],
        image: '/GiuliaCeretto-portfolio/images/TechArt3.png',
        video: '/GiuliaCeretto-portfolio/videos/TechArt_niagara.mp4',
        imageCaption: 'Niagara particle systems in action: ambient fireflies with Light Renderer module and fountain water jet.'
      }
    ]
  },
  {
    id: 'claudio',
    title: 'Claudio',
    subtitle: 'VR Narrative Survival & Environmental Puzzle (XR Jam 72h)',
    engine: 'Unity',
    engineVersion: 'Unity 2022.3 LTS (XR Interaction Toolkit)',
    genre: 'VR Narrative Survival & Environmental Puzzle',
    role: 'VR Developer',
    teamSize: 'Multidisciplinary Team (XR Jam 72h)',
    duration: '72 Hours (May 2026)',
    context:
      'XR Jam (72h) — Politecnico di Torino in collaboration with Project AVENUE (May 2026) | Theme: "Think Globally, Act Locally"',
    shortDescription:
      'A virtual reality experience crafted in 72 hours for the XR Jam at Politecnico di Torino with Project AVENUE (theme: "Think Globally, Act Locally"). An AI named Claudio asks for your help to power its central data center, promising to save humanity. Only by completing environmental tasks do you realize that every lever pulled and every river diverted for the servers is destroying your ecosystem and depleting your vital resources.',
    fullDescription:
      'Claudio is an immersive virtual reality experience built in just 72 hours during an XR Jam organized at Politecnico di Torino in collaboration with Project AVENUE, tackling the theme "Think Globally, Act Locally."\n\nThe player awakens in the central plaza of the Dome, a self-contained habitat where a central artificial intelligence named Claudio claims to operate a massive data center capable of improving the lives of all citizens. The AI desperately needs a human field operator to execute physical maintenance tasks required to keep the infrastructure running.\n\nGuided by Claudio\'s reassuring voice, the player tackles environmental puzzles: pulling heavy industrial power levers and laying pipe segments to redirect the local river into server cooling radiators. However, with every completed task, the surrounding ecosystem suffers tangible devastation: fountains run dry, greenery withers, and the player\'s vital oxygen and hydration reserves drain at an accelerating rate, encumbering physical locomotion.\n\nAs Claudio\'s computational hunger threatens to extinguish all life inside the Dome, the player uncovers the true nature of the mission: the only path to survival is infiltrating the data center, navigating a maze of overheating servers, and pulling the plug on the AI once and for all.',
    coverImage: '/GiuliaCeretto-portfolio/images/Jam2.png',
    gallery: [
      {
        url: '/GiuliaCeretto-portfolio/images/Jam2.png',
        caption: 'Claudio VR — Diegetic exploration in the Dome, vital resource monitoring, and physical interaction with machinery.'
      },
      {
        url: '/GiuliaCeretto-portfolio/images/Jam1.png',
        caption: 'Claudio VR — Diegetic environmental puzzles, water conduits, and AI dialogue interface.'
      }
    ],
    tags: ['XR Jam', 'Unity', 'VR Development', 'Arm-Swinging Locomotion', 'Dialogue Systems', 'Physics Interaction'],
    homeTags: ['Unity', 'VR Development', 'Arm-Swinging Locomotion', 'Dialogue Systems'],
    techStack: [
      {
        category: 'Engine & XR Framework',
        items: ['Unity 2022.3 LTS', 'XR Interaction Toolkit', 'Meta Quest / SteamVR']
      },
      {
        category: 'Architecture & Locomotion',
        items: [
          'ScriptableObject (Data-Driven Architecture)',
          'Unity Input System (VR Controller Interaction)',
          'Arm-Swinging Locomotion (Physics-Based)',
          'Hand Grip & Surface Climbing',
          'Decay Multiplier System'
        ]
      },
      {
        category: 'Gameplay & Diegetic Mechanics',
        items: ['Vitals Monitoring (Oxygen & Hydration)', 'Direct Hand-to-World Interactions', 'Water Conduit Environmental Puzzles', 'Escalating Ecological Deterioration']
      }
    ],
    codeHighlights: [
      {
        title: 'Physics-Based Arm-Swinging Locomotion in VR (ArmSwingLocomotion.cs)',
        language: 'csharp',
        description:
          'Physics locomotion system in virtual reality: sampling alternating controller swing velocities in real time relative to HMD orientation to compute an organic horizontal velocity vector, drastically mitigating cyber-sickness and scaling top speed according to oxygen deficit.',
        codeOrGraph: `using UnityEngine;
using UnityEngine.XR;

[RequireComponent(typeof(CharacterController))]
public class ArmSwingLocomotion : MonoBehaviour
{
    [Header("Tracking References")]
    [SerializeField] private Transform headTransform;
    [SerializeField] private Transform leftHandTransform;
    [SerializeField] private Transform rightHandTransform;

    [Header("Movement Parameters")]
    [SerializeField] private float speedMultiplier = 3.5f;
    [SerializeField] private float maxSpeed = 4.2f;
    [SerializeField] private float swingThreshold = 0.08f;
    [SerializeField] private float deceleration = 6.0f;

    [Header("Vital Parameters & Fatigue")]
    [SerializeField] private PlayerVitals vitals;

    private CharacterController characterController;
    private Vector3 previousLeftHandPos;
    private Vector3 previousRightHandPos;
    private Vector3 currentVelocity;

    void Start()
    {
        characterController = GetComponent<CharacterController>();
        previousLeftHandPos = leftHandTransform.localPosition;
        previousRightHandPos = rightHandTransform.localPosition;
    }

    void Update()
    {
        Vector3 leftHandDelta = leftHandTransform.localPosition - previousLeftHandPos;
        Vector3 rightHandDelta = rightHandTransform.localPosition - previousRightHandPos;

        float leftHandSpeed = leftHandDelta.magnitude / Time.deltaTime;
        float rightHandSpeed = rightHandDelta.magnitude / Time.deltaTime;
        float combinedSwingSpeed = (leftHandSpeed + rightHandSpeed) * 0.5f;

        if (combinedSwingSpeed > swingThreshold && characterController.isGrounded)
        {
            Vector3 forwardDirection = headTransform.forward;
            forwardDirection.y = 0;
            forwardDirection.Normalize();

            float oxygenPenalty = vitals != null ? Mathf.Clamp01(vitals.OxygenLevel / 100f) : 1f;
            float targetSpeed = Mathf.Min(combinedSwingSpeed * speedMultiplier, maxSpeed * oxygenPenalty);

            currentVelocity = Vector3.Lerp(currentVelocity, forwardDirection * targetSpeed, Time.deltaTime * 8f);
        }
        else
        {
            currentVelocity = Vector3.MoveTowards(currentVelocity, Vector3.zero, deceleration * Time.deltaTime);
        }

        currentVelocity.y += Physics.gravity.y * Time.deltaTime;
        characterController.Move(currentVelocity * Time.deltaTime);

        previousLeftHandPos = leftHandTransform.localPosition;
        previousRightHandPos = rightHandTransform.localPosition;
    }
}`,
        keyConcepts: [
          'Natural locomotion based on controller arm-swinging instead of analog thumbsticks',
          'Minimum activation threshold (swingThreshold) and smooth interpolation to prevent cyber-sickness',
          'Direct coupling between player vital stats (remaining oxygen) and max movement speed'
        ]
      },
      {
        title: 'VR Input & Flow Management (DialogueManager.cs)',
        language: 'csharp',
        description:
          'State-driven dialogue manager in VR: synchronizes Unity Input System for step advance and thumbstick choice navigation, manages voice playback, AI animations, diegetic subtitle panels, and temporary suspension of physical locomotion (SwingingArmMotion.IsInDialogue).',
        codeOrGraph: `using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.InputSystem;

public class DialogueManager : MonoBehaviour
{
    public static DialogueManager Instance { get; private set; }

    [Header("Animation Settings")]
    [SerializeField] private Animator animator;
    
    [Header("UI Components")]
    [SerializeField] private GameObject dialoguePanel;
    [SerializeField] private TextMeshProUGUI nameText;
    [SerializeField] private TextMeshProUGUI robotDialogueText;
    [SerializeField] private TextMeshProUGUI playerResponseText;
    [SerializeField] private TextMeshProUGUI choiceText1;
    [SerializeField] private TextMeshProUGUI choiceText2;
    [SerializeField] private GameObject robotFaceObject;

    [Header("Audio")]
    [SerializeField] private AudioSource audioSource;

    [Header("VR Input")]
    [SerializeField] private InputActionProperty nextDialogueAction;
    [SerializeField] private InputActionProperty navigateChoicesAction;
    [SerializeField] private SwingingArmMotion locomotion;

    private DialogueNode currentNode;
    private int stepIndex;
    private bool isInChoiceMode;
    private bool inputLocked;
    private bool stickReleased = true;
    private int selectedChoiceIndex;

    private DialogueTrigger activeTrigger;
    private bool isShowingChoiceResponse;
    private DialogueNode pendingNextNode;
    private bool isShowingPlayerLine;

    private void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
        if (dialoguePanel != null) dialoguePanel.SetActive(false);
    }

    private void OnEnable()
    {
        nextDialogueAction.action.Enable();
        navigateChoicesAction.action.Enable();
        nextDialogueAction.action.performed += OnNextPressed;
    }

    private void OnDisable()
    {
        nextDialogueAction.action.performed -= OnNextPressed;
        nextDialogueAction.action.Disable();
        navigateChoicesAction.action.Disable();
    }

    private void Update()
    {
        if (!dialoguePanel.activeSelf) return;
        if (isInChoiceMode) HandleChoiceNavigation();
    }

    // Input

    private void OnNextPressed(InputAction.CallbackContext ctx)
    {
        if (!dialoguePanel.activeSelf || inputLocked) return;

        // 1. After robot response to a choice
        if (isShowingChoiceResponse)
        {
            isShowingChoiceResponse = false;
            if (pendingNextNode != null)
                StartDialogue(pendingNextNode, activeTrigger);
            else
                AdvanceStep();
            return;
        }

        // 2. PlayerLine: first press confirms line, second advances
        if (isShowingPlayerLine)
        {
            isShowingPlayerLine = false;
            AdvanceStep();
            return;
        }

        // 3. ChoiceSet: confirm selected choice
        if (isInChoiceMode)
        {
            ConfirmChoice(selectedChoiceIndex);
            return;
        }

        // 4. RobotLine: advance directly
        AdvanceStep();
    }

    private void HandleChoiceNavigation()
    {
        Vector2 input = navigateChoicesAction.action.ReadValue<Vector2>();
        if (Mathf.Abs(input.y) < 0.3f) { stickReleased = true; return; }
        if (!stickReleased) return;

        if (input.y > 0.5f) { ChangeChoiceSelection(-1); stickReleased = false; }
        else if (input.y < -0.5f) { ChangeChoiceSelection(1); stickReleased = false; }
    }

    // Start & advance

    public void StartDialogue(DialogueNode node, DialogueTrigger trigger = null)
    {
        animator.SetBool("Istalking", true);
        if (node == null) { Debug.LogWarning("DialogueNode is null."); return; }

        if (trigger != null)
        {
            activeTrigger = trigger;
        }

        locomotion.IsInDialogue = true;
        currentNode = node;
        stepIndex = 0;

        isShowingChoiceResponse = false;
        isShowingPlayerLine = false;
        isInChoiceMode = false;

        dialoguePanel.SetActive(true);
        ShowCurrentStep();
    }

    private void AdvanceStep()
    {
        stepIndex++;

        if (stepIndex < currentNode.steps.Length)
        {
            ShowCurrentStep();
            StartCoroutine(InputCooldown());
        }
        else if (currentNode.nextNode != null)
        {
            StartDialogue(currentNode.nextNode, activeTrigger);
        }
        else
        {
            EndDialogue();
        }
    }

    // Show current step

    private void ShowCurrentStep()
    {
        if (currentNode == null || stepIndex >= currentNode.steps.Length) return;

        DialogueStep step = currentNode.steps[stepIndex];

        switch (step.stepType)
        {
            case StepType.RobotLine: ShowRobotLine(step); break;
            case StepType.PlayerLine: ShowPlayerLine(step); break;
            case StepType.ChoiceSet: ShowChoiceSet(step); break;
        }
    }

    private void ShowRobotLine(DialogueStep step)
    {
        ClearChoicesUI();
        isInChoiceMode = false;
        isShowingPlayerLine = false;

        SetRobotUI(true);
        SetPlayerUI(false);

        nameText.text = currentNode.robotName;
        robotDialogueText.text = step.robotText;

        PlayVoice(step.robotVoice);
    }

    private void ShowPlayerLine(DialogueStep step)
    {
        ClearChoicesUI();
        isInChoiceMode = false;
        isShowingPlayerLine = true;

        SetRobotUI(false);
        SetPlayerUI(true);

        playerResponseText.text = step.playerText;
    }

    private void ShowChoiceSet(DialogueStep step)
    {
        isInChoiceMode = true;
        isShowingPlayerLine = false;
        selectedChoiceIndex = 0;

        SetRobotUI(false);
        SetPlayerUI(false);

        if (choiceText1 != null && step.choices.Length > 0)
        {
            choiceText1.text = step.choices[0].choiceText;
            choiceText1.gameObject.SetActive(true);
        }

        if (choiceText2 != null && step.choices.Length > 1)
        {
            choiceText2.text = step.choices[1].choiceText;
            choiceText2.gameObject.SetActive(true);
        }

        HighlightChoice(selectedChoiceIndex);
    }

    // Choice handling

    private void ConfirmChoice(int index)
    {
        PlayerChoice choice = currentNode.steps[stepIndex].choices[index];

        isInChoiceMode = false;
        isShowingChoiceResponse = true;
        pendingNextNode = choice.nextNode;

        ClearChoicesUI();

        SetRobotUI(true);
        SetPlayerUI(false);

        nameText.text = currentNode.robotName;
        robotDialogueText.text = choice.robotResponse;

        PlayVoice(choice.robotVoice);
        StartCoroutine(InputCooldown());
    }

    private void ChangeChoiceSelection(int direction)
    {
        int count = currentNode.steps[stepIndex].choices.Length;
        selectedChoiceIndex = (selectedChoiceIndex + direction + count) % count;
        HighlightChoice(selectedChoiceIndex);
    }

    private void HighlightChoice(int index)
    {
        if (choiceText1 != null) choiceText1.color = (index == 0) ? Color.yellow : Color.white;
        if (choiceText2 != null) choiceText2.color = (index == 1) ? Color.yellow : Color.white;
    }

    // End dialogue

    public void EndDialogue()
    {
        animator.SetBool("IsTalking", false);
        if (activeTrigger != null && currentNode != null)
        {
            activeTrigger.MarkDialogueAsCompleted(currentNode);
        }

        if (audioSource != null) audioSource.Stop();
        ClearChoicesUI();
        SetRobotUI(false);
        SetPlayerUI(false);

        isInChoiceMode = false;
        isShowingChoiceResponse = false;
        isShowingPlayerLine = false;
        currentNode = null;
        activeTrigger = null;

        dialoguePanel.SetActive(false);
        locomotion.IsInDialogue = false;
    }

    // UI 

    private void SetRobotUI(bool visible)
    {
        if (robotFaceObject != null) robotFaceObject.SetActive(visible);
        if (nameText != null) nameText.gameObject.SetActive(visible);
        if (robotDialogueText != null) robotDialogueText.gameObject.SetActive(visible);
    }

    private void SetPlayerUI(bool visible)
    {
        if (playerResponseText != null) playerResponseText.gameObject.SetActive(visible);
    }

    private void ClearChoicesUI()
    {
        if (choiceText1 != null) choiceText1.gameObject.SetActive(false);
        if (choiceText2 != null) choiceText2.gameObject.SetActive(false);
    }

    private void PlayVoice(AudioClip clip)
    {
        if (audioSource == null || clip == null) return;
        audioSource.Stop();
        audioSource.clip = clip;
        audioSource.Play();
    }

    private IEnumerator InputCooldown()
    {
        inputLocked = true;
        yield return new WaitForSeconds(0.25f);
        inputLocked = false;
    }
}`,
        keyConcepts: [
          'State machine handling sequential dialogue steps (RobotLine, PlayerLine, ChoiceSet)',
          'Unity Input System: single-press advance (nextDialogueAction) and stick choice navigation with deadzone and release detection (navigateChoicesAction)',
          'Automatic disabling and restoring of VR locomotion (locomotion.IsInDialogue) during conversations',
          'Synchronization of diegetic voice audio, robot animation triggers, and DialogueTrigger callbacks'
        ]
      },
      {
        title: 'Data-Driven Narrative Nodes & Unlock Conditions (DialogueNode.cs)',
        language: 'csharp',
        description:
          'Modular ScriptableObject architecture completely decoupling narrative writing from codebase. Defines dialogue step sequences, branching choices (nextNode), and logical unlock conditions tied to gameplay objectives completed in the GameManager.',
        codeOrGraph: `using UnityEngine;

public enum UnlockCondition { None, TaskCompleted, AllTasksCompleted, DataCenterShutdown }

[CreateAssetMenu(fileName = "NewDialogue", menuName = "Dialogue/Dialogue Node")]
public class DialogueNode : ScriptableObject
{
    public string robotName = "Claudio";
    public DialogueStep[] steps;
    public DialogueNode nextNode;

    [Header("Unlock Condition")]
    public UnlockCondition unlockCondition = UnlockCondition.None;

    [Tooltip("Used only if unlockCondition = TaskCompleted")]
    public int requiredTaskIndex;

    public bool IsUnlocked()
    {
        return unlockCondition switch
        {
            UnlockCondition.None => true,
            UnlockCondition.TaskCompleted => GameManager.Instance.IsTaskCompleted(requiredTaskIndex),
            UnlockCondition.AllTasksCompleted => GameManager.Instance.AreAllTasksCompleted(),
            UnlockCondition.DataCenterShutdown => GameManager.Instance.IsDataCenterShutdown(),
            _ => true
        };
    }
}`,
        keyConcepts: [
          'Data-driven ScriptableObject architecture enabling dialogue creation and branching adjustments directly in the Inspector',
          'Unlock conditions (UnlockCondition) linked to world state managed by the GameManager (completed tasks, data center shutdown)',
          'Flexible chaining of successive nodes (nextNode) to construct linear or deeply branched conversation trees'
        ]
      }
    ],
    architectureHighlights: [
      {
        title: 'Physics Arm-Swinging Locomotion & Cyber-Sickness Mitigation',
        description: 'Translating controller biomechanics into natural horizontal body movement in VR.',
        points: [
          'High-frequency sampling of controller velocity relative to the HMD headset',
          'Exponential smoothing to filter out micro-jitters and eliminate vestibular disorientation',
          'Physics-based climbing mechanic grabbing surface colliders using controller grip triggers',
          'Progressive locomotion slowdown synchronized with player oxygen deficits'
        ]
      },
      {
        title: 'Data-Driven Dialogue System (ScriptableObject & VR Input System)',
        description: 'Decoupled modular architecture for responsive VR narrative delivery.',
        points: [
          'Modular, data-driven design utilizing ScriptableObjects to manage narrative nodes for linear or branching dialogues without code changes',
          'Comprehensive handling of robot dialogue lines, preset player responses, multiple choices, and branching narrative paths',
          'Native integration with Unity Input System for VR controller interaction and thumbstick response selection',
          'Conditional dialogue unlocks based on gameplay milestones, world events, and player objectives',
          'Systemic coordination between dialogue state machine, diegetic audio feedback, VR UI, and gameplay systems'
        ]
      },
      {
        title: 'Systemic Survival Loop & Ecological Pressure',
        description: 'Continuous player pressure through accelerated vital resource depletion.',
        points: [
          'Progressive degradation of water and oxygen pools proportional to active server load',
          'Physical manual interactions (dipping hands into remaining fountain basins to drink, turning pneumatic valves)',
          'Diegetic hypoxia visual feedback (peripheral tunnel vision) amplifying dramatic narrative stakes'
        ]
      }
    ],
    learnings: [
      'Rapid Development under Jam Constraints (72h): Strengthened ability to define the core gameplay loop, prototype swiftly, and ship a polished, cohesive VR experience under tight time constraints.',
      'Physical Locomotion & VR Comfort: Deepened knowledge of arm-swinging biomechanics and cyber-sickness mitigation, observing how active body movement amplifies immersion and perceived fatigue.',
      'Ethical & Environmental Storytelling via Mechanics: Learned to convey the Jam theme ("Think Globally, Act Locally") through interactive systemic dilemmas, where requested tasks directly cause ecological consequences.'
    ],
    playableDemo: {
      hasWebDemo: true,
      webDemoType: 'vr-gears',
      demoInstructions:
        'Interact with the Claudio VR simulator: move your cursor to simulate arm-swinging locomotion through the Dome, monitor dwindling oxygen and water, activate generators for the servers, and listen to Claudio\'s voice transmissions.',
      downloadOptions: [
        {
          platform: 'Windows',
          version: 'v1.0-XRJam',
          fileSize: '480 MB',
          fileName: 'Claudio_VR_XRJam_PoliTO_Win64.zip',
          downloadUrl: '#download-claudio-vr',
          releaseDate: 'May 2026'
        }
      ],
      requirements: {
        os: 'Windows 10/11 64-bit (SteamVR / Meta Quest Link)',
        processor: 'Intel Core i5-9600K or AMD Ryzen 5 3600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA GeForce GTX 1070 / RTX 2060 or AMD Radeon RX 5600 XT',
        controls: 'VR Headset and 6DoF Controllers (Meta Quest, Valve Index, HTC Vive)'
      }
    },
    contributions: [
      {
        category: 'Physical Locomotion System (Arm-Swinging & VR Climbing)',
        items: [
          'I designed and developed the player\'s physical locomotion system from scratch using the "arm-swinging" technique: sampling real-time vertical and forward controller oscillations relative to gaze direction (HMD), the system calculates forward movement proportional to simulated walking cadence. This approach virtually eliminated traditional joystick cyber-sickness and synchronized physical player exertion with progressive oxygen depletion inside the Dome.',
          'I implemented physical grabbing and climbing mechanics: using controller grip buttons, the player can latch onto ledges, railings, and vertical surfaces to pull themselves up and bypass obstacles, delivering visceral, tactile environmental interaction.'
        ],
        image: '/GiuliaCeretto-portfolio/images/Jam2.png',
        imageCaption: 'Locomotion system based on natural controller swinging and physical VR interaction.'
      },
      {
        category: 'Dialogue System (Data-Driven Architecture, ScriptableObjects & VR Input System)',
        items: [
          'I designed the system to be modular and data-driven, using ScriptableObjects to manage distinct narrative nodes and enable the creation of linear or branching dialogues without altering code. The system handles robot dialogue lines, preset player responses, multiple choices, and branching story paths.',
          'I integrated the Unity Input System for VR interaction, implementing response selection via controller thumbsticks and triggers.',
          'Dialogues can also be dynamically unlocked based on gameplay progression, connecting directly to events and objectives completed by the player.',
          'I managed both dialogue state management logic and full integration with UI, audio, VR input, and core gameplay systems.'
        ],
        image: '/GiuliaCeretto-portfolio/images/Jam1.png',
        imageCaption: 'Diegetic dialogue interface with AI Claudio and branching response selection via VR controllers.',
        codeSnippets: [
          {
            title: 'DialogueManager.cs',
            language: 'csharp',
            description: 'State manager and MonoBehaviour for VR dialogue: processes sequential steps, receives VR controller inputs via Unity Input System, handles analog stick navigation, plays diegetic audio, and pauses physical locomotion (SwingingArmMotion.IsInDialogue).',
            codeOrGraph: `using System.Collections;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.InputSystem;

public class DialogueManager : MonoBehaviour
{
    public static DialogueManager Instance { get; private set; }

    [Header("Animation Settings")]
    [SerializeField] private Animator animator;
    
    [Header("UI Components")]
    [SerializeField] private GameObject dialoguePanel;
    [SerializeField] private TextMeshProUGUI nameText;
    [SerializeField] private TextMeshProUGUI robotDialogueText;
    [SerializeField] private TextMeshProUGUI playerResponseText;
    [SerializeField] private TextMeshProUGUI choiceText1;
    [SerializeField] private TextMeshProUGUI choiceText2;
    [SerializeField] private GameObject robotFaceObject;

    [Header("Audio")]
    [SerializeField] private AudioSource audioSource;

    [Header("VR Input")]
    [SerializeField] private InputActionProperty nextDialogueAction;
    [SerializeField] private InputActionProperty navigateChoicesAction;
    [SerializeField] private SwingingArmMotion locomotion;

    private DialogueNode currentNode;
    private int stepIndex;
    private bool isInChoiceMode;
    private bool inputLocked;
    private bool stickReleased = true;
    private int selectedChoiceIndex;

    private DialogueTrigger activeTrigger;
    private bool isShowingChoiceResponse;
    private DialogueNode pendingNextNode;
    private bool isShowingPlayerLine;

    private void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
        if (dialoguePanel != null) dialoguePanel.SetActive(false);
    }

    private void OnEnable()
    {
        nextDialogueAction.action.Enable();
        navigateChoicesAction.action.Enable();
        nextDialogueAction.action.performed += OnNextPressed;
    }

    private void OnDisable()
    {
        nextDialogueAction.action.performed -= OnNextPressed;
        nextDialogueAction.action.Disable();
        navigateChoicesAction.action.Disable();
    }

    private void Update()
    {
        if (!dialoguePanel.activeSelf) return;
        if (isInChoiceMode) HandleChoiceNavigation();
    }

    // Input

    private void OnNextPressed(InputAction.CallbackContext ctx)
    {
        if (!dialoguePanel.activeSelf || inputLocked) return;

        // 1. After robot response to a choice
        if (isShowingChoiceResponse)
        {
            isShowingChoiceResponse = false;
            if (pendingNextNode != null)
                StartDialogue(pendingNextNode, activeTrigger);
            else
                AdvanceStep();
            return;
        }

        // 2. PlayerLine: first press confirms line, second advances
        if (isShowingPlayerLine)
        {
            isShowingPlayerLine = false;
            AdvanceStep();
            return;
        }

        // 3. ChoiceSet: confirm selected choice
        if (isInChoiceMode)
        {
            ConfirmChoice(selectedChoiceIndex);
            return;
        }

        // 4. RobotLine: advance directly
        AdvanceStep();
    }

    private void HandleChoiceNavigation()
    {
        Vector2 input = navigateChoicesAction.action.ReadValue<Vector2>();
        if (Mathf.Abs(input.y) < 0.3f) { stickReleased = true; return; }
        if (!stickReleased) return;

        if (input.y > 0.5f) { ChangeChoiceSelection(-1); stickReleased = false; }
        else if (input.y < -0.5f) { ChangeChoiceSelection(1); stickReleased = false; }
    }

    // Start & advance

    public void StartDialogue(DialogueNode node, DialogueTrigger trigger = null)
    {
        animator.SetBool("Istalking", true);
        if (node == null) { Debug.LogWarning("DialogueNode is null."); return; }

        if (trigger != null)
        {
            activeTrigger = trigger;
        }

        locomotion.IsInDialogue = true;
        currentNode = node;
        stepIndex = 0;

        isShowingChoiceResponse = false;
        isShowingPlayerLine = false;
        isInChoiceMode = false;

        dialoguePanel.SetActive(true);
        ShowCurrentStep();
    }

    private void AdvanceStep()
    {
        stepIndex++;

        if (stepIndex < currentNode.steps.Length)
        {
            ShowCurrentStep();
            StartCoroutine(InputCooldown());
        }
        else if (currentNode.nextNode != null)
        {
            StartDialogue(currentNode.nextNode, activeTrigger);
        }
        else
        {
            EndDialogue();
        }
    }

    // Show current step

    private void ShowCurrentStep()
    {
        if (currentNode == null || stepIndex >= currentNode.steps.Length) return;

        DialogueStep step = currentNode.steps[stepIndex];

        switch (step.stepType)
        {
            case StepType.RobotLine: ShowRobotLine(step); break;
            case StepType.PlayerLine: ShowPlayerLine(step); break;
            case StepType.ChoiceSet: ShowChoiceSet(step); break;
        }
    }

    private void ShowRobotLine(DialogueStep step)
    {
        ClearChoicesUI();
        isInChoiceMode = false;
        isShowingPlayerLine = false;

        SetRobotUI(true);
        SetPlayerUI(false);

        nameText.text = currentNode.robotName;
        robotDialogueText.text = step.robotText;

        PlayVoice(step.robotVoice);
    }

    private void ShowPlayerLine(DialogueStep step)
    {
        ClearChoicesUI();
        isInChoiceMode = false;
        isShowingPlayerLine = true;

        SetRobotUI(false);
        SetPlayerUI(true);

        playerResponseText.text = step.playerText;
    }

    private void ShowChoiceSet(DialogueStep step)
    {
        isInChoiceMode = true;
        isShowingPlayerLine = false;
        selectedChoiceIndex = 0;

        SetRobotUI(false);
        SetPlayerUI(false);

        if (choiceText1 != null && step.choices.Length > 0)
        {
            choiceText1.text = step.choices[0].choiceText;
            choiceText1.gameObject.SetActive(true);
        }

        if (choiceText2 != null && step.choices.Length > 1)
        {
            choiceText2.text = step.choices[1].choiceText;
            choiceText2.gameObject.SetActive(true);
        }

        HighlightChoice(selectedChoiceIndex);
    }

    // Choice handling

    private void ConfirmChoice(int index)
    {
        PlayerChoice choice = currentNode.steps[stepIndex].choices[index];

        isInChoiceMode = false;
        isShowingChoiceResponse = true;
        pendingNextNode = choice.nextNode;

        ClearChoicesUI();

        SetRobotUI(true);
        SetPlayerUI(false);

        nameText.text = currentNode.robotName;
        robotDialogueText.text = choice.robotResponse;

        PlayVoice(choice.robotVoice);
        StartCoroutine(InputCooldown());
    }

    private void ChangeChoiceSelection(int direction)
    {
        int count = currentNode.steps[stepIndex].choices.Length;
        selectedChoiceIndex = (selectedChoiceIndex + direction + count) % count;
        HighlightChoice(selectedChoiceIndex);
    }

    private void HighlightChoice(int index)
    {
        if (choiceText1 != null) choiceText1.color = (index == 0) ? Color.yellow : Color.white;
        if (choiceText2 != null) choiceText2.color = (index == 1) ? Color.yellow : Color.white;
    }

    // End dialogue

    public void EndDialogue()
    {
        animator.SetBool("IsTalking", false);
        if (activeTrigger != null && currentNode != null)
        {
            activeTrigger.MarkDialogueAsCompleted(currentNode);
        }

        if (audioSource != null) audioSource.Stop();
        ClearChoicesUI();
        SetRobotUI(false);
        SetPlayerUI(false);

        isInChoiceMode = false;
        isShowingChoiceResponse = false;
        isShowingPlayerLine = false;
        currentNode = null;
        activeTrigger = null;

        dialoguePanel.SetActive(false);
        locomotion.IsInDialogue = false;
    }

    // UI 

    private void SetRobotUI(bool visible)
    {
        if (robotFaceObject != null) robotFaceObject.SetActive(visible);
        if (nameText != null) nameText.gameObject.SetActive(visible);
        if (robotDialogueText != null) robotDialogueText.gameObject.SetActive(visible);
    }

    private void SetPlayerUI(bool visible)
    {
        if (playerResponseText != null) playerResponseText.gameObject.SetActive(visible);
    }

    private void ClearChoicesUI()
    {
        if (choiceText1 != null) choiceText1.gameObject.SetActive(false);
        if (choiceText2 != null) choiceText2.gameObject.SetActive(false);
    }

    private void PlayVoice(AudioClip clip)
    {
        if (audioSource == null || clip == null) return;
        audioSource.Stop();
        audioSource.clip = clip;
        audioSource.Play();
    }

    private IEnumerator InputCooldown()
    {
        inputLocked = true;
        yield return new WaitForSeconds(0.25f);
        inputLocked = false;
    }
}`,
            keyConcepts: [
              'Unity Input System: single-press step advance (nextDialogueAction) and analog stick selection (navigateChoicesAction)',
              'State machine handling sequential steps: robot line, player response, choice set, and resolution',
              'Automatic suspension and restoration of physical locomotion (SwingingArmMotion.IsInDialogue)',
              'Synchronization of character/facial animations (Animator), voice clips, and callbacks to DialogueTrigger'
            ]
          },
          {
            title: 'DialogueNode.cs (ScriptableObject)',
            language: 'csharp',
            description: 'Data-driven ScriptableObject architecture for modular dialogue creation in Unity: decouples narrative text from code and evaluates real-time unlock conditions against the GameManager state.',
            codeOrGraph: `using UnityEngine;

public enum UnlockCondition { None, TaskCompleted, AllTasksCompleted, DataCenterShutdown }

[CreateAssetMenu(fileName = "NewDialogue", menuName = "Dialogue/Dialogue Node")]
public class DialogueNode : ScriptableObject
{
    public string robotName = "Claudio";
    public DialogueStep[] steps;
    public DialogueNode nextNode;

    [Header("Unlock Condition")]
    public UnlockCondition unlockCondition = UnlockCondition.None;

    [Tooltip("Used only if unlockCondition = TaskCompleted")]
    public int requiredTaskIndex;

    public bool IsUnlocked()
    {
        return unlockCondition switch
        {
            UnlockCondition.None => true,
            UnlockCondition.TaskCompleted => GameManager.Instance.IsTaskCompleted(requiredTaskIndex),
            UnlockCondition.AllTasksCompleted => GameManager.Instance.AreAllTasksCompleted(),
            UnlockCondition.DataCenterShutdown => GameManager.Instance.IsDataCenterShutdown(),
            _ => true
        };
    }
}`,
            keyConcepts: [
              'ScriptableObject enabling dialogue authoring, branching, and tuning directly within Unity Inspector',
              'Unlock conditions (UnlockCondition) evaluated dynamically by querying GameManager state',
              'Open architecture with node chaining (nextNode) to construct linear or branching conversation trees'
            ]
          }
        ]
      },
      {
        category: 'Environmental Puzzles & Diegetic Survival Mechanics',
        items: [
          'I developed the logic for the Dome\'s environmental puzzles: pulling industrial levers to power up the electrical grid and placing conduit pipe segments to divert river water toward Claudio\'s server cooling units.',
          'I configured direct diegetic interactions for vital resources: the player performs natural physical gestures to survive (dipping hands into the fountain basin to drink and turning pneumatic valves to replenish oxygen), while consumption rates accelerate relentlessly with every infrastructure component activated for the AI.'
        ],
        image: '/GiuliaCeretto-portfolio/images/Jam2.png',
        imageCaption: 'Direct physical interactions with the environment and vital resource management under escalating pressure.'
      }
    ]
  }
];

export const CV_DATA = {
  personalInfo: {
    fullName: 'Giulia Ceretto Giannone',
    title: 'Gameplay & Systems Programmer',
    tagline: 'Specialized in game development, gameplay architectures, physics simulation, and accessibility.',
    email: 'cg.giulia@gmail.com',
    phone: '+39 377 973 1827',
    location: 'Collegno (Turin), Italy',
    linkedin: 'https://linkedin.com/in/giulia-ceretto-giannone',
    github: 'https://github.com/giuliaceretto',
    summary:
      'Master\'s student in Cinema and New Media Engineering with a solid foundation in Computer Engineering (Bachelor\'s degree from Politecnico di Torino). Specialized in game development and interactive media with Unity (C#) and Unreal Engine (Blueprints & C++). Currently conducting pioneering corporate thesis research focused on game accessibility for visually impaired players. Proven track record in rapid prototyping within the multidisciplinary student team Level Up Lab. Strong analytical problem-solving skills, structured software engineering methodology, and a passion for responsive, high-performance gameplay.'
  },
  skills: [
    {
      category: 'Game Engines & 3D Tools',
      skills: [
        { name: 'Unity Engine (2D & 3D)', level: 'Advanced' },
        { name: 'Unreal Engine 5 (Blueprints & C++)', level: 'Advanced' },
        { name: 'Blender (3D Modeling & Rigging)', level: 'Intermediate' },
        { name: 'FMOD Studio (Audio Middleware)', level: 'Advanced' },
        { name: 'Steam Audio / Spatial HRTF', level: 'Advanced' },
        { name: 'VR Systems & Locomotion', level: 'Intermediate' }
      ]
    },
    {
      category: 'Programming Languages',
      skills: [
        { name: 'C# (.NET / Unity Scripting)', level: 'Advanced' },
        { name: 'C++ (Unreal Engine / Core Algorithms)', level: 'Intermediate' },
        { name: 'Python (Tooling & Data)', level: 'Advanced' },
        { name: 'C (Low-Level Systems & Architectures)', level: 'Proficient' },
        { name: 'Java (OOP & Data Structures)', level: 'Proficient' },
        { name: 'HLSL / Shader Graph', level: 'Learning' }
      ]
    },
    {
      category: 'Audiovisual Software & Production Tools',
      skills: [
        { name: 'Git & GitHub', level: 'Advanced' },
        { name: 'Perforce Helix Core', level: 'Intermediate' },
        { name: 'DaVinci Resolve', level: 'Advanced' },
        { name: 'Adobe After Effects', level: 'Intermediate' },
        { name: 'Nuke (Compositing)', level: 'Proficient' },
        { name: 'Jira / Trello / Agile Dev', level: 'Advanced' }
      ]
    }
  ] as CVSkillCategory[],
  experiences: [
    {
      role: 'Gameplay & Systems Programmer',
      organization: 'Level Up Lab — Student Team at Politecnico di Torino',
      period: 'September 2025 – August 2026',
      location: 'Turin, Italy',
      description: [
        'Actively collaborated in a multidisciplinary team of 10+ members (programmers, 3D artists, sound designers, and game designers) designing and developing the RayRunaway prototype.',
        'Developed custom movement components in Unreal Engine 5 with Blueprints for fluid sand dune navigation (custom physics and aerodynamics).',
        'Implemented sprint mechanics, energy collection loops, Timeline interpolation, and FMOD Studio audio middleware integration.',
        'Maintained stable playable builds, conducted performance profiling sessions, and managed collaborative debugging via version control.'
      ],
      tags: ['Unreal Engine 5', 'Blueprints', 'FMOD', 'Movement Physics', 'Game Prototyping']
    },
    {
      role: 'Researcher & Gameplay Developer (Corporate Thesis)',
      organization: 'Politecnico di Torino in corporate partnership',
      period: 'October 2025 – Present',
      location: 'Turin, Italy',
      description: [
        'Conceptualized and programmed "EchoSense", a high-accessibility 3D prototype 100% playable by visually impaired gamers.',
        'Engineered echolocation algorithms based on Fibonacci raycasting and real-time sound propagation utilizing Steam Audio HRTF binaural processing.',
        'Designed advanced haptic feedback systems and an event-driven architecture for integrated screen reader navigation across menus and gameplay.'
      ],
      tags: ['Unity', 'C#', 'Accessibility', 'Spatial Audio HRTF', 'Haptics']
    },
    {
      role: 'VR Developer & Gameplay Programmer',
      organization: 'XR Jam (72h) — Project AVENUE, Politecnico di Torino',
      period: 'May 2026',
      location: 'Turin, Italy',
      description: [
        'Rapid 72-hour development of the virtual reality experience "Claudio" on the theme "Think Globally, Act Locally".',
        'Designed and implemented physics-based arm-swinging locomotion and VR climbing, dramatically reducing cyber-sickness.',
        'Created a non-linear diegetic multiple-choice dialogue tree with the central AI alongside a systemic vital resource depletion loop.'
      ],
      tags: ['XR Jam', 'Unity', 'VR Locomotion', 'Dialogue Systems', 'Rapid Prototyping']
    },
    {
      role: 'Private Academic Tutor',
      organization: 'Self-employed',
      period: '2023 – Present',
      location: 'Turin and surrounding area, Italy',
      description: [
        'Provided personalized tutoring in STEM subjects (Mathematics, Physics, Computer Science Fundamentals, and Programming) for middle and high school students.',
        'Cultivated strong pedagogical communication, active listening, patience, structured breakdown of complex problems, and effective time management.'
      ],
      tags: ['Teaching', 'Problem Solving', 'Communication', 'Math & Algorithms']
    },
    {
      role: 'Summer Camp Counselor',
      organization: 'Cooperativa Sociale 3e60',
      period: 'July 2024 & July 2025',
      location: 'Collegno (TO), Italy',
      description: [
        'Organized and coordinated educational games, sports activities, and creative workshops for large youth groups.',
        'Developed situational leadership, conflict resolution, active listening, and strong team spirit.'
      ],
      tags: ['Teamwork', 'Leadership', 'Event Organization', 'Adaptability']
    },
    {
      role: 'Waitstaff – International Work Experience',
      organization: 'Baked',
      period: 'June 2019 – July 2019',
      location: 'Hove, Brighton & Hove, United Kingdom',
      description: [
        'International customer-facing work experience in a fast-paced multicultural hospitality environment.',
        'Honed English language fluency in a professional setting while strengthening flexibility and real-time problem-solving.'
      ],
      tags: ['English Language', 'Customer Care', 'Stress Resistance', 'Teamwork']
    }
  ] as CVExperience[],
  education: [
    {
      degree: 'Master\'s Degree in Cinema and New Media Engineering',
      institution: 'Politecnico di Torino',
      period: 'October 2024 – Present',
      location: 'Turin, Italy',
      details: [
        'Specialized curriculum focused on the intersection of advanced programming, interactive media, and computer graphics.',
        'Corporate research thesis on video game accessibility for visually impaired players using spatial audio and haptics.',
        'Key courses: Game Design, Virtual Reality, Technical Art for Cinema and Videogames, Computer Animation, Digital Audio and Multimedia.'
      ],
      coursework: ['Game Design', 'Virtual Reality', 'Technical Art for Film and Videogames', 'Computer Graphics', 'Spatial Audio Processing']
    },
    {
      degree: 'Bachelor\'s Degree in Computer Engineering',
      institution: 'Politecnico di Torino',
      period: 'October 2020 – July 2024',
      location: 'Turin, Italy',
      details: [
        'Comprehensive theoretical and practical grounding in computer architecture, complex data structures and algorithms, operating systems, object-oriented programming (C/C++, Java), databases, and numerical analysis.',
        'Hands-on team software engineering experience adhering to rigorous version control and architectural principles.'
      ],
      coursework: ['Algorithms & Programming (C/C++)', 'Computer Architecture', 'Operating Systems', 'Object-Oriented Programming (Java)', 'Databases', 'Physics & Mathematical Analysis']
    }
  ] as CVEducation[],
  languages: [
    { language: 'Italian', level: 'Native' },
    { language: 'English', level: 'B2 — Cambridge English B2 First (Fluent spoken and written)' }
  ]
};
