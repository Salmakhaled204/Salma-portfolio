
window.PORTFOLIO_PROJECTS = [
  {
    "number": "01",
    "slug": "icot",
    "title": "Visual Scratchpads for Multimodal Reasoning",
    "subtitle": "Training-free counting and spatial reasoning",
    "category": [
      "ai"
    ],
    "categoryLabel": "AI RESEARCH · BACHELOR THESIS",
    "year": "2026 — ONGOING",
    "visual": "vision",
    "image": "assets/projects/icot.png",
    "imageAlt": "Visual reasoning research using multimodal AI models and visual scratchpads.",
    "graphic": "MULTIMODAL\nREASONING",
    "description": "Reproduced VISER (NeurIPS 2025) using Qwen2.5-VL 3B and 7B and developed a training-free \"point, then compute\" approach incorporating visual self-verification and answer debiasing. On development datasets, improved counting accuracy from 10.8% to 26.7% when combined with LVLM-Count, and spatial reasoning accuracy from 60.3% to 72.3% on the 7B model. Built a reproducible evaluation framework with 1,514 locked test questions, Wilson confidence intervals, and exact McNemar significance tests.",
    "technologies": [
      "Python",
      "PyTorch",
      "Qwen2.5-VL 3B & 7B",
      "Hugging Face",
      "Grounding DINO",
      "SAM"
    ],
    "status": "Original research · Development results · Final evaluation pending",
    "link": null,
    "featured": true,
    "summary": "A training-free method that lets small vision-language models point at objects first, then compute the answer with code. Reproduced VISER (NeurIPS 2025) and built a locked 1,514-question test set with significance testing.",
    "metrics": [
      "+12 pts spatial reasoning",
      "Counting 10.8% → 26.7%",
      "No fine-tuning"
    ]
  },
  {
    "number": "02",
    "slug": "fraud",
    "title": "Healthcare Provider Fraud Detection",
    "subtitle": "Imbalanced classification on Medicare claims",
    "category": [
      "ai",
      "data"
    ],
    "categoryLabel": "MACHINE LEARNING",
    "year": "2025",
    "visual": "fraud",
    "image": null,
    "imageAlt": "Machine learning cover for healthcare provider fraud detection.",
    "graphic": "FINDING\nFRAUD",
    "description": "Team ML project predicting fraudulent healthcare providers from Medicare inpatient, outpatient and beneficiary claims. I owned modeling and class-imbalance handling: trained and compared Logistic Regression, Decision Tree, Random Forest and Gradient Boosting on 50+ provider-level features with SMOTE for a 9.3% fraud rate. Gradient Boosting reached 0.953 ROC-AUC and 0.736 PR-AUC.",
    "technologies": [
      "Python",
      "scikit-learn",
      "SMOTE",
      "pandas"
    ],
    "status": "GitHub code available · Team project",
    "link": "https://github.com/mahmoudamr25/fraud_detection_project",
    "featured": true,
    "summary": "Predicting fraudulent healthcare providers from Medicare claims. I owned modeling: four classifiers on 50+ provider-level features, with SMOTE for a 9.3% fraud rate.",
    "metrics": [
      "0.953 ROC-AUC",
      "0.736 PR-AUC",
      "4 models compared"
    ]
  },
  {
    "number": "03",
    "slug": "nyc",
    "title": "NYC Collision Insights",
    "subtitle": "Interactive data storytelling",
    "category": [
      "data",
      "software"
    ],
    "categoryLabel": "DATA ENGINEERING & VISUALIZATION",
    "year": "2025",
    "visual": "dashboard",
    "image": "assets/projects/nyc.png",
    "imageAlt": "Dashboard-style cover for NYC Collision Insights with filters, charts, and a map panel.",
    "graphic": "DATA\nIN MOTION",
    "description": "Built and deployed the team’s Plotly Dash dashboard over 2.2M crash and 5.8M person records from NYC Open Data: borough, year, vehicle, contributing-factor and age filters, keyword search, a crash map, hour-by-weekday heatmap and KPI cards. Top contributor to the repository.",
    "technologies": [
      "Python",
      "pandas",
      "Plotly Dash",
      "Parquet",
      "Docker"
    ],
    "status": "GitHub code available · Team project",
    "link": "https://github.com/Salmakhaled204/nyc-collisions-w25",
    "summary": "Built and deployed the team’s Plotly Dash dashboard: filters, keyword search, a crash map and time heatmaps over NYC Open Data.",
    "metrics": [
      "8M records",
      "Deployed on Hugging Face",
      "Top contributor"
    ]
  },
  {
    "number": "04",
    "slug": "jira",
    "title": "Mini-Jira on AWS",
    "subtitle": "Cloud-oriented task management",
    "category": [
      "cloud",
      "software"
    ],
    "categoryLabel": "CLOUD COMPUTING",
    "year": "2026",
    "visual": "cloud",
    "image": "assets/projects/jira.png",
    "imageAlt": "Cloud computing project cover with a kanban board and AWS service stack.",
    "graphic": "CLOUD\nWORKFLOW",
    "description": "Jira-style task tracker deployed on AWS. Owned the React frontend and monitoring: Cognito sign-in and approval flow, CloudWatch metrics, audit logs and Lambda workers. Stack: Node.js/Express, DynamoDB, S3, CloudFront, SNS/SQS.",
    "technologies": [
      "AWS",
      "Node.js",
      "Express",
      "DynamoDB"
    ],
    "status": "GitHub code available · Team project",
    "link": "https://github.com/faridaYasse/mini-jira",
    "summary": "Jira-style task tracker on AWS. I owned the React frontend and monitoring: Cognito sign-in, CloudWatch metrics, audit logs and Lambda workers.",
    "metrics": [
      "8 AWS services",
      "Top contributor"
    ]
  },
  {
    "number": "05",
    "slug": "local",
    "title": "LikeALocal",
    "subtitle": "Discover a city beyond the obvious",
    "category": [
      "software",
      "ai"
    ],
    "categoryLabel": "MOBILE APPLICATION",
    "year": "2026",
    "visual": "mobile",
    "image": "assets/projects/likealocal.png",
    "imageAlt": "Mobile app cover showing three phone mockups for LikeALocal.",
    "graphic": "LIKE A\nLOCAL",
    "description": "Team-built Flutter/Firebase app for discovering hidden places in Cairo, with maps, media uploads, AI chat, messaging and notifications. Built authentication and the user system, roles and moderation, Firestore security rules, and app integration.",
    "technologies": [
      "Flutter",
      "Dart",
      "Firebase",
      "Firestore"
    ],
    "status": "GitHub code available · Team project",
    "link": "https://github.com/Salmakhaled204/likealocal-mobile",
    "compact": true,
    "summary": "Flutter/Firebase app for finding hidden places in Cairo. Built auth, roles, moderation and security rules, and merged the team’s features.",
    "metrics": [
      "18 screens",
      "31 of 50 commits"
    ]
  },
  {
    "number": "06",
    "slug": "emotion",
    "title": "Emotion Classification",
    "subtitle": "Comparing NLP learning paradigms",
    "category": [
      "ai"
    ],
    "categoryLabel": "NATURAL LANGUAGE PROCESSING",
    "year": "2026",
    "visual": "nlp",
    "image": "assets/projects/emotion.png",
    "imageAlt": "NLP comparison cover for emotion classification showing text examples and model comparison cards.",
    "graphic": "FEELING\nTHE DATA",
    "description": "Academic team study comparing an LSTM baseline, fine-tuned DistilBERT, and prompting approaches using Phi-3 for six-class emotion classification. Explored generalization and the impact of training-data size.",
    "technologies": [
      "Python",
      "LSTM",
      "DistilBERT",
      "Phi-3"
    ],
    "status": "Academic NLP research · Team project",
    "link": null,
    "compact": true,
    "summary": "Compared an LSTM, fine-tuned DistilBERT and prompted Phi-3 for six-class emotion detection.",
    "metrics": [
      "92.4% accuracy (DistilBERT)"
    ]
  },
  {
    "number": "07",
    "slug": "tickets",
    "title": "Online Event Ticketing",
    "subtitle": "Full-stack event platform",
    "category": [
      "software"
    ],
    "categoryLabel": "FULL-STACK DEVELOPMENT",
    "year": "2025",
    "visual": "tickets",
    "image": "assets/projects/tickets.png",
    "imageAlt": "Full-stack event platform cover showing event cards and a booking summary panel.",
    "graphic": "BUILD\nTOGETHER",
    "description": "Worked on a team-developed React/Express/MongoDB ticketing application. Contributed to user-schema development, backend functionality, authentication-related work, integration, and repository maintenance.",
    "technologies": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "status": "GitHub code available · Team project",
    "link": "https://github.com/Salmakhaled204/SoftwareProject",
    "compact": true,
    "summary": "React/Express/MongoDB ticketing platform with roles, events and bookings. Designed the user schema and backend features.",
    "metrics": [
      "Top contributor"
    ]
  },
  {
    "number": "08",
    "slug": "cvml",
    "title": "Computer Vision Labs",
    "subtitle": "Captioning and pose analysis",
    "category": [
      "ai"
    ],
    "categoryLabel": "COMPUTER VISION COURSEWORK",
    "year": "2025 — 2026",
    "visual": "cv",
    "image": "assets/projects/cvml.png",
    "imageAlt": "Applied AI coursework cover with pose analysis, image captioning, and fraud detection panels.",
    "graphic": "SEEING\nPATTERNS",
    "description": "Coursework covering CNN-RNN image captioning on MS COCO and YOLOv8-based exercise pose analysis with repetition counting and form evaluation.",
    "technologies": [
      "CNN / RNN",
      "YOLOv8",
      "Pose estimation",
      "MS COCO"
    ],
    "status": "Applied AI coursework",
    "link": null,
    "compact": true,
    "summary": "CNN-RNN image captioning on MS COCO and YOLOv8 exercise pose analysis with repetition counting.",
    "metrics": []
  }
];
