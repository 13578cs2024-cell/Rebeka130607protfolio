/**
 * Central Portfolio Data & Editable Placeholders
 * -----------------------------------------------------------------------------
 * Edit this file to fill in your personal contact details, internship company/dates,
 * GitHub URL, static resume PDF path, or permanent certificate entries.
 */

export const personalInfo = {
  name: 'M. Rebekal',
  initials: 'MR',
  greeting: "Hello, I'm",
  role: 'Aspiring Software Developer | B.Sc Computer Science Student',
  heroQuote:
    'I am passionate about technology, web development and creating innovative applications. I enjoy learning new technologies and developing creative solutions.',
  aboutBio:
    'I am a Computer Science student interested in software development, web development and technology. I enjoy learning programming languages, designing websites and developing practical projects. I am a hardworking and enthusiastic learner who wants to improve my technical knowledge and build a successful career in IT.',

  // Optional static profile photo path (e.g., '/assets/profile.jpg' placed in public/assets/)
  // Leave empty ('') to use the built-in profile placeholder or in-browser photo upload.
  profileImageUrl: '',

  // Optional static resume PDF path (e.g., '/resume/M_Rebekal_Resume.pdf' placed in public/resume/)
  // Leave empty ('') to upload and download your resume PDF directly through the website.
  staticResumeUrl: '',
  staticResumeFileName: 'M_Rebekal_Resume.pdf',

  // Contact details (fill in when ready — placeholders are shown cleanly until configured)
  linkedinUrl: 'https://www.linkedin.com/in/rebekal-magaimai-nathan-385830429',
  linkedinLabel: 'linkedin.com/in/rebekal-magaimai-nathan-385830429',
  email: '', // Editable placeholder: e.g. 'rebekal.example@gmail.com'
  emailPlaceholder: 'Add your email in src/data/portfolioData.js',
  phone: '', // Editable placeholder: e.g. '+91 98765 43210'
  phonePlaceholder: 'Add your phone number in src/data/portfolioData.js',
  githubUrl: '', // Editable placeholder: e.g. 'https://github.com/your-username'
  githubPlaceholder: 'Add your GitHub profile in src/data/portfolioData.js',
  location: 'Chennai, Tamil Nadu (Madras University)',

  // Optional Formspree / backend endpoint for live contact form delivery.
  // Keep empty ('') when no backend is configured so the site never pretends messages were sent.
  contactFormEndpoint: '',
};

export const educationList = [
  {
    id: 'bsc-cs',
    degree: 'B.Sc Computer Science',
    college: 'Prince Shree Venkateshwar Arts and Science College',
    university: 'Madras University',
    period: '2024–2027',
    scoreLabel: 'Percentage',
    scoreValue: '76.55%',
    status: 'Pursuing',
    highlights: [
      'Core coursework in programming fundamentals, web technologies, and relational databases.',
      'Building practical frontend and web-based projects alongside academic studies.',
    ],
  },
];

export const technicalSkills = [
  {
    name: 'Java',
    level: 'Basic',
    category: 'Programming',
    description: 'Object-oriented fundamentals, syntax, control flow, and core problem solving.',
  },
  {
    name: 'SQL',
    level: 'Basic',
    category: 'Database',
    description: 'Relational database queries, table design, filtering, and basic joins.',
  },
  {
    name: 'HTML',
    level: null,
    category: 'Web Structure',
    description: 'Semantic HTML5 markup, accessible page structure, forms, and responsive layouts.',
  },
  {
    name: 'CSS',
    level: null,
    category: 'Styling & UI',
    description: 'Flexbox, CSS Grid, responsive media queries, transitions, and modern UI styling.',
  },
  {
    name: 'JavaScript',
    level: null,
    category: 'Interactivity',
    description: 'DOM manipulation, ES6+ syntax, client-side validation, and interactive logic.',
  },
  {
    name: 'React.js',
    level: null,
    category: 'Frontend Library',
    description: 'Reusable components, hooks, state management, and single-page application routing.',
  },
];

export const softSkills = [
  {
    name: 'Communication',
    description: 'Expressing technical concepts clearly and collaborating effectively with peers.',
  },
  {
    name: 'Teamwork',
    description: 'Contributing reliably in group assignments, project reviews, and shared tasks.',
  },
  {
    name: 'Problem Solving',
    description: 'Breaking down application requirements into structured, practical steps.',
  },
  {
    name: 'Time Management',
    description: 'Balancing academic coursework, project building, and continuous skill learning.',
  },
];

