export interface Project {
  id: string
  title: string
  slug: string
  description: string
  longDescription: string
  technologies: string[]
  category: 'web' | 'mobile' | 'api' | 'desktop' | 'other'
  featured: boolean
  liveUrl?: string
  githubUrl?: string
  coverUrl?: string // Card image; defaults to the first gallery image
  imageUrl?: string // For backward compatibility
  imageUrls?: string[] // Array of images for slideshow
}

export const projects: Project[] = [
  {
    id: '7',
    title: 'Tally',
    slug: 'tally',
    description: 'iPhone app for logging food, lifts, runs and weight that measures your real calorie burn instead of estimating it.',
    longDescription: 'Tally is an iPhone app, now in TestFlight beta, that puts food, training and bodyweight in one log so the numbers can be compared against each other. Most trackers work out calories from a population formula. Tally starts there, then after about two weeks of logging and weigh-ins it compares what you actually ate against what your weight actually did and works out the maintenance number your body really runs on. Built the SwiftUI app end to end: food search over the USDA FoodData Central branded and whole foods dataset, barcode scanning, quick-add, set/rep/weight logging with rest timers, runs, a training heatmap and a smoothed weight trend. Logging queues on the device and syncs when the connection comes back. Built the FastAPI + PostgreSQL backend (hosted on Render with Supabase Postgres), with PBKDF2-hashed account passwords and a USDA data seeding pipeline. Added an AI coach that turns a snapshot of the user\'s data into plain-language guidance, with the model limited to wording while all the numbers come from deterministic code and a rule-based fallback covers model outages. Monetized with a Pro subscription through RevenueCat, set up CI that builds and tests the app on every push, and wrote the public marketing, support and privacy policy site needed for App Store submission.',
    technologies: ['Swift', 'SwiftUI', 'iOS', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Render', 'OpenAI API', 'RevenueCat', 'Docker', 'CI/CD'],
    category: 'mobile',
    featured: true,
    coverUrl: '/tally/cover.jpg',
    imageUrls: [
      '/tally/1-today.jpg',
      '/tally/2-coach.jpg',
      '/tally/3-workouts.jpg',
      '/tally/4-runs.jpg',
      '/tally/5-goals.jpg',
      '/tally/6-profile.jpg'
    ]
  },
  {
    id: '1',
    title: 'Axenon Fitness',
    slug: 'axenon-fitness',
    description: 'Full-stack fitness and nutrition platform with AI-powered meal planning, custom workout builders, and blog publishing.',
    longDescription: 'Built a full-stack fitness and nutrition platform that delivers AI-powered meal planning, custom workout builders, BMI tracking, blog publishing, and newsletter automation. Designed with a strong focus on user experience, security, and scalable architecture. The application integrates a robust Node.js/Express backend with a modern React frontend, supported by MongoDB, JWT authentication, Google OAuth, and OpenAI for personalized recommendations. Developed an AI-powered meal planner using OpenAI GPT-4 to generate user-specific meal plans, grocery lists, and macro breakdowns. Built a Workout Builder with an exercise image library, filtering, and PDF export using jsPDF + html2canvas. Implemented secure authentication flows featuring JWT-based sessions, Google OAuth login, password hashing, CSRF protection, brute-force mitigation, and account lockout mechanisms. Created a full blog + newsletter system with admin dashboards, CRUD operations, SEO optimization, and email delivery via Resend.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'JWT', 'OpenAI API', 'Google OAuth', 'Resend API', 'jsPDF', 'html2canvas'],
    category: 'web',
    featured: true,
    imageUrls: [
      '/Axenon/Axenon.jpeg',
      '/Axenon/axenon2.jpeg',
      '/Axenon/axenon3.jpeg',
      '/Axenon/axenon4.jpeg',
      '/Axenon/axenon5.jpeg',
      '/Axenon/axenon7.jpeg'
    ]
  },
  {
    id: '2',
    title: 'ForgeFit',
    slug: 'forgefit',
    description: 'Cross-platform mobile fitness and wellness application with real-time updates, offline mode, and achievement badges.',
    longDescription: 'ForgeFit is a cross-platform mobile fitness and wellness application developed as part of a semester-long software engineering project. The app enables users to join or create fitness challenges, track steps and workouts, log nutrition and hydration, and visualize progress through charts, leaderboards, and achievement badges. Built using Flutter and Firebase, the system supports real-time updates, offline mode with automatic synchronization, encrypted data storage, and push notifications. Designed and developed core app features including authentication, activity logging, dashboards, and challenge management. Implemented Firebase Authentication, Firestore data models, offline caching, and secure data encryption. Integrated device health APIs for step tracking and daily activity monitoring. Built responsive UI screens and chart visualizations with Flutter and Provider state management.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'iOS Development', 'Mobile Application Development'],
    category: 'mobile',
    featured: true,
    imageUrls: [
      '/mobile app/mobile app.jpeg',
      '/mobile app/mobile app 2.jpeg',
      '/mobile app/mobile app 3.jpeg',
      '/mobile app/mobile app 4.jpeg'
    ]
  },
  {
    id: '3',
    title: 'Real-Time Stock Analysis Pipeline',
    slug: 'stock-analysis-pipeline',
    description: 'Containerized real-time stock analysis pipeline with microservices architecture, data fusion, and interactive dashboard.',
    longDescription: 'Built a fully containerized real-time stock analysis pipeline that ingests, processes, and visualizes live market data and fundamental financial metrics using a microservices architecture. The system integrates multiple data sources (Yahoo Finance price data + company fundamentals), performs technical analysis (including SMA20), and serves an interactive dashboard for real-time insights. Developed three independent microservices: Price Service for polling 5-minute OHLCV data, Fundamentals Service for retrieving P/E ratio and market cap, and Analysis & Visualization Service for fusing datasets and hosting the dashboard. Implemented real-time data fusion, linking time-series data with slow-moving fundamentals. Designed and deployed a PostgreSQL data layer for persistent storage. Built an interactive dashboard using FastAPI + Dash, visualizing time-series prices, SMA20 trend lines, and key metrics with real-time refresh logic.',
    technologies: ['Python', 'FastAPI', 'Dash', 'PostgreSQL', 'SQLAlchemy', 'Pandas', 'Docker', 'Docker Compose', 'yFinance', 'Microservices'],
    category: 'other',
    featured: true,
    imageUrl: '/stock/stock.jpeg'
  },
  {
    id: '8',
    title: 'Black Tie Apple Pie',
    slug: 'black-tie-apple-pie',
    description: 'Freelance redesign of a WordPress food and travel blog, moving it from a purchased theme to a custom modern theme.',
    longDescription: 'Freelance work for Black Tie Apple Pie, a food and travel blog on WordPress. Started with a read-only audit of the production site over SSH and WP-CLI (43 posts, 6 pages, 315 media attachments, and the plugins and recipe shortcodes the content depends on). Built a child theme as a first visual prototype with a warm, editorial look and a better mobile layout, then planned and began a custom first-party theme to replace the purchased one. The new theme is a block-friendly hybrid: PHP templates where predictable control matters (recipes, archives, search) and theme.json, editor styles, block patterns and template parts where modern editing matters. The plan treats existing recipe shortcode output as a launch requirement, so no recipes break, and covers staging, caching, accessibility checks and responsive images before launch.',
    technologies: ['WordPress', 'PHP', 'CSS', 'JavaScript', 'theme.json', 'WP-CLI', 'SSH', 'Responsive Design'],
    category: 'web',
    featured: false
  },
  {
    id: '9',
    title: 'Sight Reader',
    slug: 'sight-reader',
    description: 'Microphone-based piano sight-reading drill that shows a note, listens for it, and moves on when you play it.',
    longDescription: 'A small practice tool for learning to sight-read piano. The page shows a note on the staff, listens through the microphone, detects the pitch you play, and moves to the next note once you hit the right one. It is a single self-contained HTML file with no dependencies, using the Web Audio API and getUserMedia for live pitch detection in the browser. Packaged with Docker and nginx so it runs from Docker Desktop with one command and restarts on its own, with notes on the secure-context rules that browsers apply before they allow microphone access.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'Web Audio API', 'Docker', 'nginx'],
    category: 'web',
    featured: false,
    githubUrl: 'https://github.com/JacobCarmicle/sight-reader'
  },
  {
    id: '10',
    title: 'SQE Interview Prep',
    slug: 'sqe-interview-prep',
    description: 'Local-first learning app for Software Quality Engineer interview prep, with lessons, quizzes, spaced review and a live SQL workspace.',
    longDescription: 'A local-first learning application built to prepare for an entry-level Software Quality Engineer interview at Airlines Reporting Corporation (ARC). It covers QA foundations, test design, REST/API testing and SQL through structured lessons, quizzes, flashcards, rubric-graded scenarios and spaced-repetition review, with progress, attempts and study plans saved in PostgreSQL. Includes a live read-only PostgreSQL practice workspace for running real queries. Curriculum is written as validated content files and seeded into the database. TypeScript snippets run in a browser Web Worker. Delivered in milestones, each with a written completion report, plus end-to-end tests and a launch acceptance report. All industry scenarios are fictional training material based on public information.',
    technologies: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'PostgreSQL', 'Docker Compose', 'Web Workers', 'E2E Testing'],
    category: 'web',
    featured: false
  },
  {
    id: '11',
    title: 'Algo Study',
    slug: 'algo-study',
    description: 'Interactive study site for my algorithms course, with chapter lessons, visualizations and midterm practice.',
    longDescription: 'An interactive study companion I built for my algorithms and data structures course. Chapters on lists, trees and other topics are rebuilt from the lecture notes, with interactive visuals for each concept, an info button on every visual, and "What this means in English" toggles that explain math-heavy sections in plain language. Includes quiz samples and a Midterm 1 practice section where each question links back to the lesson it draws on, plus saved progress. Built with React, TypeScript and Vite.',
    technologies: ['React', 'TypeScript', 'Vite', 'Data Visualization', 'Algorithms', 'Data Structures'],
    category: 'web',
    featured: false
  },
  {
    id: '4',
    title: 'Three-Pass Compiler',
    slug: 'three-pass-compiler',
    description: 'Microservice-based three-pass compiler with lexical analysis, parsing, and code generation in separate Docker containers.',
    longDescription: 'Developed a three-pass compiler using a microservice architecture, with each compilation phase — lexical analysis, parsing, and code generation — deployed in separate Docker containers communicating via TCP sockets. The system tokenizes source code, constructs an Abstract Syntax Tree (AST), and generates assembly-like machine code. Designed REST/TCP endpoints for communication between compiler stages. Implemented modular services for tokenization, parsing, and code generation. Automated container orchestration using Docker Compose for cross-platform deployment. Enhanced error handling and logging between compiler passes for debugging. Demonstrated the use of containerized microservices for distributed compiler design and gained hands-on experience in system modularization, DevOps, and inter-service communication.',
    technologies: ['Python', 'Docker', 'Docker Compose', 'Flask', 'TCP Networking', 'JSON', 'Infrastructure as Code'],
    category: 'other',
    featured: false
  },
  {
    id: '5',
    title: 'P2P File Transfer & Performance Profiling',
    slug: 'p2p-file-transfer',
    description: 'Peer-to-peer file transfer application with automated performance testing, profiling, and data visualization.',
    longDescription: 'Developed a peer-to-peer (P2P) file transfer application using PHP sockets with full support for bidirectional data transfer. Focused on both functional correctness and non-functional performance optimization through systematic testing and profiling. Designed and implemented reliable file transfer protocols handling errors such as incomplete transfers and connection failures. Automated large-scale testing with Bash scripts to evaluate chunk sizes, file sizes (1MB–1GB), and stress conditions. Collected and analyzed metrics for CPU, memory, and disk I/O utilization, throughput (MB/s), and latency. Conducted load, stress, and reliability testing with 100+ iterations to ensure scalability. Created a Python data visualization suite to generate performance dashboards (throughput vs. chunk size, transfer time vs. file size, success rates, heatmaps). Optimized network performance by identifying the optimal chunk size (131,072 bytes) for maximum throughput.',
    technologies: ['PHP', 'Python', 'Bash', 'Matplotlib', 'Pandas', 'Seaborn', 'Computer Networking', 'Performance Optimization', 'Linux/WSL'],
    category: 'other',
    featured: false,
    imageUrl: '/profiling/profiling.jpeg'
  },
  {
    id: '6',
    title: 'Test Automation & CI/CD',
    slug: 'test-automation-cicd',
    description: 'DevOps workflow with test automation framework integrated into CI/CD pipelines for distributed systems.',
    longDescription: 'Designed and implemented a DevOps workflow that emphasized automation, scalability, and resilience while supporting a distributed disaster response coordination system. Built a test automation framework tightly integrated into CI/CD pipelines to improve software reliability and accelerate deployment. Developed automated unit, integration, and system tests to ensure correctness of individual modules and data flow across components. Built a test case management system enabling developers to easily create, modify, and organize test suites. Integrated testing directly into CI/CD pipelines, providing immediate feedback on code quality after commits and pull requests. Generated detailed reports (pass/fail rates, code coverage, and historical trends) to guide quality improvements. Implemented robust error handling, logging, and security practices to protect test data and streamline debugging.',
    technologies: ['DevOps', 'Automated Testing', 'CI/CD', 'Infrastructure as Code', 'Software Quality Assurance', 'Test Automation'],
    category: 'other',
    featured: false,
    imageUrl: '/code quality/code quality.jpeg'
  }
]
