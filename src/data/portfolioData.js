// Centralized portfolio data - Update this file to modify your portfolio content

export const portfolioData = {
  profile: {
    name: "Muhammad Awais Saleem",
    title: "Data Scientist / Robotics & ML Engineer",
    tagline: "robotics.engineer && ml.specialist",
    bio: "Building intelligent systems that bridge the gap between AI and robotics. From autonomous navigation to energy-efficient ML simulators, I create solutions that think, learn, and adapt.",
    email: "mawaissaleem932595@gmail.com",
    phone: "+92 3219218075",
    location: "Islamabad, Pakistan"
  },
  
  education: [
    {
      when: "09/2022 – 09/2025",
      degree: "Masters in Robotics and Intelligent Machine Engineering",
      institution: "NUST",
      location: "Islamabad, Pakistan",
      details: "AI, Robot Mechanics & Controls, ML, Deep Learning, SLAM, Computer Vision",
      gpa: "3.7/4"
    },
    {
      when: "01/2018 – 02/2022",
      degree: "Bachelors in Mechatronics Engineering",
      institution: "KIET",
      location: "Karachi, Pakistan",
      details: "Mobile Robotics, Control Systems, Microcontroller Based Systems",
      gpa: "3.77/4"
    }
  ],
  
  experience: [
    {
      when: "08/04/2025 – present",
      title: "Data Scientist",
      organization: "National Aerospace Science & Technology Park (NASTP)",
      location: "Rawalpindi, Pakistan",
      bullets: [
        "Integrated SOAR architecture, RL, HTN & behavior trees for autonomous pilot cognition",
        "Built exercise control & monitoring with Next.js, FastAPI, MapTiler and WebLVC",
        "Developed simulation environments using DIS (IEEE 1278 Standard)",
        "Analyzed post-exercise red/blue engagements to extract strategic insights"
      ]
    },
    {
      when: "23/09/2024 – 19/02/2025",
      title: "Asset Integrity Engineer",
      organization: "Softoo",
      location: "Islamabad, Pakistan",
      bullets: [
        "Corrosion assessment using Darwin & Fabric; P&ID analysis",
        "CAD & point-cloud processing (AutoCAD, Navisworks)",
        "Developed integrity management plans aligned with ISO 21457 & ISO 15156",
        "Explored ML for anomaly detection & predictive maintenance"
      ]
    },
    {
      when: "21/01/2024 – 26/02/2024",
      title: "Research Intern",
      organization: "Coventry University",
      location: "Coventry, United Kingdom",
      bullets: [
        "ML-based simulator for long-term indoor environment forecasting",
        "Integrated weather uncertainties and multi-zone dwelling models",
        "Work currently under review in Energy and Buildings journal (Elsevier)"
      ]
    }
  ],
  
  research: {
    title: "Energy-Efficient HVAC Control via Long-Term Indoor Environment Forecasting",
    subtitle: "A Data-Driven Approach with Weather Uncertainty",
    summary: "ML-based simulator for residential buildings under weather uncertainty. Implemented 10 ML models (LR, Lasso, Ridge, Elastic Net, Extra Trees, Regression Trees, RF, KNN, XGBoost) and an MLP using Bayesian tuning and time-series CV. Results show robust long-horizon forecasting (e.g. Lasso RMSE = 0.077 for 3-month predictions). Paper under review at Energy and Buildings (Elsevier).",
    status: "Under peer review",
    journal: "Energy and Buildings (Elsevier)"
  },
  
  projects: [
    {
      name: "Privacy-Preserving Multimodal RAG System",
      icon: "🔒",
      description: "Local multimodal RAG framework integrating text and video data. Built with LangChain, ChromaDB, and DistilGPT-2 for on-device semantic retrieval.",
      tags: ["LangChain", "ChromaDB", "LLM", "RAG"]
    },
    {
      name: "Autonomous Warehouse Mapping (TurtleBot4)",
      icon: "🤖",
      description: "Gazebo simulation for autonomous warehouse mapping with auto-docking and battery management for continuous operation.",
      tags: ["ROS", "Gazebo", "SLAM", "Navigation"]
    },
    {
      name: "Pick and Place Robot",
      icon: "🦾",
      description: "Mobile robot with planar arm. Designed in SolidWorks, stress-tested in Ansys. Implemented kinematics with MoveIt, deployed on Raspberry Pi + Arduino.",
      tags: ["ROS", "MoveIt", "Kinematics", "Raspberry Pi"]
    },
    {
      name: "Robot Localization (TurtleBot3)",
      icon: "🎯",
      description: "Gazebo simulation with YOLOv3-based object detection for precise indoor localization and autonomous navigation.",
      tags: ["YOLO", "Computer Vision", "Localization", "Gazebo"]
    },
    {
      name: "Malicious URL Detection",
      icon: "🛡️",
      description: "ML-based cybersecurity solution for detecting and classifying malicious URLs, improving web security and proactive threat identification.",
      tags: ["Cybersecurity", "Classification", "Scikit-learn"]
    },
    {
      name: "Breast Cancer Classification",
      icon: "🏥",
      description: "ML models for early cancer detection, improving diagnostic accuracy and demonstrating ML's adaptability to healthcare datasets.",
      tags: ["Healthcare", "Classification", "ML"]
    },
    {
      name: "Face-Mask Detection",
      icon: "😷",
      description: "Real-time deep learning-based classifier for monitoring mask compliance during COVID-19.",
      tags: ["Deep Learning", "Computer Vision", "CNN"]
    }
  ],
  
  skills: {
    "Robotics & Systems": ["ROS", "Gazebo", "MoveIt", "SLAM", "Computer Vision", "DIS (IEEE 1278)"],
    "AI & Machine Learning": ["Machine Learning", "Deep Learning", "Reinforcement Learning", "XGBoost", "TensorFlow", "LangChain"],
    "Programming & Tools": ["Python", "C/C++", "MATLAB", "Next.js", "FastAPI", "Docker", "Git", "Linux"],
    "Hardware & Embedded": ["Arduino", "ESP32", "Raspberry Pi", "PLC Programming", "Microcontrollers"]
  },
  
  certifications: [
    {
      name: "Machine Learning Specialization",
      provider: "Coursera",
      link: "https://coursera.org/verify/specialization/LSE7LBJEUH2D"
    },
    {
      name: "Deep Learning Specialization",
      provider: "Coursera",
      link: "https://coursera.org/verify/specialization/QTZ699371US3"
    },
    {
      name: "Data Science Methodology",
      provider: "Coursera",
      link: "https://coursera.org/verify/PXP1AEP3NUPJ"
    }
  ],
  
  achievements: [
    "Fully Funded Internship at Coventry University UK",
    "Merit Based Fully Funded Bachelor's Degree",
    "Laptop awarded under Prime Minister Laptop Scheme 2023"
  ]
};