export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  metrics: { value: string; label: string; note?: string }[];
  challenge: string;
  hook: string;
  problem: string;
  decisions: { title: string; body: string }[];
  verification: string;
  limitations: string;
  nextSteps: string;
  highlights: string[];
  flow: string[];
  image: string;
  link: string;
  github?: string;
  demo?: string;
};

// One place to edit portfolio content and add future projects.
export const config = {
  developer: { name: 'Akash', fullName: 'Akash Kurbeti', title: 'Full Stack Software Developer' },
  social: { location: 'Kolhapur, Maharashtra, India' },
  contact: {
    email: 'akashkurbeti@gmail.com', github: 'https://github.com/Akashkurbeti',
    linkedin: 'https://www.linkedin.com/in/akash-kurbeti-89963a284/',
    leetcode: 'https://leetcode.com/u/Akash_6739/', resume: '/Akash-Kurbeti-Resume.pdf',
  },
  about: {
    title: 'About me',
    lead: 'I enjoy figuring out how things work — and building software that makes them work better.',
    description: 'I’m a full-stack developer drawn to problems that go beyond a working interface. I like tracing a request from the UI to the API, understanding the data behind it, and making the system reliable enough to trust.',
    principles: [
      { title: 'Build with purpose', text: 'Start with a real user problem, then choose the technology that fits.' },
      { title: 'Understand the whole system', text: 'Connect frontend, backend, data and AI rather than treating them as isolated features.' },
      { title: 'Earn trust through evidence', text: 'Debug carefully, test critical workflows and be clear about what is actually verified.' },
    ],
  },
  experiences: [
    { position: 'Software Development Intern', company: 'IIT Bombay · PrepBuddy (EdTech)', period: 'Internship', description: 'Worked in a four-member team building a MERN placement-preparation platform with mock tests, real-time evaluation and AI-assisted problem solving. Developed Express REST APIs and integrated MongoDB to support application workflows and data management.' },
    { position: 'B.Tech · Computer Science & Engineering', company: 'D. Y. Patil College of Engineering and Technology, Kolhapur', period: '2022 – 2026', description: 'Focused on software development, problem-solving and applying computer science to practical projects.', cgpa: '7.01/10' },
  ],
  achievements: [
    { value: '150+', label: 'LeetCode problems', description: 'Practising data structures and algorithms to develop a more deliberate approach to solving unfamiliar problems.' },
    { value: '10', label: 'Team members led', description: 'Coordinated a college event team, balancing planning, communication and execution.' },
    { value: '20% / 40%', label: 'Cost reduction / participation growth', description: 'Contributed to lower event costs and higher participation through team coordination.' },
  ],
  skills: {
    develop: { title: 'FULL STACK', description: 'Secure, reliable web applications', details: 'Building React and TypeScript interfaces, Express REST APIs, authentication and database-backed workflows.', tools: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'JWT'] },
    design: { title: 'APPLIED AI', description: 'AI integration & engineering', details: 'Integrating Python inference services, computer vision and explainable AI into tested full-stack systems.', tools: ['Python', 'FastAPI', 'PyTorch', 'YOLOv12', 'EfficientNet-B3', 'Docker', 'GitHub Actions'] },
  },
  projects: [
    {
      id: 'roadsight', image: '/images/roadsight.svg', link: '/myworks/roadsight', title: 'RoadSight', subtitle: 'Road-Hazard Reporting and Repair Platform', category: 'Full stack · Computer vision · Geospatial',
      description: 'Connects citizens, contractors and municipal authorities in one workflow for reporting road hazards, reviewing incidents, assigning repair work and verifying completion.',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'PostGIS', 'FastAPI', 'YOLOv12'],
      metrics: [{ value: '84', label: 'Automated tests', note: 'API, web logic and ML services' }, { value: '12 → 17', label: 'Detections after fix', note: 'Across the same five test images' }],
      hook: 'A pothole detection is only useful if someone can act on it. RoadSight closes the loop from evidence to repair verification.',
      problem: 'Road hazards are often reported without reliable location evidence or an accountable repair process. RoadSight turns a detection into a reviewable incident and repair workflow.',
      challenge: 'An RGB/BGR preprocessing mismatch caused missed detections. I isolated the input-channel issue and corrected it; detections increased from 12 to 17 across the same five test images. That comparison demonstrates a specific debugging fix, not a general model-accuracy benchmark.',
      decisions: [
        { title: 'AI proposes; people decide', body: 'YOLO produces candidate detections. Municipal authorities review evidence and assign official severity, contractors submit repair photos, and authorities independently verify completion. The model cannot close a repair.' },
        { title: 'Location provenance, not blind trust', body: 'The API validates GPS freshness and accuracy and puts the result into a signed detection receipt. Live-camera sightings use coordinates from that receipt rather than arbitrary client fields. Invalid or absent location is explicitly marked.' },
        { title: 'Separate evidence from incidents', body: 'Multiple sightings can describe one pothole. PostGIS proximity and time-based matching helps avoid duplicates; recurrence evidence is flagged for human review rather than automatically reopening a resolved incident.' },
        { title: 'Enforce access at the API', body: 'Short-lived JWTs, rotating refresh tokens, server-side role checks and organization isolation protect workflows. Evidence uploads are validated and access is authorization-scoped.' },
      ],
      verification: '84 automated tests across API, web logic and ML services, plus manual end-to-end testing. The same five-image comparison isolated the preprocessing regression.',
      limitations: 'No claim of production adoption or a general pothole-detection accuracy score. GPS validation establishes freshness and consistency, not hardware-attested location. Broader real-phone, in-vehicle and model-accuracy evaluation still needs more verification.',
      nextSteps: 'Expand real-world evaluation across roads and devices, measure model performance on a labeled dataset, and validate location and navigation behavior in more field conditions.', 
      highlights: ['Built hazard reporting, incident review, repair work orders and verification workflows.', 'Implemented JWT authentication, role-based access control, organization-level data isolation, upload validation and audit logging.', 'Integrated FastAPI-based YOLOv12 inference and PostgreSQL/PostGIS for AI-assisted pothole detection and location-based operations.', 'Verified core workflows with 84 automated tests and manual end-to-end testing.'],
      flow: ['Citizen / authority / contractor', 'React + TypeScript', 'Express API', 'FastAPI / YOLOv12', 'PostgreSQL / PostGIS'],
    },
    {
      id: 'deepfake-forensics', image: '/images/deepfake-forensics.svg', link: '/myworks/deepfake-forensics', title: 'DeepFake Forensics', subtitle: 'AI Image Authenticity Platform', category: 'Full stack · Explainable AI · Computer vision',
      description: 'An image authenticity analysis platform with confidence-based results, analysis history, downloadable reports and Grad-CAM explanations.',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'FastAPI', 'PyTorch', 'EfficientNet-B3'],
      metrics: [{ value: '95.4%', label: 'Held-out accuracy', note: '307 portrait images; not a universal accuracy claim' }, { value: '0.990', label: 'ROC-AUC', note: 'On the same held-out test set' }, { value: '0.986', label: 'PR-AUC', note: 'On the same held-out test set' }, { value: '50+', label: 'Automated tests' }],
      hook: 'An authenticity score alone is not an explanation. I built a system that shows the evidence behind a prediction — and where that evidence stops.',
      problem: 'A detector that returns only a percentage gives the user little basis for evaluating its judgment. This project couples an authenticity estimate with interpretable evidence and clear uncertainty.',
      challenge: 'My initial prototype produced convincing explanations without measurement behind them. I replaced those with explanations based on values returned by the APIs, added multi-layer Grad-CAM and made the supplementary forensic checks explicitly heuristic. The goal was a more defensible result, not a more confident-sounding one.',
      decisions: [
        { title: 'Separate application logic from inference', body: 'React and TypeScript provide the interface; the Express gateway owns authentication, quotas and MongoDB persistence. FastAPI serves the PyTorch EfficientNet-B3 classifier independently so the ML workload is separated from application concerns.' },
        { title: 'Explain results without overclaiming', body: 'Grad-CAM combines attention from four feature blocks. Supplementary forensic checks are labeled as heuristics, not independent proof of manipulation. The interface supports an uncertain verdict instead of forcing every image into a confident binary answer.' },
        { title: 'Protect analysis history', body: 'JWT authentication, bcrypt password hashing, upload validation and ownership-scoped MongoDB queries protect access to analysis records. Reports and history support revisiting evidence.' },
        { title: 'Measure before claiming', body: 'An evaluation pipeline records held-out accuracy, ROC-AUC and PR-AUC. Results describe the actual portrait test set rather than implying universal detection performance.' },
      ],
      verification: '95.4% accuracy, 0.990 ROC-AUC and 0.986 PR-AUC on 307 held-out portrait images. 50+ automated tests, GitHub Actions CI and Docker Compose workflows support repeatable engineering checks.',
      limitations: 'The model was trained on portraits; performance on other imagery, novel manipulation techniques or production traffic is not established. Grad-CAM is an attention visualization, not proof of causation, and forensic heuristics are supplementary.',
      nextSteps: 'Evaluate on a larger and more diverse set, calibrate confidence, and investigate asynchronous video analysis.', 
      highlights: ['Integrated an EfficientNet-B3 model through a separate FastAPI inference service.', 'Developed Express APIs with JWT authentication, bcrypt password hashing, upload validation and ownership-scoped MongoDB persistence.', 'Added analysis history, downloadable reports, Grad-CAM explanations and supplementary forensic checks.', 'Evaluated the model on 307 held-out portrait images; maintained 50+ automated tests with GitHub Actions and Docker Compose.'],
      flow: ['Image upload', 'React + TypeScript', 'Express API', 'FastAPI / PyTorch', 'MongoDB / report'],
    },
  ] as Project[],
};
