/**
 * Single source of truth for all portfolio content.
 * Edit values here—no resume copy is hardcoded inside UI components.
 */
export const profile = {
  identity: {
    name: 'Guru Saran Satsangi Peddinti',
    shortName: 'Guru Saran',
    monogram: 'GS',
    // Optional profile photo: place file at public/avatar.jpg and set '/avatar.jpg'
    avatar: '',
    location: 'Vizianagaram, Andhra Pradesh, India',
    email: 'saransatsangiguru@gmail.com',
    phone: '+91 9581756162',
    fullLocation: 'Jami, Vizianagaram, Andhra Pradesh',
    resumeUrl: '/guru-saran.pdf',
    portfolioUrl: 'TODO_PORTFOLIO_URL',
    githubUrl: 'https://github.com/GurusaranSP',
    linkedinUrl: 'https://www.linkedin.com/in/gurusaransp?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },

  nav: [
    { id: 'about', label: 'About' },
    { id: 'pipeline', label: 'Pipeline' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    layer: 'layer_00 · input',
    eyebrow: '> model.load("guru_saran") ✓',
    roles: [
      'Data Science Student @ IIT Madras',
      'Data Engineer',
      'ML Practitioner',
      'Python Developer',
    ],
    subcopy:
      'I build end-to-end data pipelines and machine learning workflows, from raw ingestion to insights that drive decisions.',
    primaryCta: 'View Projects',
    secondaryCta: 'Download Resume',
    tensorBadge: '[1, 000, 000 × 12]',
    trainingCard: {
      title: 'training_run · pharmacy_risk_v1',
      status: 'converged ✓',
      xLabel: 'epoch',
      yLabel: 'loss',
      finalLoss: '0.042',
      epochs: 24,
      batchSize: '4,096',
      points: [
        0.92, 0.78, 0.65, 0.54, 0.44, 0.36, 0.29, 0.23, 0.19, 0.15, 0.12, 0.095,
        0.078, 0.064, 0.055, 0.049, 0.045, 0.042,
      ],
    },
  },

  about: {
    layer: 'layer_01 · about',
    title: 'Architecture & Summary',
    subtitle: 'Core capabilities, quantitative impact, and current model state.',
    summary:
      'Data Science student at IIT Madras with a strong foundation in Python, SQL, statistics, and machine learning. Skilled in designing and implementing end-to-end data analytics workflows encompassing data ingestion, transformation, visualization, and predictive modeling. Proficient in leveraging big data and MLOps tools such as Apache Spark, Databricks, Delta Lake, and MLflow to build scalable and efficient data solutions.',
    metrics: [
      { value: 1, suffix: 'M+', label: 'records processed', tensor: '[10⁶ × 12]' },
      { value: 60, suffix: '%', label: 'faster PDF processing', tensor: 'thread_pool' },
      { value: 50, suffix: '%', label: 'faster rendering', tensor: 'qt_cache' },
      { value: 4, suffix: '+', label: 'shipped projects', tensor: 'prod_ready' },
    ],
    modelCard: [
      { key: 'focus', value: 'data engineering + ML' },
      { key: 'stack', value: 'python · spark · databricks' },
      { key: 'currently', value: 'BS @ IIT Madras (2nd year)' },
      { key: 'status', value: 'open to internships' },
    ],
  },

  pipeline: {
    layer: 'layer_02 · pipeline',
    title: 'Pharmacy Analytics Lakehouse (Databricks)',
    subtitle: 'Featured end-to-end Lakehouse architecture built on Spark and Delta Lake.',
    period: 'Dec 2025 – Jan 2026',
    tensorShape: '[1,000,000 × 12]',
    githubUrl: 'https://github.com/GurusaranSP/pharmacy-analytics-lakehouse',
    stages: [
      {
        id: 'source',
        name: 'Source',
        subtitle: 'synthetic transactions',
        tier: 'source',
        records: '1,000,000+ rows',
        latency: 'Batch + Stream',
        summary:
          'Synthetic retail pharmacy transaction generator simulating SKU movement, store inventory, batch expiry dates, and pricing events.',
        operations: [
          'Generates realistic multi-store pharmacy POS & inventory feeds',
          'Captures supplier lead times, unit prices, and shelf-life windows',
          'Stages raw CSV/JSON partitions into cloud object storage',
        ],
      },
      {
        id: 'bronze',
        name: 'Bronze',
        subtitle: 'raw ingest',
        tier: 'bronze',
        records: 'Append-only Delta',
        latency: 'Auto Loader',
        summary:
          'Immutable raw landing zone preserving full source fidelity, schema metadata, and ingestion timestamps in Delta Lake format.',
        operations: [
          'Ingests raw transaction batches with zero destructive edits',
          'Enforces ingestion audit columns (_ingested_at, _source_file)',
          'Enables deterministic replay for downstream schema evolution',
        ],
      },
      {
        id: 'silver',
        name: 'Silver',
        subtitle: 'cleaned, conformed',
        tier: 'silver',
        records: 'Deduplicated & typed',
        latency: 'Spark SQL',
        summary:
          'Conformed enterprise layer applying null handling, deduplication, currency normalization, and referential integrity across SKUs and stores.',
        operations: [
          'Cleans malformed timestamps, negative quantities, and duplicates',
          'Partitions Delta tables by transaction date and store region',
          'Applies Spark query tuning and Z-ordering for low-latency joins',
        ],
      },
      {
        id: 'gold',
        name: 'Gold',
        subtitle: 'business aggregates',
        tier: 'gold',
        records: 'KPI Feature Marts',
        latency: 'Sub-second SQL',
        summary:
          'Curated analytical tables and ML feature stores engineered for executive KPIs, expiry risk scoring, and demand signals.',
        operations: [
          'Aggregates daily stock turnover, margin trends, and expiry exposure',
          'Builds rolling window features for Spark ML pipelines',
          'Serves governed SQL endpoints with ACID guarantees',
        ],
      },
      {
        id: 'serving',
        name: 'Dashboards + ML',
        subtitle: 'insights & predictions',
        tier: 'serving',
        records: 'Spark ML + MLflow',
        latency: 'Tracked runs',
        summary:
          'Interactive operational dashboards paired with Regression & Classification models tracked in MLflow for inventory risk forecasting.',
        operations: [
          'Visualizes inventory availability, expiry risk, and pricing trends',
          'Trains Linear & Logistic Regression models in Spark ML',
          'Logs model metrics, parameters, and artifacts via MLflow',
        ],
      },
    ],
    highlights: [
      'Designed an end-to-end analytics lakehouse using Databricks and Apache Spark for pharmacy data management and insights.',
      'Generated and processed 1,000,000+ synthetic pharmacy transaction records to simulate real-world retail operations.',
      'Implemented Medallion Architecture (Bronze, Silver, Gold) using Delta Lake for structured data processing and governance.',
      'Built scalable ingestion, transformation, and analytics pipelines supporting real-time and batch workloads.',
      'Developed interactive dashboards for inventory availability, expiry risk, pricing trends, and KPIs.',
      'Applied Linear Regression and Logistic Regression models for stock risk prediction and TODO(complete this bullet from the original resume).',
      'Optimized Spark performance through partitioning strategies and query tuning for faster data processing.',
    ],
    tags: [
      'Databricks',
      'Apache Spark',
      'Spark SQL',
      'Delta Lake',
      'Spark ML',
      'MLflow',
      'Python',
    ],
    caseStudy: {
      overview:
        'A production-patterned retail pharmacy Lakehouse demonstrating how raw high-volume operational events transform into governed KPIs and predictive risk models inside Databricks.',
      architectureNotes: [
        'Bronze Layer: Schema-on-read ingestion preserving immutable historical logs for auditability and reprocessing.',
        'Silver Layer: Standardized types, deduplicated keys, and date/store partitioning to eliminate skewed joins.',
        'Gold Layer: Aggregated inventory health, expiry exposure windows, and ML feature tables optimized for BI queries.',
      ],
      mlWorkflow: [
        'Feature assembly using Spark ML VectorAssembler across rolling 7/30-day sales velocity and days-to-expiry.',
        'Linear Regression for continuous demand/stockout horizon estimation and Logistic Regression for binary stock-risk alerts.',
        'Experiment tracking and reproducible parameter logging managed with MLflow.',
      ],
      optimizations: [
        'Date-based Delta table partitioning reducing scan volume across analytical queries.',
        'Query plan inspection and join tuning to minimize shuffle overhead across 1M+ rows.',
      ],
    },
  },

  projects: {
    layer: 'layer_03 · projects',
    title: 'Selected Models & Systems',
    subtitle: 'Data engineering workflows, desktop utilities, and educational tools.',
    categories: ['All', 'Data/ML', 'Desktop Apps', 'Education'],
    items: [
      {
        id: 'pdf-audiobook',
        title: 'PDF Reader & Audiobook Generator',
        category: 'Desktop Apps',
        icon: 'Headphones',
        hook: 'Python application converting PDFs to spoken audio via multithreaded text-to-speech.',
        bullets: [
          'Converts multi-page PDF documents into clear spoken audio using automated text-to-speech synthesis.',
          'Includes page selection, interactive navigation controls, and multilingual voice output support.',
          'Cut processing time by ~60% through multithreading and optimized document I/O pipelines.',
        ],
        metric: { value: 60, suffix: '%', label: 'faster processing' },
        tags: ['Python', 'PyPDF2', 'pyttsx3', 'Threading'],
        githubUrl: 'https://github.com/GurusaranSP/Pdf-Reader-Audiobook',
      },
      {
        id: 'desktop-browser',
        title: 'Desktop Web Browser',
        category: 'Desktop Apps',
        icon: 'Globe',
        hook: 'Lightweight desktop browser built with PyQt5 and QtWebEngine for responsive navigation.',
        bullets: [
          'Engineered a lightweight desktop web browser powered by PyQt5 and QtWebEngine.',
          'Supports tabbed browsing, integrated search, navigation controls, and session persistence.',
          'Improved page rendering performance by ~50% through efficient resource management.',
        ],
        metric: { value: 50, suffix: '%', label: 'faster rendering' },
        tags: ['Python', 'PyQt5', 'QtWebEngine'],
        githubUrl: 'https://github.com/GurusaranSP/Web-Browser',
      },
      {
        id: 'eduhax-python',
        title: 'Educational Python Projects – Eduhax',
        category: 'Education',
        icon: 'BookOpen',
        hook: 'GUI-first utilities and Turtle graphics exercises built to teach core Python concepts.',
        bullets: [
          'Created Digital Clock, Alarm Clock, QR Code Generator, and URL Shortener applications.',
          'Built Turtle-graphics projects teaching programming logic, loops, and visual geometry.',
          'Prioritized clean GUI-first, accessible design tailored for first-time Python learners.',
        ],
        metric: null,
        tags: ['Python', 'Tkinter', 'Turtle'],
        githubUrl: 'https://github.com/GurusaranSP/Eduhax_Projects',
      },
      {
        id: 'pharmacy-lakehouse-card',
        title: 'Pharmacy Analytics Lakehouse',
        category: 'Data/ML',
        icon: 'Database',
        hook: 'End-to-end Medallion Lakehouse processing 1M+ pharmacy transactions in Databricks.',
        bullets: [
          'Implemented Bronze, Silver, and Gold Delta Lake pipelines using Apache Spark & Spark SQL.',
          'Built inventory availability, expiry risk, and pricing trend KPI dashboards.',
          'Trained Spark ML regression models tracked via MLflow for stock risk prediction.',
        ],
        metric: { value: 1, suffix: 'M+', label: 'records processed' },
        tags: ['Databricks', 'Apache Spark', 'Delta Lake', 'MLflow'],
        githubUrl: 'TODO_PHARMACY_GITHUB_URL',
        anchorHref: '#pipeline',
        anchorLabel: 'Inspect Architecture',
      },
    ],
  },

  experience: {
    layer: 'layer_04 · experience',
    title: 'Training Epochs',
    subtitle: 'Applied engineering experience and foundational industry work.',
    items: [
      {
        epoch: 'epoch_01',
        role: 'Python Developer Intern',
        company: 'Eduhax',
        location: 'Visakhapatnam, India',
        period: 'Sep 2021 – Oct 2021',
        bullets: [
          'Developed beginner-friendly Python applications supporting interactive learning on an educational platform.',
          'Designed GUI-based tools using Tkinter and Turtle Graphics, enhancing user engagement and usability.',
          'Built functional projects including a Digital Clock, Alarm Clock, QR Code Generator, and URL Shortener to demonstrate core programming concepts.',
          'Improved code modularity, readability, and accessibility for new Python learners.',
        ],
      },
    ],
  },

  education: {
    layer: 'layer_05 · education',
    title: 'Academic Pre-Training',
    subtitle: 'Formal computer engineering foundation and ongoing Data Science degree.',
    items: [
      {
        degree: 'BS in Data Science and Applications',
        institution: 'Indian Institute of Technology Madras',
        location: 'Chennai',
        period: 'May 2024 – Present (Second Year)',
        progress: {
          label: 'training progress',
          detail: 'year 2 of 4',
          percent: 50,
        },
        coursework: [
          'Machine Learning Foundations',
          'Deep Learning',
          'Generative AI',
          'Statistics for Data Science',
          'Data Analysis and Visualization',
        ],
      },
      {
        degree: 'Diploma in Computer Engineering',
        institution: 'Sanketika Polytechnic College',
        location: 'Visakhapatnam',
        period: 'Graduated March 2024',
        progress: {
          label: 'training progress',
          detail: 'completed · 100%',
          percent: 100,
        },
        coursework: [
          'Computer Architecture',
          'Programming Fundamentals',
          'Data Structures Basics',
          'Computer Hardware and Networking',
          'Software Development Concepts',
        ],
      },
    ],
  },

  skills: {
    layer: 'layer_06 · weights',
    title: 'Learned Parameters',
    subtitle: 'Hover any cell to inspect proficiency across languages, data stacks, and ML.',
    groups: [
      {
        name: 'Languages',
        shape: '[1 × 3]',
        items: [
          { name: 'Python', level: 'Proficient' },
          { name: 'SQL', level: 'Proficient' },
          { name: 'Java', level: 'Familiar' },
        ],
      },
      {
        name: 'Data Engineering & Analytics',
        shape: '[1 × 4]',
        items: [
          { name: 'Apache Spark', level: 'Proficient' },
          { name: 'Spark SQL', level: 'Proficient' },
          { name: 'Delta Lake', level: 'Proficient' },
          { name: 'Spark ML', level: 'Working' },
        ],
      },
      {
        name: 'Machine Learning',
        shape: '[1 × 2]',
        items: [
          { name: 'Linear Regression', level: 'Working' },
          { name: 'Logistic Regression', level: 'Working' },
        ],
      },
      {
        name: 'Libraries & Frameworks',
        shape: '[1 × 5]',
        items: [
          { name: 'Tkinter', level: 'Proficient' },
          { name: 'PyQt5', level: 'Working' },
          { name: 'PyPDF2', level: 'Working' },
          { name: 'pyttsx3', level: 'Working' },
          { name: 'Turtle', level: 'Familiar' },
        ],
      },
      {
        name: 'Platforms & Tools',
        shape: '[1 × 7]',
        wide: true,
        items: [
          { name: 'Databricks (Community & Serverless)', level: 'Proficient' },
          { name: 'MLflow', level: 'Working' },
          { name: 'Git', level: 'Proficient' },
          { name: 'GitHub', level: 'Proficient' },
          { name: 'Jupyter Notebook', level: 'Proficient' },
          { name: 'Google Colab', level: 'Proficient' },
          { name: 'Canva', level: 'Familiar' },
        ],
      },
    ],
    marquee: [
      'Python',
      'SQL',
      'Java',
      'Apache Spark',
      'Spark SQL',
      'Delta Lake',
      'Spark ML',
      'Databricks',
      'MLflow',
      'Linear Regression',
      'Logistic Regression',
      'PyQt5',
      'Tkinter',
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'Google Colab',
    ],
  },

  certifications: {
    layer: 'layer_07 · checkpoints',
    title: 'Saved Checkpoints',
    subtitle: 'Verified credentials and milestone certifications archived over time.',
    items: [
      {
        filename: 'diploma_software_engineering.ckpt',
        title: 'Diploma in Software Engineering',
        issuer: 'Datapro',
        year: '2015',
      },
      {
        filename: 'networking_fundamentals.ckpt',
        title: 'Networking Fundamentals',
        issuer: 'Microsoft Virtual Academy',
        year: '2017',
      },
      {
        filename: 'sql_db_fundamentals.ckpt',
        title: 'SQL Database Fundamentals',
        issuer: 'Microsoft Virtual Academy',
        year: '2017',
      },
      {
        filename: 'python_programming.ckpt',
        title: 'Python Programming Language',
        issuer: 'Eduhax',
        year: '2021',
      },
      {
        filename: 'python_projects.ckpt',
        title: 'Python Projects',
        issuer: 'Eduhax',
        year: '2021',
      },
    ],
  },

  contact: {
    layer: 'layer_08 · output',
    title: "Let's build something intelligent.",
    subtitle:
      'Open to Data Engineering, Data Science, and Machine Learning internships or collaborative projects.',
    terminalTitle: 'inference_endpoint · bash',
    commands: [
      {
        id: 'email',
        flag: '--email',
        display: 'saransatsangiguru@gmail.com',
        copyValue: 'saransatsangiguru@gmail.com',
      },
      {
        id: 'phone',
        flag: '--phone',
        display: '+91 9581756162',
        copyValue: '+91 9581756162',
      },
      {
        id: 'location',
        flag: '--location',
        display: '"Jami, Vizianagaram, Andhra Pradesh"',
        copyValue: 'Jami, Vizianagaram, Andhra Pradesh',
      },
    ],
  },

  footer: {
    text: '© 2026 Guru Saran Satsangi Peddinti · built with React + Tailwind · inference time: <1s',
  },
};
