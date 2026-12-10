
window.PROJECT_CASE_STUDIES = [
  {
    slug: 'icot',
    challenge: 'Can small vision-language models improve object counting and spatial reasoning without additional model training?',

    context: 'Bachelor Thesis: Visual Scratchpads for Multimodal Reasoning, conducted at the German International University (GIU), Faculty of Informatics and Computer Science, under the supervision of Dr. Maggie Shammaa. The research investigates the limitations of existing visual reasoning methods and develops training-free alternatives using Qwen2.5-VL 3B and 7B models.',

    contribution: [
      'Reproduced VISER (NeurIPS 2025) using Qwen2.5-VL 3B and 7B on real photographs, matching the published 7B results and identifying limitations of the method when applied to smaller open models.',

      'Designed a training-free "point, then compute" methodology in which the vision-language model annotates objects using points or bounding boxes, while deterministic code computes object counts and spatial relationships.',

      'Implemented a visual self-verification mechanism that allows the model to review its own annotated images before producing a final answer.',

      'Developed answer-debiasing techniques using swapped and mirrored image-question variants to reduce model answer preferences.',

      'Improved 3B exact counting accuracy from 10.8% to 21.7% on development data, without changing any previously correct answers into incorrect ones. Combining the approach with LVLM-Count increased accuracy to 26.7%.',

      'Improved two-object spatial reasoning accuracy from 54.0% to 67.0% using the 3B model and from 60.3% to 72.3% using the 7B model. VISER achieved 55.3% and 56.0%, respectively, on the corresponding development evaluations.',

      'Improved perspective-based spatial reasoning accuracy from 27% to 62% using the 7B model on development data.',

      'Rebuilt LVLM-Count using an open vision-language model and identified and corrected four defects in the released implementation.',

      'Established a reproducible evaluation framework with a locked test set of 1,514 questions, Wilson confidence intervals, and exact McNemar significance tests.',

      'Conducted GPU-based experiments using Python, PyTorch, Hugging Face Transformers, Grounding DINO, Segment Anything (SAM), and Google Colab.'
    ],

    workflow: [
      'Load image and visual reasoning question',
      'Generate object points or bounding boxes using Qwen2.5-VL',
      'Construct an annotated visual scratchpad',
      'Apply visual self-verification and answer debiasing',
      'Compute object counts or spatial relations using deterministic code',
      'Compare predictions against baseline models and reference methods',
      'Evaluate accuracy and statistical significance'
    ],

    evidence: 'Development-set experiments demonstrate measurable improvements. Exact counting accuracy (3B): 10.8% baseline, 21.7% with the proposed method, and 26.7% when combined with LVLM-Count. Two-object spatial reasoning (3B): 54.0% baseline versus 67.0% proposed. Two-object spatial reasoning (7B): 60.3% baseline versus 72.3% proposed. Perspective-based reasoning (7B): 27% baseline versus 62% proposed. These results represent development experiments, not final locked-test performance.',

    takeaway: 'Visual reasoning does not necessarily require larger models or additional training. Combining model-generated visual annotations with deterministic computation can improve counting and spatial reasoning while making the reasoning process easier to inspect and verify. The development results suggest that separating visual perception from computation is a promising approach for smaller vision-language models.',

    next: 'Execute the final evaluation on the locked test set of 1,514 questions, report confidence intervals and statistical significance, analyze remaining failure cases, and finalize the thesis documentation.',

    imageCaption: 'Illustrative project cover representing visual scratchpads and multimodal reasoning. The current research focuses on object annotations, deterministic computation, visual self-verification, and spatial reasoning.',

    links: [],

    note: 'Bachelor thesis research in progress. All numerical results presented here are from development datasets. Final locked-test evaluation is pending. The proposed methodology is training-free and does not require model fine-tuning. Research findings are preliminary until final evaluation.'
  },

  {
    slug: 'nyc',
    challenge: 'How can millions of messy crash records become a useful interactive analysis tool?',

    context: 'A team project worked with NYC Open Data crash and person records, joining them on COLLISION_ID and preparing a dataset for exploration.',

    contribution: [
      'Developed and iterated on a Python Plotly Dash dashboard with filters for borough, year, vehicle and other attributes.',

      'Worked on Parquet-based data loading and dashboard integration; commits are present under Salmakhaled204.',

      'Implemented visual components including charts, time-based patterns and location views, based on the repo code and documented contribution split.',

      'Collaborated on merges and repository updates; cleaning and merge stages were shared across the team.'
    ],

    workflow: [
      'Crashes + Persons data',
      'Clean / join via COLLISION_ID',
      'Prepare Parquet data',
      'Explore via Dash filters and charts'
    ],

    evidence: 'Source repository includes app.py, dependency files, sample data and documented research questions. A deployment URL is linked from its README.',

    takeaway: 'Interactive analysis becomes more useful when users can move between broad trends and specific crash characteristics.',

    next: 'Document reproducible preprocessing and add explicit dataset-version notes.',

    imageCaption: 'Dashboard-inspired cover showing the type of interactive filters and visuals implemented in the project.',

    links: [
      [
        'Source repository',
        'https://github.com/Salmakhaled204/nyc-collisions-w25'
      ],
      [
        'Dashboard listed in project README',
        'https://huggingface.co/spaces/salmazakiii/nyc-collisions-dashboard0'
      ]
    ],

    note: 'Team project. Public hosting URL is repo-documented, not live-availability-tested.'
  },

  {
    slug: 'local',
    challenge: 'How can people discover less obvious places and experiences around their city?',

    context: 'LikeALocal is a team-built Flutter application backed by Firebase for discovering places, saving favorites and engaging with local content.',

    contribution: [
      'Contributed authentication and user-system work, supported by GitHub branches and commits.',

      'Implemented / integrated role and moderation functionality and Firestore-related rules.',

      'Worked on Firebase project configuration and cross-feature integration.',

      'Coordinated merges with teammates who developed other features such as video and AI chat.'
    ],

    workflow: [
      'Flutter app screens',
      'Authentication + user profiles',
      'Firestore collections and security rules',
      'Moderation and place-discovery flows'
    ],

    evidence: 'Public repo contains Flutter source files, Firestore rules, services, screens and contributor-specific commits.',

    takeaway: 'Shipping a multi-feature app requires architecture and coordination as much as UI development.',

    next: 'Add verified device screenshots and a short demo recording.',

    imageCaption: 'Illustrative app cover showing the main product surfaces: discovery, details, and map-based exploration.',

    links: [
      [
        'Source repository',
        'https://github.com/Salmakhaled204/likealocal-mobile'
      ]
    ],

    note: 'Team project: teammate-written features are not claimed as individual work.'
  },

  {
    slug: 'emotion',
    challenge: 'What does pretraining change in six-class emotion classification?',

    context: 'Academic NLP experiment comparing a trained-from-scratch recurrent model, a fine-tuned transformer and an instruction-tuned language model.',

    contribution: [
      'Worked with the six-label emotion classification task in coursework.',

      'Compared LSTM/GRU-style supervised modeling, DistilBERT fine-tuning and Phi-3 prompting within the study.',

      'Considered accuracy, data efficiency and differences between trained and prompted approaches.'
    ],

    workflow: [
      'Text + emotion labels',
      'Custom / model-specific tokenization',
      'Train or prompt model',
      'Compare predictions and evaluation'
    ],

    evidence: 'Course specification and a project notebook were supplied in the CV materials; numerical metrics have intentionally been omitted here unless independently confirmed.',

    takeaway: 'Choosing a model is a trade-off between data, compute, task needs and evaluation quality.',

    next: 'Publish an anonymized results table and confusion matrices from the original notebook.',

    imageCaption: 'Comparison cover highlighting the three learning paradigms used in the coursework study.',

    links: [],

    note: 'Academic team study; individual experimental values are not asserted here.'
  },

  {
    slug: 'tickets',
    challenge: 'How do roles, events, bookings and availability work together in a full-stack system?',

    context: 'Team project implementing an online event ticketing platform with a JavaScript frontend and API backend.',

    contribution: [
      'Authored user-schema and backend-related commits in the repository.',

      'Participated in role and authentication functionality, integration and repository maintenance.',

      'Worked within a system structured around users, events, bookings and protected API routes.'
    ],

    workflow: [
      'React UI',
      'Express API and route logic',
      'MongoDB / Mongoose entities',
      'Authentication + booking workflows'
    ],

    evidence: 'Public repository includes backend controllers, routes, Mongoose schemas, React frontend and GitHub commits attributed to Salmakhaled204.',

    takeaway: 'Domain models and permission boundaries are central to reliable full-stack applications.',

    next: 'Add a sequence diagram and record an end-to-end booking demo.',

    imageCaption: 'Product-style cover visual summarizing browse, select, and checkout flows.',

    links: [
      [
        'Source repository',
        'https://github.com/Salmakhaled204/SoftwareProject'
      ]
    ],

    note: 'Team project; README feature list is not proof each item was individually implemented.'
  },

  {
    slug: 'jira',
    challenge: 'What does a task-management app look like when built around cloud services?',

    context: 'AWS-oriented coursework describing a task workflow application with a React frontend and Node/Express backend.',

    contribution: [
      'Worked on an academic Mini-Jira cloud project with Node/Express application files included in the supplied archive.',

      'Project documentation identifies DynamoDB, Cognito, S3, CloudFront and AWS messaging/monitoring services.',

      'A CloudFront URL is recorded in the project README; current operation was not verified.'
    ],

    workflow: [
      'React / Vite client',
      'Node / Express API',
      'Cognito + DynamoDB',
      'AWS hosting and messaging services'
    ],

    evidence: 'Supplied redacted project README, package files and server entry points. Some backend modules are not included in the archive.',

    takeaway: 'Service integration, authorization and operability matter beyond writing individual endpoints.',

    next: 'Verify a public demo, capture architecture screenshots and document exact ownership.',

    imageCaption: 'Conceptual product cover illustrating both the task board experience and the AWS service stack behind it.',

    links: [],

    note: 'Service references come from supplied project documentation; working production deployment is not claimed.'
  },

  {
    slug: 'cvml',
    challenge: 'How do different ML approaches turn visual and structured signals into decisions?',

    context: 'A collection of academic assignments spanning image captioning, pose estimation and healthcare fraud detection.',

    contribution: [
      'Completed academic assignments covering CNN–RNN image captioning with MS COCO.',

      'Completed coursework involving YOLOv8 pose estimation, temporal smoothing and exercise repetition/form analysis.',

      'Completed an ML assignment focused on provider-level fraud detection from healthcare claims tables.',

      'Specific implementation choices, personally written components and scores could not be recovered from the original submissions.'
    ],

    workflow: [
      'Explore / preprocess dataset',
      'Select architecture or estimator',
      'Train or apply model',
      'Evaluate and interpret output'
    ],

    evidence: 'Uploaded GIU course project briefs confirm the required tasks; student confirms participation. No original source files or metrics are presented as verified.',

    takeaway: 'Different learning problems require different representations, evaluation strategies and failure checks.',

    next: 'Recover notebooks or screenshots to create separate, evidence-rich case studies.',

    imageCaption: 'Grouped visual for the coursework set: pose analysis, image captioning, and fraud-detection experiments.',

    links: [],

    note: 'This grouped entry preserves three coursework topics without pretending their detailed submissions were independently verified.'
  }
];
