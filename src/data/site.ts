export const profile = {
  name: 'Albertus Ivan Magung',
  short: 'Albertus Ivan',
  roles: ['Product Manager', 'Business Developer', 'Business Analyst', 'Founder & CEO'],
  location: 'Bogor, Indonesia',
  email: 'albertusivanm@gmail.com',
  phone: '+62 859 6594 8414',
  whatsapp: 'https://wa.me/6285965948414',
  cv: 'files/CV_Albertus_Ivan_Magung.docx',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/albertusivanmagung/' },
    { label: 'GitHub', href: 'https://github.com/albertusivanmagung' },
    { label: 'Instagram', href: 'https://www.instagram.com/albertusivanm/' },
  ],
  intro:
    'I turn ambiguous problems into products people actually use — blending market research, data and a founder’s ownership mindset to take ideas from first sketch to launch.',
  about:
    'Information Systems student at Tarumanagara University and Co-Founder & CEO of Convictio, a long-term stock investment platform. I have worked across EdTech, research, digital marketing and web development — and I have been running my own F&B business since 2023. I care about measurable impact, clear communication and shipping things that matter.',
};

export const stats = [
  { value: 30, suffix: '%', label: 'Customer satisfaction uplift' },
  { value: 25, suffix: '%', label: 'Faster feature rollout' },
  { value: 15, suffix: '%', label: 'Growth in user conversion' },
  { value: 35, suffix: '%', label: 'Increase in user engagement' },
];

export const experience = [
  {
    company: 'Convictio',
    role: 'Co-Founder & Chief Executive Officer',
    period: 'Aug 2026 — Present',
    place: 'Bogor · Remote',
    points: [
      'Lead strategy, market research on 150+ IDX-listed companies and product development.',
      'Led the customer-facing web app & admin panel — requirements, user flows and launch.',
      'Own product positioning, feature design and brand identity.',
    ],
    slug: 'convictio',
  },
  {
    company: 'Pesona Edukasi',
    role: 'Product Development Intern',
    period: 'Jan 2026 — Jun 2026',
    place: 'BSD · On-site',
    points: [
      'Built and managed digital learning content on LCMS (Moodle) — structure, elements and assessments.',
      'Authored LCMS guidelines & standards, mapped learning content and developed ICT materials.',
      'Partnered with cross-divisional teams to improve digital learning products.',
    ],
    slug: 'pesona-edukasi',
  },
  {
    company: 'Gipsy Research',
    role: 'Product Management Intern',
    period: 'Sep 2025 — Jan 2026',
    place: 'Jakarta · Remote',
    points: [
      'Supported the end-to-end product lifecycle, from ideation to iteration.',
      'Synthesised user-behaviour insights → +30% customer satisfaction.',
      'Coordinated cross-functional teams → +25% rollout efficiency; A/B tests → +15% conversion.',
    ],
    slug: 'gipsy-research',
  },
  {
    company: 'Dwi Putra',
    role: 'Product & Marketing Developer · Web Developer',
    period: 'Oct 2024 — Jan 2025',
    place: 'Lampung · Remote contract',
    points: [
      'Market & competitor analysis and marketing strategy → +35% user engagement.',
      'Built and maintained the company website with HTML, CSS & JavaScript from UI/UX wireframes.',
      'Cross-browser testing and debugging with 98% functionality accuracy.',
    ],
    slug: 'dwiputra-web',
  },
  {
    company: 'Dimsum Fuqi',
    role: 'Founder',
    period: 'Jun 2023 — Present',
    place: 'Bogor · Part-time',
    points: [
      'Identified product opportunities via market research → 40% more accurate campaign targeting.',
      'Optimise performance through sales metrics and customer-feedback analysis.',
    ],
    slug: 'dimsum-fuqi',
  },
];

