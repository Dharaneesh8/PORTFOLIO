export interface BentoSkill {
  id: string;
  title: string;
  description: string;
  spanClass: string;
  iconKey:
    | 'python'
    | 'sql'
    | 'pytorch'
    | 'sklearn'
    | 'java'
    | 'pandas'
    | 'viz'
    | 'vision'
    | 'git';
}

export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Data Analysis'
  | 'Machine Learning'
  | 'Visualization'
  | 'Tools & System';

export interface SkillOrb {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  key: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
  accentColor: 'cyan' | 'amber' | 'blue';
}

export interface EducationItem {
  id: string;
  institution: string;
  shortCode: string;
  degree: string;
  period: string;
  field: string;
  score: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  emblem: 'solar' | 'workforce' | 'vision' | 'wordcraft' | 'crashcast' | 'geoscience';
  metrics: { label: string; value: string }[];
}

export interface CertificationItem {
  id: string;
  category: string;
  title: string;
  issuer: string;
  scope: string;
  details: string;
  courses?: string[];
}

export const PROFILE = {
  brandWordmark: '<Dharaneesh/>',
  domain: 'dharaneeshj.me',
  name: 'Dharaneesh J',
  firstName: 'Dharaneesh',
  lastName: 'J',
  headlineRole: 'AI & Data Science Engineer | Machine Learning & Analytics',
  headlineStack: 'Python · PyTorch · Scikit-learn · Power BI · Grafana',
  location: 'Tiruppur, Tamil Nadu, India',
  email: 'dharaneeshj8@gmail.com',
  phone: '+91 7867920207',
  photoUrl: '/assets/dharaneesh-photo.jpeg',
  resumeUrl: '/assets/aistudio/Resume_Dharaneesh_0ac74c0e.pdf',
  objective:
    'Dedicated Artificial Intelligence and Data Science student seeking to apply analytical, programming and machine learning skills to develop data-driven solutions that support business objectives, while contributing to organizational growth and enhancing technical expertise in a dynamic environment.',
  bioParagraphs: [
    'Artificial Intelligence and Data Science practitioner focused on building predictive machine learning pipelines, interactive analytics dashboards, and automated computer vision workflows.',
    'Experienced with Python, PyTorch, Scikit-learn, SQL, Power BI, and Grafana to turn raw telemetry and business data into clear, actionable insights.',
    'Open to AI/ML Engineering, Data Science, Data Analytics, and Software Engineering internships and full-time roles.',
  ],
  socials: {
    github: 'https://github.com/Dharaneesh8',
    githubAlt: 'https://github.com/J-DHARANEESH',
    linkedin: 'https://www.linkedin.com/in/dharaneesh-j-226601290/',
    leetcode: 'https://leetcode.com/u/dharaneesh_8/',
  },
} as const;

