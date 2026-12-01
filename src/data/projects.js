// Curated project list. Rendered by the Projects section and the
// featured project carousel in the hero.
export const projects = [
  {
    title: "Signlytic AI",
    subtitle: "Open-Source Bidirectional BSL and English Translation",
    description: "BSL video is matched against 5,203 BSLDict signs with Video-SWIN-T and turned into English text and speech; English speech or text becomes BSL glosses signed by a 2D skeleton or a Three.js 3D avatar. A BSL-500 research model reaches 59.26% Top-1 (89.04% Top-5) on its validation split, and gloss-to-English scores ROUGE-L 0.87 on a 120-sentence benchmark. Free beta Chrome extension and Windows and Mac desktop app.",
    tags: ["Python", "PyTorch", "Video-SWIN", "Whisper", "Three.js", "Chrome Extension"],
    links: [
      { label: "Repository", href: "https://github.com/Iyanuoluwa007/Signlytic_AI" },
      { label: "Apps", href: "https://github.com/Iyanuoluwa007/Signlytic-Overlay/releases" },
      { label: "Website", href: "https://signlytic-ai-website.vercel.app" },
    ],
  },
  {
    title: "Sentinel Quant v3.2",
    subtitle: "Live AI Algorithmic Trading System",
    description: "Dual-broker AI trading system managing live capital across Alpaca and Trading 212 since March 2026, with Docker orchestration, VIX regime detection, three autonomous strategy sleeves, and a 138-check automated audit, plus a public paper-trading dashboard.",
    tags: ["Python", "Alpaca API", "Trading212", "Docker", "Next.js"],
    links: [
      { label: "Repository", href: "https://github.com/Iyanuoluwa007/Sentinel-Quant_PE" },
      { label: "Paper dashboard", href: "https://sentinel-quant-dashboard.vercel.app" },
    ],
  },
  {
    title: "NorrenWorld",
    subtitle: "Contract · Norrenberger Financial Group · Mar 2025 to Feb 2026",
    description: "Production investment app for Norrenberger Financial Group. Architected the full-stack layer behind portfolio management, analytics and goal-based investing. 18,642 first-time iOS downloads in 90 days (App Store Connect) and 7K+ Android downloads (Google Play Console).",
    tags: ["Contract", "Mobile", "Full-Stack", "FinTech"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.norrenberger.nicmlmobile" },
      { label: "App Store", href: "https://apps.apple.com/ng/app/norrenworld/id6502291999" },
      { label: "Featured in Techeconomy (Aug 2025)", href: "https://techeconomy.ng/can-wealth-management-scale-without-losing-trust" },
    ],
  },
  {
    title: "First Edge",
    subtitle: "Contract · First Asset Management · Feb 2025 to Jan 2026",
    description: "Production mutual-fund investment app for First Asset Management (FirstHoldCo group). Built the mobile experience and supporting services for account access, payments, fund subscriptions and portfolio records. Named in ITPulse as one of the engineers behind it.",
    tags: ["Contract", "Mobile", "MVVM", "FinTech"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/first-edge/id6759828990" },
      { label: "ITPulse article", href: "https://itpulse.com.ng/first-edge-is-firstholdcos-bet-that-mutual-funds-can-go-mainstream" },
    ],
  },
  {
    title: "Autonomous Robot Perception Stack",
    subtitle: "CARLA Simulation",
    description: "ROS 2 perception and localisation stack integrating YOLOv11, ByteTrack, StrongSORT, and visual SLAM in CARLA — sustaining 25–35 FPS with ~0.9m median localisation error in urban driving scenes.",
    tags: ["ROS 2", "YOLOv11", "SLAM", "ByteTrack", "Python"],
    links: [
      { label: "Repository", href: "https://github.com/Iyanuoluwa007/Carla_project-YOLO-SSD" },
    ],
  },
  {
    title: "Tracked 6-DOF Robotic Arm",
    subtitle: "ZetaBot",
    description: "Camera-assisted 6-DOF robotic arm built with Arduino Nano, ESP32, and a ROS serial bridge on a solar-supported power architecture — achieving sub-2° RMS joint tracking error during tested motion profiles.",
    tags: ["C++", "Arduino", "ESP32", "ROS", "Embedded"],
    links: [
      { label: "Repository", href: "https://github.com/Iyanuoluwa007/zetabot" },
    ],
  },
  {
    title: "AgentFoundry",
    subtitle: "Meta-Agent Workflow Compiler",
    description: "Meta-agent framework that compiles YAML-defined specifications into canonical JSON workflows, Mermaid diagrams, and runnable Python agents — with deterministic, auditable validation and code generation pipelines.",
    tags: ["Python", "YAML", "Pydantic", "Jinja2", "Mermaid"],
    links: [
      { label: "Repository", href: "https://github.com/Iyanuoluwa007/AgentFoundry" },
    ],
  },
  {
    title: "Nexus",
    subtitle: "Multi-Agent Code Refactoring System",
    description: "AI-powered swarm system for autonomous codebase analysis, refactoring, testing, and documentation generation using multi-agent orchestration.",
    tags: ["Python", "Multi-Agent", "LLM", "Automation"],
    links: [
      { label: "Repository", href: "https://github.com/Iyanuoluwa007/Nexus" },
    ],
  },
];