export type Project = {
  slug: string;
  title: string;
  org: string;
  role: string;
  category: 'Experience' | 'Venture' | 'Competition' | 'Training' | 'Academic' | 'Self project';
  year: string;
  summary: string;
  challenge: string;
  approach: string[];
  outcome: { value: string; label: string }[];
  tools: string[];
  images: string[];
  links?: { label: string; href: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'convictio',
    title: 'Gamified value-investing education',
    org: 'Convictio',
    role: 'Co-Founder & CEO',
    category: 'Venture',
    year: '2026',
    featured: true,
    summary:
      'A gamified education platform that teaches long-term value investing through hands-on breakdowns of companies listed on the Indonesia Stock Exchange.',
    challenge:
      'Most new Indonesian investors learn from short-term hype. The challenge was to make fundamental analysis of real IDX issuers approachable, engaging and trustworthy for beginners.',
    approach: [
      'Researched 150+ IDX-listed companies to build the knowledge base behind the product.',
      'Defined product positioning, the feature roadmap and the gamified learning loop.',
      'Led delivery of the customer web app and the admin panel — requirements, user flows and launch.',
      'Shaped the brand identity, from naming and tone to the visual system.',
    ],
    outcome: [
      { value: '110', label: 'IDX companies with a DCF model' },
      { value: '2', label: 'Products shipped: web app & admin panel' },
      { value: '0→1', label: 'Idea to launched platform' },
    ],
    tools: ['Vercel', 'Supabase', 'GitHub', 'IDX data', 'Figma'],
    images: ['convictio-1.webp'],
    links: [
      { label: 'convictio.id', href: 'https://convictio.id' },
      { label: 'Instagram', href: 'https://www.instagram.com/convictio.id/' },
    ],
  },
  {
    slug: 'gipsy-research',
    title: 'Data-driven product iteration',
    org: 'Gipsy Research',
    role: 'Product Management Intern',
    category: 'Experience',
    year: '2025',
    featured: true,
    summary:
      'Supported the full product lifecycle — from discovery and prioritisation to experimentation — for a research-driven digital product.',
    challenge:
      'The team needed clearer prioritisation and faster, evidence-based decisions about which features to ship next.',
    approach: [
      'Analysed user behaviour and synthesised insights into actionable product requirements.',
      'Introduced RICE scoring and comparison matrices to prioritise the roadmap.',
      'Ran product experiments and A/B tests with cross-functional teams.',
    ],
    outcome: [
      { value: '+30%', label: 'Customer satisfaction' },
      { value: '+25%', label: 'Feature rollout efficiency' },
      { value: '+15%', label: 'User conversion' },
    ],
    tools: ['ClickUp', 'Microsoft Office', 'Product School frameworks'],
    images: ['gipsy-1.webp', 'gipsy-2.webp'],
  },
  {
    slug: 'pesona-edukasi',
    title: 'Digital learning product on LCMS',
    org: 'Pesona Edukasi',
    role: 'Product Development Intern',
    category: 'Experience',
    year: '2026',
    featured: true,
    summary:
      'Designed, structured and managed digital learning content and assessments on a Moodle-based LCMS.',
    challenge:
      'Learning content was inconsistent across courses, making it hard to scale and maintain quality.',
    approach: [
      'Structured courses, learning elements and assessments inside Moodle (LCMS).',
      'Wrote LCMS guidelines and standards to keep content consistent across teams.',
      'Mapped learning content and produced ICT materials with cross-divisional teams.',
    ],
    outcome: [
      { value: 'LCMS', label: 'Guidelines & standards authored' },
      { value: 'ICT', label: 'Learning materials developed' },
      { value: 'X-team', label: 'Cross-divisional collaboration' },
    ],
    tools: ['Moodle', 'JDoodle', 'Microsoft Office'],
    images: ['pesona-1.webp', 'pesona-2.webp', 'pesona-3.webp'],
  },
  {
    slug: 'dwiputra-web',
    title: 'Company website, wireframe to live',
    org: 'Dwi Putra Grup',
    role: 'Web Developer · Contract',
    category: 'Experience',
    year: '2024',
    featured: true,
    summary:
      'Built and maintained a responsive company website, translating UI/UX wireframes into production code.',
    challenge:
      'The business needed a credible online presence that worked reliably across browsers and devices.',
    approach: [
      'Designed in Figma, then translated wireframes into semantic HTML, CSS and JavaScript.',
      'Ran cross-browser testing and debugging before launch.',
      'Maintained and updated the site after release.',
    ],
    outcome: [
      { value: '98%', label: 'Functionality accuracy' },
      { value: 'Live', label: 'dwiputragrup.com' },
    ],
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    images: ['dwiputra-web-1.webp', 'dwiputra-web-2.webp'],
    links: [{ label: 'dwiputragrup.com', href: 'https://dwiputragrup.com' }],
  },
  {
    slug: 'dwiputra-marketing',
    title: 'Product & marketing strategy',
    org: 'Dwi Putra Grup',
    role: 'Product & Marketing Developer',
    category: 'Experience',
    year: '2025',
    summary:
      'Market and competitor analysis turned into a content-led marketing strategy for local brand growth.',
    challenge: 'Low engagement and limited brand visibility in the local market.',
    approach: [
      'Analysed competitors and target audiences to find positioning gaps.',
      'Designed educational, benefit-led social content (e.g. packaging & product quality).',
      'Measured engagement and iterated on content themes.',
    ],
    outcome: [
      { value: '+35%', label: 'User engagement' },
      { value: '↑', label: 'Local brand visibility' },
    ],
    tools: ['Canva', 'Market research'],
    images: ['dwiputra-mkt-1.webp', 'dwiputra-mkt-2.webp'],
  },
  {
    slug: 'dimsum-fuqi',
    title: 'Building an F&B brand from scratch',
    org: 'Dimsum Fuqi',
    role: 'Founder & CEO',
    category: 'Venture',
    year: '2023 — now',
    featured: true,
    summary: 'A homegrown dim sum brand in Bogor, running and growing since 2023.',
    challenge:
      'Compete in a crowded local food market with a small budget, and find the right customers to target.',
    approach: [
      'Ran market and competitor research to spot product opportunities.',
      'Built the brand identity and social presence.',
      'Tracked sales metrics and customer feedback to optimise products and campaigns.',
    ],
    outcome: [
      { value: '+40%', label: 'Campaign targeting accuracy' },
      { value: '3+ yrs', label: 'Operating since 2023' },
    ],
    tools: ['Canva', 'Figma', 'Microsoft Word', 'Microsoft Excel'],
    images: ['dimsum-1.webp', 'dimsum-2.webp', 'dimsum-3.webp'],
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/dimsumfuqi/' }],
  },
  {
    slug: 'nusagreen',
    title: 'NusaGreen — Business Plan',
    org: 'Youngpreneur Quest Innovation',
    role: 'Team member · Business & web design',
    category: 'Competition',
    year: '2024',
    featured: true,
    summary:
      'A sustainability-focused business plan and web prototype that reached the provincial final.',
    challenge: 'Pitch a viable, sustainable business and present it convincingly to judges.',
    approach: [
      'Developed the business model, market analysis and financial plan.',
      'Designed the NusaGreen web prototype in Figma.',
    ],
    outcome: [{ value: 'Top 10', label: 'Provincial finalist, West Java' }],
    tools: ['Figma', 'Business model canvas'],
    images: ['nusagreen-1.webp'],
    links: [
      {
        label: 'Figma prototype',
        href: 'https://www.figma.com/proto/jkf9nmd8zSFtsINojbH9ac/NusaGreen---Web-Design---Albert---Mitha?node-id=7-1427&starting-point-node-id=7%3A1427',
      },
    ],
  },
  {
    slug: 'bpc-prasmul',
    title: 'Business Plan Competition',
    org: 'Prasetiya Mulya University',
    role: 'Team member',
    category: 'Competition',
    year: '2024',
    summary: 'A food-business plan and digital ordering concept that advanced to the semi-final.',
    challenge: 'Build a fundable F&B concept with a clear digital channel.',
    approach: ['Researched the market and validated the concept.', 'Designed the app/web ordering prototype.'],
    outcome: [{ value: 'Semi-final', label: 'BPC Prasetiya Mulya' }],
    tools: ['Figma', 'Canva'],
    images: ['prasmul-1.webp'],
    links: [
      { label: 'Proposal', href: 'https://drive.google.com/file/d/1bV5nj_-xt94qIBj4AppD9Vg9_LWRG2dn/view?usp=sharing' },
    ],
  },
  {
    slug: 'dataviz',
    title: 'Supermarket sales dashboard',
    org: 'Self project',
    role: 'Data analyst',
    category: 'Self project',
    year: '2025',
    featured: true,
    summary: 'An interactive dashboard that turns raw supermarket transactions into decisions.',
    challenge: 'Make revenue, product and payment trends readable at a glance.',
    approach: [
      'Cleaned and modelled the sales dataset in Excel.',
      'Designed KPI cards, time-series and category breakdowns in Power BI.',
    ],
    outcome: [{ value: '1', label: 'End-to-end BI dashboard' }],
    tools: ['Power BI', 'Microsoft Excel'],
    images: ['dataviz-1.webp'],
  },
  {
    slug: 'shoesgangs',
    title: 'Educational content writing',
    org: 'Shoesgangs',
    role: 'Content Writer · Freelance',
    category: 'Experience',
    year: '2024',
    summary: 'Wrote educational, swipe-friendly social content for a shoe-care brand.',
    challenge: 'Make product education engaging on social media.',
    approach: ['Researched topics and wrote carousel copy.', 'Produced visuals in Canva.'],
    outcome: [{ value: 'Carousel', label: 'Educational series' }],
    tools: ['Canva', 'Microsoft Word'],
    images: ['shoesgangs-1.webp'],
  },
  {
    slug: 'elearning-web',
    title: 'E-learning platform website',
    org: 'Tarumanagara University',
    role: 'Web developer',
    category: 'Academic',
    year: '2024',
    summary: 'From web design to a working e-learning website.',
    challenge: 'Turn a design into a functional, multi-page web application.',
    approach: ['Designed the UI.', 'Built it with HTML, CSS, JavaScript and PHP.'],
    outcome: [{ value: 'Full-stack', label: 'Design → development' }],
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    images: ['elearning-1.webp', 'elearning-2.webp'],
  },
  {
    slug: 'software-dev',
    title: 'Attendance system design',
    org: 'Tarumanagara University',
    role: 'System designer',
    category: 'Academic',
    year: '2024',
    summary: 'System design with UML diagrams, then a working website.',
    challenge: 'Model a system properly before building it.',
    approach: ['Created use case and flow diagrams.', 'Prototyped in Figma and built the web app.'],
    outcome: [{ value: 'UML', label: 'Diagrams to product' }],
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript', 'PHP'],
    images: ['software-1.webp', 'software-2.webp', 'software-3.webp'],
    links: [{ label: 'Figma file', href: 'https://www.figma.com/design/N9Pb109A3MJEOnspEXZd16/Untitled?node-id=0-1' }],
  },
  {
    slug: 'etl',
    title: 'ETL & data warehouse',
    org: 'Tarumanagara University',
    role: 'Data engineer',
    category: 'Academic',
    year: '2025',
    summary: 'Designing data to be extracted, transformed and loaded into a cube.',
    challenge: 'Structure operational data for analytical queries.',
    approach: ['Designed star schema and ETL flows.', 'Built the cube in SQL Server.'],
    outcome: [{ value: 'OLAP', label: 'Analytical cube' }],
    tools: ['SQL Server'],
    images: ['etl-1.webp', 'etl-2.webp'],
  },
  {
    slug: 'decision-support',
    title: 'Decision support system',
    org: 'Tarumanagara University',
    role: 'Analyst & developer',
    category: 'Academic',
    year: '2025',
    summary: 'Mathematical decision models, implemented as a web app.',
    challenge: 'Make complex multi-criteria decisions transparent.',
    approach: ['Modelled the decision method in Excel.', 'Implemented it as a web application.'],
    outcome: [{ value: 'MCDM', label: 'Model to web' }],
    tools: ['Excel', 'HTML', 'CSS', 'JavaScript'],
    images: ['dss-1.webp', 'dss-2.webp'],
  },
  {
    slug: 'big-data',
    title: 'Climate trends — big data journal',
    org: 'Tarumanagara University',
    role: 'Researcher',
    category: 'Academic',
    year: '2025',
    summary: 'Cleaning raw climate data and publishing the analysis as a journal paper.',
    challenge: 'Turn messy raw data into a credible research narrative.',
    approach: ['Cleaned and analysed data in Python.', 'Visualised results and wrote the paper.'],
    outcome: [{ value: 'Journal', label: 'Research paper' }],
    tools: ['Python', 'Excel', 'Word'],
    images: ['bigdata-1.webp'],
    links: [{ label: 'Read the paper', href: 'https://docs.google.com/document/d/1M9YxGcKrb3gk76_3ridG-tMPHZtyGig7/edit?usp=sharing' }],
  },
  {
    slug: 'adsi',
    title: 'Enterprise system analysis & design',
    org: 'Tarumanagara University',
    role: 'System analyst',
    category: 'Academic',
    year: '2024',
    summary: 'Designing an enterprise system with DFDs and context diagrams.',
    challenge: 'Capture business processes accurately in system models.',
    approach: ['Mapped processes into context diagrams and DFDs.'],
    outcome: [{ value: 'DFD', label: 'Enterprise models' }],
    tools: ['Draw.io', 'Word'],
    images: ['adsi-1.webp', 'adsi-2.webp'],
  },
];