export const projectsList = [
  {
    id: 'electroworld',
    title: 'ElectroWorld – Electronics & Electrical E-Commerce Website',
    shortTitle: 'ElectroWorld E-Commerce',
    tagline: 'Responsive electronics & electrical online shopping experience',
    description:
      'A responsive electronics shopping website where users can explore electronic products, search products, manage shopping carts and browse categories.',
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    theme: 'purple',
    visualType: 'ecommerce',
    features: [
      'Interactive product catalog organized across electronics and electrical categories.',
      'Real-time product search and category browsing for quick item discovery.',
      'Shopping cart management with quantity updates, item removal, and subtotal calculation.',
      'Responsive UI designed for mobile, tablet, and desktop shopping experiences.',
    ],
    role: 'Frontend Developer',
    status: 'Academic / Personal Project',
    liveDemoUrl: '', // Editable placeholder
    sourceCodeUrl: '', // Editable placeholder
  },
  {
    id: 'smart-fashion-designer',
    title: 'AI-Powered Smart Fashion Designer & Virtual Tailoring Studio',
    shortTitle: 'Smart Fashion & Tailoring Studio',
    tagline: 'Virtual tailoring guidance, dress design tutorials & measurement assistance',
    description:
      'A web-based fashion design and virtual tailoring learning platform that provides step-by-step stitching instructions, fabric folding guidance, body measurements and dress design tutorials.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'AI Features'],
    theme: 'pink',
    visualType: 'fashion',
    features: [
      'Step-by-step stitching instructions structured for beginners and tailoring learners.',
      'Fabric folding guidance and dress design tutorials in a visual web studio.',
      'Body measurement reference workflows to assist custom garment planning.',
      'AI-assisted smart fashion design guidance where implemented.',
    ],
    role: 'Web Developer & Designer',
    status: 'Creative Tech Project',
    liveDemoUrl: '', // Editable placeholder
    sourceCodeUrl: '', // Editable placeholder
  },
  {
    id: 'shopping-cart-website',
    title: 'Shopping Cart Website',
    shortTitle: 'Shopping Cart Website',
    tagline: 'Clean HTML & CSS storefront built during internship training',
    description:
      'A shopping website developed using HTML and CSS as part of internship project work.',
    technologies: ['HTML', 'CSS'],
    theme: 'lavender',
    visualType: 'shopping',
    features: [
      'Structured product listing layout crafted using semantic HTML5.',
      'Clean visual presentation and card grid built with custom CSS3 styling.',
      'Shopping cart interface layout designed as part of practical internship project work.',
    ],
    role: 'Web Development Intern',
    status: 'Internship Project',
    liveDemoUrl: '', // Editable placeholder
    sourceCodeUrl: '', // Editable placeholder
  },
];

export const internshipInfo = {
  role: 'Web Development Intern',
  project: 'Shopping App / Shopping Cart Website',
  technologies: ['HTML', 'CSS'],
  // Editable placeholders because company name and dates have not been provided yet
  companyName: '', // e.g. 'ABC Tech Solutions'
  companyPlaceholder: 'Company Name (Editable Placeholder)',
  duration: '', // e.g. 'May 2025 – June 2025'
  durationPlaceholder: 'Internship Dates (Editable Placeholder)',
  summary:
    'Completed practical internship project work focused on building a Shopping App / Shopping Cart Website using semantic HTML and structured CSS layouts.',
  deliverables: [
    'Designed responsive storefront layout and product display sections using HTML5 and CSS3.',
    'Structured a clean shopping cart user interface aligned with modern e-commerce patterns.',
    'Practiced organized code structure and consistent styling across pages.',
  ],
};

// Keep empty by default so no fake certificates are shown.
// Users can add certificates interactively in the UI or permanently here.
export const staticCertificates = [];

export const interestsList = [
  {
    name: 'Dress Designing',
    description: 'Sketching silhouettes, exploring garment aesthetics, and combining colors creatively.',
  },
  {
    name: 'Tailoring',
    description: 'Translating measurements and patterns into precise, well-fitted garments.',
  },
  {
    name: 'Drawing',
    description: 'Practicing visual observation, proportion, and creative hand-drawn concepts.',
  },
  {
    name: 'Painting',
    description: 'Experimenting with color harmony, contrast, and expressive textures.',
  },
  {
    name: 'Listening to Music',
    description: 'Staying inspired, relaxed, and focused during study and coding sessions.',
  },
];
