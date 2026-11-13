window.PROJECT_CASE_STUDIES = [
  {
    slug: 'icot',
    challenge: 'Can a multimodal model make its visual reasoning easier to inspect?',
    context: 'Research explores how image-question answering systems select regions of an image and produce observations. The goal is not simply an answer, but a trace that can be inspected.',
    contribution: [
      'Ran Chameleon 7B image-question answering experiments in Google Colab.',
      'Modified the experiment workflow to expose selected visual patches alongside textual observations.',
      'Investigated border-heavy patch selection, unsupported object descriptions, and runs that ended without a final answer.',
      'Explored comparison with Qwen2-VL; evaluation remains ongoing.'
    ],
    workflow: [
      'Load image + question',
      'Generate visual reasoning steps',
      'Extract / visualize selected patches',
      'Inspect observations and final response'
    ],
    evidence: 'Experiment setup and observed failure modes are documented in the supplied project context; public research repo for personal modifications was not provided.',
    takeaway: 'Making reasoning visible reveals important limitations that a single final answer would hide.',
    next: 'Add reproducible benchmarks and quantify patch selection and answer accuracy.',
    imageCaption: 'Project visual summarizing the patch-selection and reasoning workflow explored in the thesis work.',
    links: [['Original ICoT research code','https://github.com/jungao1106/ICoT/']],
    note: 'Research in progress; no verified benchmark accuracy is claimed.'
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
      ['Source repository','https://github.com/Salmakhaled204/nyc-collisions-w25'],
      ['Dashboard listed in project README','https://huggingface.co/spaces/salmazakiii/nyc-collisions-dashboard0']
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
    links: [['Source repository','https://github.com/Salmakhaled204/likealocal-mobile']],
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
    links: [['Source repository','https://github.com/Salmakhaled204/SoftwareProject']],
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