export const training = [
  { org: 'IBM × Hacktiv8', title: 'Data Classification & Summarization using IBM Granite', date: 'Jul 2025', image: 'ibm-1.webp' },
  { org: 'Hacktiv8', title: 'AI Productivity & AI API Integration for Developers', date: '2025', image: 'hacktiv8-1.webp' },
  { org: 'Bitslab Academy', title: 'Azure AI Fundamentals Preparation', date: 'May — Jul 2025', image: '' },
  { org: 'dibimbing.id', title: 'Product & Project Management', date: '2024', image: 'dibimbing-1.webp' },
  { org: 'Product School', title: 'Product Discovery Micro-Certification (AI)', date: 'Jan 2024', image: '' },
  { org: 'RevoU', title: 'Product Management Mini Course', date: 'Sep 2023', image: '' },
  { org: 'Candrabaga Tarumanagara', title: 'CEO Bootcamp', date: 'Sep 2023', image: '' },
];

export const skills = {
  'Product & Business': ['Product Management', 'Product Development', 'Business Development', 'Market Research', 'Business Analysis', 'A/B Testing', 'Marketing Strategy', 'Content Writing'],
  'Tools & Tech': ['Figma', 'Power BI', 'Excel', 'Python', 'ClickUp', 'Moodle', 'HTML', 'CSS', 'JavaScript', 'Canva'],
  'Ways of working': ['Leadership', 'Communication', 'Critical Thinking', 'Problem Solving', 'Time Management', 'Teamwork'],
};
