// All site content lives here. Both layouts (Bento and Cards) read from this file.
// Asset paths are relative to public/ and get prefixed with the Vite base URL by asset().

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const portfolioData = {
  profile: {
    name: "Muhammad Awais Saleem",
    shortName: "Awais Saleem",
    initials: "AS",
    title: "Software Engineer & Data Scientist",
    degree: "MSc Robotics & AI",
    headline: "I build local-first tools and robots that think.",
    bio: "MSc in Robotics & AI. I build local-first software tools and intelligent systems, and I'm getting back into robotics, computer vision and ROS.",
    location: "Pakistan",
    status: "Open to new opportunities",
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

  now: {
    role: "Data Scientist",
    org: "NASTP",
    focus: "autonomy & simulation"
  },

  whatIDo: [
    { icon: "robot", title: "Robotics & ROS", text: "Navigation, manipulation and SLAM on real hardware." },
    { icon: "chart", title: "Machine Learning", text: "Forecasting, reinforcement learning and computer vision." },
    { icon: "terminal", title: "Software Tools", text: "Fast, local-first desktop and web apps." },
    { icon: "globe", title: "Simulation", text: "DIS (IEEE 1278) training environments." }
  ],

  // featured: shown large; the rest appear as smaller tiles
  projects: [
    {
      name: "Nexus",
      category: "tools",
      featured: true,
      icon: "terminal",
      image: "images/projects/nexus.jpg",
      description: "Keyboard-first launcher for Linux: apps, files, math and shell commands from one window.",
      highlights: ["Fuzzy search over a local SQLite index", "Evaluates expressions and runs shell commands", "Daily driver on X11, Wayland via desktop portal"],
      tags: ["C++", "Qt", "SQLite"],
      repo: "https://github.com/mawaissaleem/Nexus"
    },
    {
      name: "lang-reader",
      category: "tools",
      featured: true,
      icon: "languages",
      image: "images/projects/lang-reader.jpg",
      description: "Read German from YouTube videos and texts, look up any word with a click, send it to Anki.",
      highlights: ["Dictionary first, local LLM second", "Known-word tracking across texts", "Cards to Anki via AnkiConnect"],
      tags: ["Next.js", "FastAPI", "SQLAlchemy"],
      repo: "https://github.com/mawaissaleem/lang-reader"
    },
    {
      name: "dossier",
      category: "tools",
      featured: true,
      icon: "file",
      image: "images/projects/dossier.jpg",
      description: "Local-first tracker for job and PhD applications that keeps the exact files you sent.",
      highlights: ["Stores the exact CV sent per submission", "Dashboard, table and board views", "No accounts, no cloud"],
      tags: ["Next.js", "SQLite", "Drizzle"],
      repo: "https://github.com/mawaissaleem/dossier"
    },
    {
      name: "Multimodal RAG",
      category: "ml",
      featured: true,
      icon: "search",
      image: "images/projects/rag.jpg",
      description: "Ask questions over your own PDFs and videos, fully local and private.",
      highlights: ["Video transcription with Faster-Whisper", "Local vector store in ChromaDB", "React web interface"],
      tags: ["Python", "FastAPI", "ChromaDB"],
      repo: "https://github.com/mawaissaleem/multimodal_rag_app"
    },
    {
      name: "Autonomous Industrial Robot",
      category: "robotics",
      featured: true,
      icon: "robot",
      image: "images/projects/robot.jpg",
      description: "Mobile robot with a planar arm: manual control, autonomous navigation and pick-and-place.",
      highlights: ["Designed in SolidWorks, stress-tested in Ansys", "Kinematics with MoveIt in ROS/Gazebo", "Deployed on Raspberry Pi + Arduino"],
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
    { when: "2025 — now", title: "Data Scientist", org: "NASTP", detail: "SOAR, RL, HTN, behavior trees, DIS",
      period: "Apr 2025 to now", orgFull: "NASTP, National Aerospace Science & Technology Park",
      summary: "Pilot cognition for autonomous agents with SOAR, reinforcement learning, HTN and behavior trees. DIS simulation environments and a Next.js + FastAPI exercise control system.",
      tags: ["SOAR", "RL", "DIS", "FastAPI"] },
    { when: "2024 — 2025", title: "Asset Integrity Engineer", org: "Softoo", detail: "point clouds, anomaly detection",
      period: "Sep 2024 to Feb 2025", orgFull: "Softoo",
      summary: "Corrosion assessment of oil and gas assets from CAD models and point clouds, with ML for anomaly detection.",
      tags: ["Point clouds", "ISO 21457"] },
    { when: "2024", title: "Research Intern", org: "Coventry University, UK", detail: "indoor climate forecasting",
      period: "Jan to Feb 2024", orgFull: "Coventry University, UK",
      summary: "Long-term indoor climate forecasting with ML simulators under weather uncertainty.",
      tags: ["Forecasting", "Fully funded"] }
  ],

  education: [
    { when: "2022 — 2025", degree: "MSc Robotics & Intelligent Machines", org: "NUST", detail: "GPA 3.7",
      orgFull: "National University of Sciences and Technology (NUST), Islamabad", note: "GPA 3.7 / 4 · thesis RMSE 0.077" },
    { when: "2018 — 2022", degree: "BE Mechatronics", org: "KIET", detail: "GPA 3.77",
      orgFull: "Karachi Institute of Economics and Technology (KIET), Karachi", note: "GPA 3.77 / 4 · EOD robot thesis" }
  ],

  thesis: {
    title: "ML simulator for long-term indoor climate forecasting",
    summary: "10 ML models + an MLP with Bayesian tuning and time-series CV, under weather uncertainty.",
    metric: "0.077",
    metricLabel: "RMSE · 3-month forecast"
  },

  stack: [
    { name: "C++", icon: "cplusplus/cplusplus-original" },
    { name: "Python", icon: "python/python-original" },
    { name: "TypeScript", icon: "typescript/typescript-original" },
    { name: "Qt", icon: "qt/qt-original" },
    { name: "ROS", icon: "ros/ros-original", invert: true },
    { name: "PyTorch", icon: "pytorch/pytorch-original" },
    { name: "OpenCV", icon: "opencv/opencv-original" },
    { name: "React", icon: "react/react-original" },
    { name: "FastAPI", icon: "fastapi/fastapi-original" },
    { name: "SQLite", icon: "sqlite/sqlite-original" },
    { name: "Docker", icon: "docker/docker-original" },
    { name: "Linux", icon: "linux/linux-original" }
  ],

  // grouped skills for the Detection layout; color = class color in that layout
  skills: [
    { group: "Robotics", color: "blue", items: ["ROS", "Gazebo", "MoveIt", "RViz", "SLAM", "Control Systems"] },
    { group: "AI & machine learning", color: "magenta", items: ["Machine Learning", "Deep Learning", "Reinforcement Learning", "Computer Vision", "PyTorch", "OpenCV", "LangChain", "ChromaDB"] },
    { group: "Simulation & autonomy", color: "amber", items: ["DIS (IEEE 1278)", "WebLVC", "HTN", "SOAR", "Behavior Trees"] },
    { group: "Languages & frameworks", color: "teal", items: ["Python", "C/C++", "TypeScript", "MATLAB", "Qt", "Next.js", "React", "FastAPI", "SQLite"] },
    { group: "Engineering & hardware", color: "violet", items: ["SolidWorks", "Ansys", "AutoCAD", "Navisworks", "Arduino", "ESP32", "Raspberry Pi", "PLC"] },
    { group: "Tools", color: "grey", items: ["Docker", "Git", "Linux", "LaTeX"] }
  ],

  certifications: [
    { name: "First Principles of Computer Vision Specialization", provider: "Columbia University", link: "https://coursera.org/verify/specialization/YML5AEIECYPD" },
    { name: "Reinforcement Learning Specialization", provider: "University of Alberta", link: "https://coursera.org/verify/specialization/H02OJIRUGU7D" },
    { name: "Deep Learning Specialization", provider: "DeepLearning.AI", link: "https://coursera.org/verify/specialization/QTZ699371US3" },
    { name: "Machine Learning Specialization", provider: "Coursera", link: "https://coursera.org/verify/specialization/LSE7LBJEUH2D" },
    { name: "What is Data Science?", provider: "Coursera", link: "https://www.coursera.org/verify/85PNRZVYO67N" },
    { name: "Tools for Data Science", provider: "Coursera", link: "https://coursera.org/verify/9FRL6PAQGUHJ" },
    { name: "Data Science Methodology", provider: "Coursera", link: "https://coursera.org/verify/PXP1AEP3NUPJ" }
  ]
};

export const devicon = (icon) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${icon}.svg`;
