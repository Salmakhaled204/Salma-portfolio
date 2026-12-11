
window.PROJECT_CASE_STUDIES = [
  {
    "slug": "icot",
    "challenge": "Can small vision-language models improve object counting and spatial reasoning without additional model training?",
    "context": "Bachelor Thesis: Visual Scratchpads for Multimodal Reasoning, conducted at the German International University (GIU), Faculty of Informatics and Computer Science, under the supervision of Dr. Maggie Shammaa. The research investigates the limitations of existing visual reasoning methods and develops training-free alternatives using Qwen2.5-VL 3B and 7B models.",
    "contribution": [
      "Reproduced VISER (NeurIPS 2025) using Qwen2.5-VL 3B and 7B on real photographs, matching the published 7B results and identifying limitations of the method when applied to smaller open models.",
      "Designed a training-free \"point, then compute\" methodology in which the vision-language model annotates objects using points or bounding boxes, while deterministic code computes object counts and spatial relationships.",
      "Implemented a visual self-verification mechanism that allows the model to review its own annotated images before producing a final answer.",
      "Developed answer-debiasing techniques using swapped and mirrored image-question variants to reduce model answer preferences.",
      "Improved 3B exact counting accuracy from 10.8% to 21.7% on development data, without changing any previously correct answers into incorrect ones. Combining the approach with LVLM-Count increased accuracy to 26.7%.",
      "Improved two-object spatial reasoning accuracy from 54.0% to 67.0% using the 3B model and from 60.3% to 72.3% using the 7B model. VISER achieved 55.3% and 56.0%, respectively, on the corresponding development evaluations.",
      "Improved perspective-based spatial reasoning accuracy from 27% to 62% using the 7B model on development data.",
      "Rebuilt LVLM-Count using an open vision-language model and identified and corrected four defects in the released implementation.",
      "Established a reproducible evaluation framework with a locked test set of 1,514 questions, Wilson confidence intervals, and exact McNemar significance tests.",
      "Conducted GPU-based experiments using Python, PyTorch, Hugging Face Transformers, Grounding DINO, Segment Anything (SAM), and Google Colab."
    ],
    "workflow": [
      "Load image and visual reasoning question",
      "Generate object points or bounding boxes using Qwen2.5-VL",
      "Construct an annotated visual scratchpad",
      "Apply visual self-verification and answer debiasing",
      "Compute object counts or spatial relations using deterministic code",
      "Compare predictions against baseline models and reference methods",
      "Evaluate accuracy and statistical significance"
    ],
    "evidence": "Development-set experiments demonstrate measurable improvements. Exact counting accuracy (3B): 10.8% baseline, 21.7% with the proposed method, and 26.7% when combined with LVLM-Count. Two-object spatial reasoning (3B): 54.0% baseline versus 67.0% proposed. Two-object spatial reasoning (7B): 60.3% baseline versus 72.3% proposed. Perspective-based reasoning (7B): 27% baseline versus 62% proposed. These results represent development experiments, not final locked-test performance.",
    "takeaway": "Visual reasoning does not necessarily require larger models or additional training. Combining model-generated visual annotations with deterministic computation can improve counting and spatial reasoning while making the reasoning process easier to inspect and verify. The development results suggest that separating visual perception from computation is a promising approach for smaller vision-language models.",
    "next": "Execute the final evaluation on the locked test set of 1,514 questions, report confidence intervals and statistical significance, analyze remaining failure cases, and finalize the thesis documentation.",
    "imageCaption": "Illustrative project cover representing visual scratchpads and multimodal reasoning. The current research focuses on object annotations, deterministic computation, visual self-verification, and spatial reasoning.",
    "links": [],
    "note": "Bachelor thesis research in progress. All numerical results presented here are from development datasets. Final locked-test evaluation is pending. The proposed methodology is training-free and does not require model fine-tuning. Research findings are preliminary until final evaluation."
  },
  {
    "slug": "nyc",
    "challenge": "How can millions of messy crash records become a useful interactive analysis tool?",
    "context": "A five-member data engineering project on NYC Open Data: 2.2M motor vehicle crashes and 5.8M person records (2012–2025), cleaned and merged on COLLISION_ID. Each member owned one stage of the pipeline.",
    "contribution": [
      "Owned dashboard development, interactivity and deployment (Member 5) and wrote the final README.",
      "Built the full Plotly Dash app with a Bootstrap layout: filters for borough, year, vehicle type, contributing factor and age group, plus a keyword search mode across columns.",
      "Created the interactive charts: borough bar chart, yearly trend, hour-by-weekday heatmap, Mapbox crash map, injury-severity pie chart and KPI cards.",
      "Loaded the merged dataset from Parquet for fast, reliable loading and deployed the app to Hugging Face Spaces.",
      "Answered two research questions through the dashboard, e.g. crashes peak between 12 PM and 7 PM on Mondays, Thursdays and Fridays across boroughs and vehicle types.",
      "Top committer on the repository (22 of 54 commits)."
    ],
    "workflow": [
      "Crashes + Persons data",
      "Clean / join via COLLISION_ID",
      "Prepare Parquet data",
      "Explore via Dash filters and charts"
    ],
    "evidence": "The repository holds the Dash app (about 800 lines), Dockerfile, Parquet conversion script, team notebooks and documented research questions. The dashboard is deployed on Hugging Face Spaces.",
    "takeaway": "Interactive analysis becomes more useful when users can move between broad trends and specific crash characteristics.",
    "next": "Document reproducible preprocessing and add explicit dataset-version notes.",
    "imageCaption": "Dashboard-inspired cover showing the type of interactive filters and visuals implemented in the project.",
    "links": [
      [
        "Source repository",
        "https://github.com/Salmakhaled204/nyc-collisions-w25"
      ],
      [
        "Dashboard on Hugging Face",
        "https://huggingface.co/spaces/salmazakiii/nyc-collisions-dashboard0"
      ]
    ],
    "note": "Team project; cleaning and merging were done by teammates."
  },
  {
    "slug": "local",
    "challenge": "How can people discover less obvious places and experiences around their city?",
    "context": "LikeALocal is a team-built Flutter and Firebase app for discovering local places, hidden gems, restaurants and experiences, mainly in Cairo. The app includes search, favorites, photo and video uploads, a map view, Gemini-powered AI chat, user-to-user messaging, push and proximity notifications, admin moderation reports and an offline cache. The repository has 50 commits on main.",
    "contribution": [
      "Top contributor (31 of 50 commits) and integrator of the team’s feature branches.",
      "Built authentication and the user system, roles, moderation profiles and Firestore security rules.",
      "Worked across the app’s main screens: home, search, place details, add place, map, favorites, profile and AI chat.",
      "Integrated teammates’ features such as video upload and pointed the app to the final Firebase project."
    ],
    "workflow": [
      "Flutter app screens",
      "Authentication + user profiles",
      "Firestore collections and security rules",
      "Moderation and place-discovery flows"
    ],
    "evidence": "The public repository contains the Flutter source (models, providers, screens, services and widgets), Firestore rules, a demo-data seeding script and a demo-flow checklist.",
    "takeaway": "Shipping a multi-feature app requires architecture and coordination as much as UI development.",
    "next": "Add device screenshots and a short demo recording.",
    "imageCaption": "Illustrative app cover showing the main product surfaces: discovery, details, and map-based exploration.",
    "links": [
      [
        "Source repository",
        "https://github.com/Salmakhaled204/likealocal-mobile"
      ]
    ],
    "note": "Team project; video and AI chat features were built by teammates."
  },
  {
    "slug": "emotion",
    "challenge": "What does pretraining change in six-class emotion classification?",
    "context": "Academic NLP experiment comparing a trained-from-scratch recurrent model, a fine-tuned transformer and an instruction-tuned language model.",
    "contribution": [
      "Worked on a six-class emotion classification task.",
      "Compared LSTM/GRU-style supervised modeling, DistilBERT fine-tuning and Phi-3 prompting within the study.",
      "Considered accuracy, data efficiency and differences between trained and prompted approaches."
    ],
    "workflow": [
      "Text + emotion labels",
      "Custom / model-specific tokenization",
      "Train or prompt model",
      "Compare predictions and evaluation"
    ],
    "evidence": "Fine-tuned DistilBERT reached 92.4% test accuracy on the full training data, against 53.75% when trained on only 500 examples, showing how much the pretrained model depends on labelled data volume.",
    "takeaway": "Choosing a model is a trade-off between data, compute, task needs and evaluation quality.",
    "next": "Publish the full results table and confusion matrices.",
    "imageCaption": "Comparison cover highlighting the three learning paradigms used in the coursework study.",
    "links": [],
    "note": "Academic team study."
  },
  {
    "slug": "tickets",
    "challenge": "How do roles, events, bookings and availability work together in a full-stack system?",
    "context": "Team project implementing an online event ticketing platform with a JavaScript frontend and API backend.",
    "contribution": [
      "Designed the user schema and built backend features.",
      "Participated in role and authentication functionality, integration and repository maintenance.",
      "Worked within a system structured around users, events, bookings and protected API routes."
    ],
    "workflow": [
      "React UI",
      "Express API and route logic",
      "MongoDB / Mongoose entities",
      "Authentication + booking workflows"
    ],
    "evidence": "The public repository includes the backend controllers, routes, Mongoose schemas and React frontend.",
    "takeaway": "Domain models and permission boundaries are central to reliable full-stack applications.",
    "next": "Add a sequence diagram and record an end-to-end booking demo.",
    "imageCaption": "Product-style cover visual summarizing browse, select, and checkout flows.",
    "links": [
      [
        "Source repository",
        "https://github.com/Salmakhaled204/SoftwareProject"
      ]
    ],
    "note": "Team project."
  },
  {
    "slug": "jira",
    "challenge": "What does a task-management app look like when built around cloud services?",
    "context": "AWS-oriented coursework describing a task workflow application with a React frontend and Node/Express backend.",
    "contribution": [
      "Owned the frontend and monitoring (Member 2) and was the top committer (16 of 35 commits).",
      "Built the React frontend with Cognito sign-in and a safe Cognito approval flow for new users.",
      "Added automatic CloudWatch metrics publishing and task-history audit logs.",
      "Worked on Lambda workers for task assignment and a daily digest, plus role-based API middleware.",
      "Wrote demo-data seed scripts and fixed the employee creation flow."
    ],
    "workflow": [
      "React / Vite client",
      "Node / Express API",
      "Cognito + DynamoDB",
      "AWS hosting and messaging services"
    ],
    "evidence": "The repository includes the React/Vite frontend, Express backend, Lambda functions, infrastructure scripts, an architecture diagram and a demo video. The app is served through CloudFront.",
    "takeaway": "Service integration, authorization and operability matter beyond writing individual endpoints.",
    "next": "Add architecture screenshots and a short demo recording.",
    "imageCaption": "Conceptual product cover illustrating both the task board experience and the AWS service stack behind it.",
    "links": [
      [
        "Source repository",
        "https://github.com/faridaYasse/mini-jira"
      ],
      [
        "Live app",
        "https://d23kwe4cyjml0b.cloudfront.net"
      ]
    ],
    "note": "Cloud computing team project."
  },
  {
    "slug": "cvml",
    "challenge": "How do vision models turn images and video into descriptions and decisions?",
    "context": "Academic computer vision assignments: image captioning and pose estimation.",
    "contribution": [
      "Completed academic assignments covering CNN–RNN image captioning with MS COCO.",
      "Completed coursework involving YOLOv8 pose estimation, temporal smoothing and exercise repetition/form analysis."
    ],
    "workflow": [
      "Explore / preprocess dataset",
      "Select architecture or estimator",
      "Train or apply model",
      "Evaluate and interpret output"
    ],
    "evidence": "Completed as part of the Computer Vision and Machine Learning courses at GIU.",
    "takeaway": "Different learning problems require different representations, evaluation strategies and failure checks.",
    "next": "Turn each assignment into its own case study with notebooks and results.",
    "imageCaption": "Grouped visual for the coursework set: pose analysis, image captioning, and fraud-detection experiments.",
    "links": [],
    "note": "Grouped coursework entry."
  },
  {
    "slug": "fraud",
    "challenge": "Can provider-level claim patterns flag likely fraud well enough to focus manual audits?",
    "context": "A four-member machine learning project on the Kaggle Healthcare Provider Fraud dataset: Medicare inpatient, outpatient and beneficiary claims aggregated to one row per provider. About 9.3% of providers are labelled as potential fraud.",
    "contribution": [
      "Owned modeling and class-imbalance handling (Member 3).",
      "Built scikit-learn pipelines with scaling and one-hot encoding, and a stratified 80/20 train/validation split.",
      "Applied SMOTE oversampling to handle the 9.3% fraud rate.",
      "Trained and compared Logistic Regression, Decision Tree, Random Forest and Gradient Boosting on ROC-AUC, PR-AUC, precision, recall and F1.",
      "Plotted ROC and precision–recall curves for the best model and contributed to the technical report and presentation."
    ],
    "workflow": [
      "Clean beneficiary, inpatient and outpatient claims",
      "Aggregate to 50+ provider-level features",
      "Stratified split + SMOTE",
      "Train and compare four classifiers",
      "Evaluate with PR-AUC, ROC-AUC and error analysis"
    ],
    "evidence": "Gradient Boosting achieved the best ranking performance: 0.953 ROC-AUC and 0.736 PR-AUC, with 0.70 precision on the fraud class. Logistic Regression caught the most fraud cases (0.88 recall) at lower precision, a useful option when missing fraud costs more than extra audits. PR-AUC was used as the main metric because accuracy is misleading at a 9.3% fraud rate.",
    "takeaway": "On imbalanced data, the right metric and threshold matter as much as the model: the choice between Gradient Boosting and Logistic Regression depends on the cost of a missed fraud versus a wasted audit.",
    "next": "Add SHAP explanations, cost-sensitive learning and time-based claim features.",
    "imageCaption": "Cover for the fraud detection project.",
    "links": [
      [
        "Source repository",
        "https://github.com/mahmoudamr25/fraud_detection_project"
      ]
    ],
    "note": "Team project; data cleaning, feature engineering and error analysis were led by teammates."
  }
];
