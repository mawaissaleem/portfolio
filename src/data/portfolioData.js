// All site content lives here. The Detection layout reads from this file.
// Asset paths are relative to public/ and get prefixed with the Vite base URL by asset().

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const portfolioData = {
  profile: {
    name: "Muhammad Awais Saleem",
    shortName: "Awais Saleem",
    location: "Pakistan",
    statement: "I turn sensor data into decisions, and decisions into motion.",
    about: [
      "I'm a data scientist and robotics engineer. My work runs from pilot-cognition models (SOAR, reinforcement learning, HTN, behavior trees) and DIS simulation at NASTP, to ROS robots, forecasting models and local-first desktop and web tools.",
      "I hold an MSc in Robotics & Intelligent Machines from NUST. My thesis built an ML simulator that forecasts indoor climate three months ahead at RMSE 0.077."
    ],
    languages: "English, Urdu",
    email: "mawaissaleem932595@gmail.com",
    photo: "images/awais.jpg",
    cv: "cv/Muhammad_Awais_Saleem_CV.pdf"
  },

  links: {
    github: "https://github.com/mawaissaleem",
    linkedin: "https://www.linkedin.com/in/muhammad-awais-saleem-021666150/"
  },

  projects: [
    {
      name: "Nexus",
      category: "tools",
      icon: "terminal",
      image: "images/projects/nexus.jpg",
      description: "Keyboard-first launcher for Linux: apps, files, math and shell commands from one window.",
      tags: ["C++", "Qt", "SQLite"],
      repo: "https://github.com/mawaissaleem/Nexus"
    },
    {
      name: "lang-reader",
      category: "tools",
      icon: "languages",
      image: "images/projects/lang-reader.jpg",
      description: "Read German from YouTube videos and texts, look up any word with a click, send it to Anki.",
      tags: ["Next.js", "FastAPI", "SQLAlchemy"],
      repo: "https://github.com/mawaissaleem/lang-reader"
    },
    {
      name: "dossier",
      category: "tools",
      icon: "file",
      image: "images/projects/dossier.jpg",
      description: "Local-first tracker for job and PhD applications that keeps the exact files you sent.",
      tags: ["Next.js", "SQLite", "Drizzle"],
      repo: "https://github.com/mawaissaleem/dossier"
    },
    {
      name: "Multimodal RAG",
      category: "ml",
      icon: "search",
      image: "images/projects/rag.jpg",
      description: "Ask questions over your own PDFs and videos, fully local and private.",
      tags: ["Python", "FastAPI", "ChromaDB"],
      repo: "https://github.com/mawaissaleem/multimodal_rag_app"
    },
    {
      name: "Autonomous Industrial Robot",
      category: "robotics",
      icon: "robot",
      image: "images/projects/robot.jpg",
      description: "Mobile robot with a planar arm: manual control, autonomous navigation and pick-and-place.",
      tags: ["ROS1", "MoveIt", "Arduino"],
      repo: "https://github.com/mawaissaleem/Autonomous-Industrial-Robot"
    },
    {
      name: "Differential Drive Robot",
      category: "robotics",
      icon: "route",
      image: "images/projects/diff-drive.jpg",
      description: "Kinematic model and proportional control for precise target reaching.",
      tags: ["MATLAB", "Control"],
      repo: "https://github.com/mawaissaleem/Differential-Drive-Robot"
    },
    {
      name: "Warehouse Mapping (TurtleBot4)",
      category: "robotics",
      icon: "map",
      image: "images/projects/warehouse.jpg",
      description: "Gazebo simulation that maps a warehouse and auto-docks at low battery.",
      tags: ["ROS", "SLAM", "Gazebo"]
    },
    {
      name: "Robot Localization (TurtleBot3)",
      category: "robotics",
      icon: "target",
      image: "images/projects/localization.jpg",
      description: "YOLOv3 object detection for precise indoor localization.",
      tags: ["YOLO", "Gazebo"]
    },
    {
      name: "Radar Clutter Modeling",
      category: "simulation",
      icon: "radar",
      image: "images/projects/radar.jpg",
      description: "Terrain-based visibility and occlusion modeling with polar plots.",
      tags: ["Python", "NumPy"],
      repo: "https://github.com/mawaissaleem/radar-clutter-modeling"
    }
  ],

  experience: [
    { title: "Data Scientist",
      period: "Apr 2025 to now", orgFull: "NASTP, National Aerospace Science & Technology Park",
      summary: "Pilot cognition for autonomous agents with SOAR, reinforcement learning, HTN and behavior trees. DIS simulation environments and a Next.js + FastAPI exercise control system.",
      tags: ["SOAR", "RL", "DIS", "FastAPI"] },
    { title: "Asset Integrity Engineer",
      period: "Sep 2024 to Feb 2025", orgFull: "Softoo",
      summary: "Corrosion assessment of oil and gas assets from CAD models and point clouds, with ML for anomaly detection.",
      tags: ["Point clouds", "ISO 21457"] },
    { title: "Research Intern",
      period: "Jan to Feb 2024", orgFull: "Coventry University, UK",
      summary: "Long-term indoor climate forecasting with ML simulators under weather uncertainty.",
      tags: ["Forecasting", "Fully funded"] }
  ],

  education: [
    { when: "2022 — 2025", degree: "MSc Robotics & Intelligent Machines",
      orgFull: "National University of Sciences and Technology (NUST), Islamabad", note: "GPA 3.7 / 4",
      thesis: "Energy-Efficient HVAC Control via Long-Term Indoor Environment Forecasting: A Data-Driven Approach with Weather Uncertainty" },
    { when: "2018 — 2022", degree: "BE Mechatronics",
      orgFull: "Karachi Institute of Economics and Technology (KIET), Karachi", note: "GPA 3.77 / 4 · EOD robot thesis" }
  ],

  // grouped skills; color = class color in the Detection layout
  skills: [
    { group: "Languages", color: "teal", items: ["Python", "C/C++", "TypeScript", "MATLAB"] },
    { group: "Machine learning", color: "magenta", items: ["Machine Learning", "Deep Learning", "Reinforcement Learning", "Computer Vision"] },
    { group: "Agent AI & autonomy", color: "amber", items: ["SOAR", "HTN Planning", "Behavior Trees"] },
    { group: "Robotics", color: "blue", items: ["ROS", "Gazebo", "MoveIt", "RViz", "SLAM", "Control Systems"] },
    { group: "Simulation standards", color: "amber", items: ["DIS (IEEE 1278)", "WebLVC"] },
    { group: "Frameworks & libraries", color: "violet", items: ["PyTorch", "OpenCV", "LangChain", "Qt", "React", "Next.js", "FastAPI"] },
    { group: "Databases", color: "teal", items: ["SQLite", "ChromaDB"] },
    { group: "CAD & analysis", color: "blue", items: ["SolidWorks", "Ansys", "AutoCAD", "Navisworks"] },
    { group: "Embedded & hardware", color: "violet", items: ["Arduino", "ESP32", "Raspberry Pi", "PLC"] },
    { group: "Tools", color: "grey", items: ["Docker", "Git", "Linux", "LaTeX"] }
  ],

  certifications: [
    { name: "First Principles of Computer Vision Specialization", provider: "Columbia University", issued: "Oct 2026", link: "https://coursera.org/verify/specialization/YML5AEIECYPD" },
    { name: "Software Architecture & Technology of Large Scale Systems", provider: "Udemy", issued: "Sep 2026", link: "https://www.udemy.com/certificate/UC-68637a63-5e41-4d8b-991f-9592091b19b0/" },
    { name: "Reinforcement Learning Specialization", provider: "University of Alberta", issued: "Aug 2026", link: "https://coursera.org/verify/specialization/H02OJIRUGU7D" },
    { name: "Deep Learning Specialization", provider: "DeepLearning.AI", issued: "Apr 2025", link: "https://www.coursera.org/account/accomplishments/specialization/QTZ699371US3" },
    { name: "Machine Learning Specialization", provider: "DeepLearning.AI", issued: "May 2023", link: "https://coursera.org/verify/specialization/LSE7LBJEUH2D" },
    { name: "Building Web Applications in PHP", provider: "University of Michigan", issued: "Feb 2021", link: "https://coursera.org/verify/8NFBNGLHHFFM" }
  ]
};