export const BENTO_SKILLS: BentoSkill[] = [
  {
    id: 'python',
    title: 'Python',
    description: 'ML pipelines, scripting & automation',
    spanClass: 'col-span-2 sm:col-span-3 md:row-span-2',
    iconKey: 'python',
  },
  {
    id: 'sql',
    title: 'SQL & Modeling',
    description: 'Analytical queries & relational schemas',
    spanClass: 'col-span-2 sm:col-span-3 md:row-span-2',
    iconKey: 'sql',
  },
  {
    id: 'pytorch',
    title: 'PyTorch',
    description: 'Deep learning models',
    spanClass: 'col-span-1 sm:col-span-2 md:row-span-2',
    iconKey: 'pytorch',
  },
  {
    id: 'sklearn',
    title: 'Scikit-learn',
    description: 'Regression & classification',
    spanClass: 'col-span-1 sm:col-span-2 md:row-span-2',
    iconKey: 'sklearn',
  },
  {
    id: 'java',
    title: 'Java',
    description: 'OOP & backend apps',
    spanClass: 'col-span-2 sm:col-span-2 md:row-span-2',
    iconKey: 'java',
  },
  {
    id: 'pandas',
    title: 'Pandas, NumPy & SciPy',
    description: 'Vectorized data wrangling & statistical computation',
    spanClass: 'col-span-2 sm:col-span-3 md:row-span-2',
    iconKey: 'pandas',
  },
  {
    id: 'viz',
    title: 'Power BI & Grafana',
    description: 'Executive KPIs & real-time telemetry dashboards',
    spanClass: 'col-span-2 sm:col-span-3 md:row-span-2',
    iconKey: 'viz',
  },
  {
    id: 'vision',
    title: 'Computer Vision',
    description: 'Keras, Teachable Machine & detection workflows',
    spanClass: 'col-span-2 sm:col-span-3 md:row-span-2',
    iconKey: 'vision',
  },
  {
    id: 'git',
    title: 'Git, GitHub & VS Code',
    description: 'Version control & collaborative engineering',
    spanClass: 'col-span-2 sm:col-span-3 md:row-span-2',
    iconKey: 'git',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Data Analysis',
  'Machine Learning',
  'Visualization',
  'Tools & System',
];

export const SKILL_ORBS: SkillOrb[] = [
  { name: 'Python', category: 'Programming', key: 'python' },
  { name: 'Java', category: 'Programming', key: 'java' },
  { name: 'SQL', category: 'Programming', key: 'sql' },
  { name: 'NumPy', category: 'Data Analysis', key: 'numpy' },
  { name: 'Pandas', category: 'Data Analysis', key: 'pandas' },
  { name: 'Matplotlib', category: 'Data Analysis', key: 'matplotlib' },
  { name: 'SciPy', category: 'Data Analysis', key: 'scipy' },
  { name: 'Seaborn', category: 'Data Analysis', key: 'seaborn' },
  { name: 'Scikit-learn', category: 'Machine Learning', key: 'sklearn' },
  { name: 'PyTorch', category: 'Machine Learning', key: 'pytorch' },
  { name: 'Power BI', category: 'Visualization', key: 'powerbi' },
  { name: 'Grafana', category: 'Visualization', key: 'grafana' },
  { name: 'Tableau', category: 'Visualization', key: 'tableau' },
  { name: 'Git', category: 'Tools & System', key: 'git' },
  { name: 'GitHub', category: 'Tools & System', key: 'github' },
  { name: 'VS Code', category: 'Tools & System', key: 'vscode' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys',
    organization: 'Infosys Springboard',
    role: 'Virtual Internship 7.0',
    period: '06/2026 – 08/2026',
    location: 'Remote',
    highlights: [
      'Learned fundamentals of Power BI, including data loading, Power Query transformation, and relational data modeling.',
      'Gained practical understanding of executive dashboard design, interactive visualizations, KPIs, and business analysis.',
    ],
    stack: ['Power BI', 'Data Modeling', 'KPI Design', 'Business Analytics'],
    accentColor: 'cyan',
  },
  {
    id: 'svasti',
    organization: 'Svasti Solutions',
    role: 'Machine Learning Intern',
    period: '07/2025 – 06/2026',
    location: 'Madurai, India',
    highlights: [
      'Learned machine learning fundamentals and implemented key classification and regression algorithms on real datasets.',
      'Studied computer vision basics, including object detection and automated image recognition workflows.',
      'Gained hands-on knowledge of time-series prediction, relational databases, and data visualization using monitoring tools.',
    ],
    stack: ['Python', 'Scikit-learn', 'Computer Vision', 'Time-Series', 'Monitoring'],
    accentColor: 'blue',
  },
  {
    id: 'thrivein',
    organization: 'ThriveIn AI Club · VCET',
    role: 'Executive Member',
    period: 'Campus Leadership',
    location: 'Velalar College of Engineering & Technology',
    highlights: [
      'Organized peer machine learning workshops, coding sessions, and student-led AI technical showcases.',
      'Mentored junior cohorts on Python data analysis foundations, Git workflows, and hackathon rapid prototyping.',
    ],
    stack: ['Community Leadership', 'AI Workshops', 'Mentorship'],
    accentColor: 'amber',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'vcet',
    institution: 'Velalar College of Engineering and Technology',
    shortCode: 'VCET',
    degree: 'Bachelor of Technology',
    period: '2023 – 2027',
    field: 'Artificial Intelligence & Data Science',
    score: 'CGPA: 8.10',
  },
  {
    id: 'kathiravan',
    institution: 'Kathiravan Matriculation Higher Secondary School',
    shortCode: 'KMHSS',
    degree: 'Higher Secondary Education (HSC)',
    period: '2023',
    field: 'Mathematics & Computer Science Stream',
    score: 'XII: 86%',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'solar-power',
    title: 'Solar Power Predicting System',
    category: 'Energy Forecasting',
    summary:
      'Predictive solar energy output forecasting pipeline built on the NIT Puducherry dataset with real-time predicted vs. actual telemetry in Grafana.',
    highlights: [
      'Engineered irradiance and ambient temperature time-series features on the NIT Puducherry solar dataset.',
      'Integrated a live Grafana monitoring dashboard tracking predicted vs. actual kilowatt output.',
    ],
    stack: ['Python', 'Scikit-learn', 'Grafana', 'Time-Series'],
    githubUrl: 'https://github.com/Dharaneesh8/Solar-Power-Prediction',
    emblem: 'solar',
    metrics: [
      { label: 'Dataset', value: 'NIT Puducherry' },
      { label: 'Telemetry', value: 'Live Grafana' },
      { label: 'Target', value: 'kW Forecast' },
    ],
  },
  {
    id: 'workforce-analytics',
    title: 'AI-Powered Workforce Analytics & Talent Intelligence',
    category: 'People Intelligence',
    summary:
      'Interactive workforce intelligence platform analyzing employee performance, satisfaction indices, and ML-predicted attrition risk.',
    highlights: [
      'Built an interactive React analytics dashboard tracking department performance, satisfaction, and retention.',
      'Implemented supervised ML models to score employee attrition risk and surface actionable HR insights.',
    ],
    stack: ['Python', 'ML', 'React', 'AWS'],
    githubUrl:
      'https://github.com/Dharaneesh8/AI-Powered-Workforce-Analytics-Talent-Intelligence-Dashboard',
    emblem: 'workforce',
    metrics: [
      { label: 'Modeling', value: 'Attrition Risk' },
      { label: 'Interface', value: 'React KPI UI' },
      { label: 'Cloud', value: 'AWS Ready' },
    ],
  },
  {
    id: 'image-prediction',
    title: 'Image Prediction with E-Mail Notification',
    category: 'Computer Vision',
    summary:
      'Automated image classification workflow combining Google Teachable Machine & Keras models with instant SMTP email and TTS alerts.',
    highlights: [
      'Trained custom visual recognition classifiers using Google Teachable Machine exported to Keras.',
      'Automated real-time alert dispatches via SMTP email notifications and text-to-speech voice output.',
    ],
    stack: ['Python', 'Keras', 'Teachable Machine', 'SMTP'],
    githubUrl: 'https://github.com/Dharaneesh8/Image-prediction-with-email-notification',
    emblem: 'vision',
    metrics: [
      { label: 'Inference', value: 'Keras Model' },
      { label: 'Alerting', value: 'SMTP + TTS' },
      { label: 'Trigger', value: 'Confidence Gate' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'hackathons',
    category: 'Hackathons',
    title: 'Smart India Hackathon 2024 & 24 Hours Hackathon - VIT, Chennai',
    issuer: 'Ministry of Education · VIT Chennai',
    scope: 'National & Collegiate',
    details:
      'Collaborated in rapid prototyping sprints solving real-world engineering problem statements under 24-hour constraints.',
  },
  {
    id: 'hackerrank',
    category: 'HackerRank',
    title: 'SQL (Intermediate) Certification',
    issuer: 'HackerRank',
    scope: 'Verified Credential',
    details:
      'Verified proficiency in complex joins, aggregations, subqueries, and relational analytical query optimization.',
  },
  {
    id: 'nptel',
    category: 'NPTEL Certification',
    title: 'Three Certified NPTEL Courses',
    issuer: 'IIT / NPTEL Online',
    scope: '3 NPTEL Courses',
    details: 'Completed certified coursework across three core engineering domains:',
    courses: [
      'Privacy and Security in Online Social Media',
      'Software Engineering',
      'Introduction to Industry 4.0 and Industrial Internet of Things',
    ],
  },
  {
    id: 'paper-presentation',
    category: 'Paper Presentation',
    title: 'AI in Gaming & Generative AI',
    issuer: 'Technical Symposium Presentation',
    scope: 'Research & Speaking',
    details:
      'Presented technical papers exploring adaptive intelligence systems in interactive gaming and generative AI architectures.',
  },
  {
    id: 'workshops',
    category: 'Workshop',
    title: 'Large Language Model & Data Analytics using Power BI',
    issuer: 'Hands-on Technical Training',
    scope: 'Applied Training',
    details:
      'Completed intensive workshops covering modern Large Language Model workflows and interactive Power BI data analytics.',
  },
];
