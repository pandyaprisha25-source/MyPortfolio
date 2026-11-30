// ============================================================================
// PORTFOLIO DATA — PRISHA PANDYA
// ============================================================================
// Edit this file to update any section, fill in [PLACEHOLDER] fields, or
// append new S&AI pull requests without modifying HTML or CSS.
// ============================================================================

export const PROFILE = {
  name: "Prisha Pandya",
  role: "Student Software Developer",
  tagline:
    "Building practical software projects, exploring artificial intelligence, and contributing to open-source Python engineering.",
  githubUsername: "pandyaprisha25-source",
  githubUrl: "https://github.com/pandyaprisha25-source",
  // [PLACEHOLDER] Replace with your actual email address
  email: "[EMAIL PLACEHOLDER — add your email]",
  emailIsPlaceholder: true,
  // [PLACEHOLDER] Replace with your actual LinkedIn profile URL
  linkedinUrl: "",
  linkedinLabel: "[LINKEDIN PLACEHOLDER — add your LinkedIn URL]",
  location: "[LOCATION PLACEHOLDER — e.g., India]",
};

// SECTION 1: ABOUT ME (1 Mark)
export const ABOUT_ME = {
  heading: "About Me",
  paragraphs: [
    "Hi, I'm Prisha Pandya, a student developer passionate about software development, programming, and building practical technology solutions. My journey in software engineering began with learning core programming fundamentals and gradually evolved into creating interactive web applications, command-line tools, and structured test suites.",
    "I enjoy solving programming problems through clean logic and hands-on experimentation. Through my coursework and self-driven practice, I have gained experience working with Python, Git, GitHub, and modern web technologies—focusing on writing readable code, debugging edge cases, and understanding how software systems work under the hood.",
    "I am particularly interested in artificial intelligence and modern web development, especially building interfaces that make technical and AI concepts easier to explore. I am motivated to continuously strengthen my technical foundation, learn from real-world codebases, and improve my problem-solving skills.",
  ],
  highlights: [
    { label: "Focus Areas", value: "Python, AI Interfaces & Web Development" },
    { label: "Open Source", value: "10 PRs submitted to S-AI-Projects/learn-python" },
    { label: "Workflow", value: "Git, GitHub, CLI & Automated Testing" },
  ],
};

// SECTION 2: SKILLS (1.5 Marks)
export const SKILLS = [
  {
    category: "Programming Languages",
    description: "Core languages used across coursework, CLI tools, and problem-solving.",
    items: ["Python", "C++", "Go"],
  },
  {
    category: "Web Development",
    description: "Frontend technologies used to build responsive, interactive interfaces.",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    category: "Developer Tools",
    description: "Daily workflow tools for version control, editing, and terminal work.",
    items: ["Git", "GitHub", "Command Line Interface (CLI)", "VS Code"],
  },
  {
    category: "Technical Concepts",
    description: "Foundational software engineering principles applied in projects and PRs.",
    items: [
      "Object-Oriented Programming",
      "Data Structures and Algorithms",
      "Exception Handling",
      "Functions and Recursion",
      "Problem Solving",
      "Version Control",
      "Software Development",
    ],
  },
];

// SECTION 3: S&AI OPEN-SOURCE CONTRIBUTIONS (3 Marks)
// Chronological / Task-number order (R30-T021 through R30-T030).
// To add another PR, append an object to `pullRequests` following the same shape.
export const SAI_CONTRIBUTIONS = {
  upstreamRepo: {
    name: "S-AI-Projects/learn-python",
    url: "https://github.com/S-AI-Projects/learn-python",
  },
  forkRepo: {
    name: "pandyaprisha25-source/learn-python",
    url: "https://github.com/pandyaprisha25-source/learn-python",
  },
  pullRequests: [
    {
      taskId: "R30-T021",
      prNumber: 71,
      title: "Define the supported boundaries of test_handle_exceptions (test_handl…",
      url: "https://github.com/S-AI-Projects/learn-python/pull/71",
      status: "Open",
      date: "2026-11-19",
      files: [
        "src/exceptions/test_handle_exceptions.py",
        "work/R30-T021/check.py",
        "work/R30-T021/report.json",
      ],
      summary:
        "Locked down the contract of test_handle_exceptions in src/exceptions/test_handle_exceptions.py with explicit expected-value assertions, documented boundary handling, and added regression tests covering return values, observable mutations, and edge inputs verified via work/R30-T021/check.py.",
      concepts: ["Python", "Exception Handling", "Boundary Testing", "Regression Tests"],
    },
    {
      taskId: "R30-T022",
      prNumber: 72,
      title: "Define the supported boundaries of test_lambda_expressions (test_lamb…",
      url: "https://github.com/S-AI-Projects/learn-python/pull/72",
      status: "Open",
      date: "2026-11-19",
      files: [
        "src/functions/test_lambda_expressions.py",
        "work/R30-T022/check.py",
        "work/R30-T022/report.json",
      ],
      summary:
        "Defined supported boundaries of test_lambda_expressions by partitioning inputs into valid interior, valid boundary, and explicitly unsupported types, asserting explicit expected values and adding regression checks.",
      concepts: ["Python", "Lambda Expressions", "Input Partitioning", "Testing"],
    },
    {
      taskId: "R30-T023",
      prNumber: 73,
      title: "Define the supported boundaries of test_files_open (test_file_reading…",
      url: "https://github.com/S-AI-Projects/learn-python/pull/73",
      status: "Open",
      date: "2026-11-19",
      files: [
        "src/files/test_file_reading.py",
        "work/R30-T023/check.py",
        "work/R30-T023/report.json",
      ],
      summary:
        "Locked down the file reading contract of test_files_open by converting bare assertions to explicit expected values, validating stream state invariants, adding neighboring input tests, and verifying against an independent reference oracle.",
      concepts: ["Python", "File I/O", "Stream Invariants", "Oracle Verification"],
    },
    {
      taskId: "R30-T024",
      prNumber: 74,
      title: "Define the supported boundaries of test_method_objects (test_method_o…",
      url: "https://github.com/S-AI-Projects/learn-python/pull/74",
      status: "Open",
      date: "2026-11-19",
      files: [
        "src/classes/test_method_objects.py",
        "work/R30-T024/check.py",
        "work/R30-T024/report.json",
      ],
      summary:
        "Locked down the method objects contract of test_method_objects by asserting explicit expected values, deriving neighboring state transitions, adding a bounded property test across 100 cases with a fixed seed, and verifying invariant checks.",
      concepts: ["Python", "OOP", "Method Objects", "Property Testing"],
    },
    {
      taskId: "R30-T025",
      prNumber: 75,
      title: "Define the supported boundaries of test_handle_exceptions (test_handl…",
      url: "https://github.com/S-AI-Projects/learn-python/pull/75",
      status: "Open",
      date: "2026-11-20",
      files: [
        "src/exceptions/test_handle_exceptions.py",
        "work/R30-T025/check.py",
        "work/R30-T025/report.json",
      ],
      summary:
        "Controlled external state and verified isolation for test_handle_exceptions by converting bare assertions to explicit expected values, documenting absence of external observable dependencies, and adding an optional dependency parameter.",
      concepts: ["Python", "Exception Handling", "Test Isolation", "State Control"],
    },
    {
      taskId: "R30-T026",
      prNumber: 76,
      title: "Define the supported boundaries of test_function_arbitrary_arguments …",
      url: "https://github.com/S-AI-Projects/learn-python/pull/76",
      status: "Open",
      date: "2026-11-20",
      files: [
        "src/functions/test_function_arbitrary_arguments.py",
        "work/R30-T026/check.py",
        "work/R30-T026/report.json",
      ],
      summary:
        "Refactored concat() inside test_function_arbitrary_arguments to make the separator-joining step explicit via an intermediate variable, and added assertions covering fixture anchors and boundary cases.",
      concepts: ["Python", "Functions (*args)", "Code Refactoring", "Boundary Cases"],
    },
    {
      taskId: "R30-T027",
      prNumber: 77,
      title: "Define the supported boundaries of test_zlib (test_zlib.py) (R30-T027)",
      url: "https://github.com/S-AI-Projects/learn-python/pull/77",
      status: "Open",
      date: "2026-11-20",
      files: [
        "src/standard_libraries/test_zlib.py",
        "work/R30-T027/check.py",
        "work/R30-T027/report.json",
      ],
      summary:
        "Added a worked example to test_zlib tracing input through zlib.compress() and zlib.decompress(), verifying exact round-trip recovery of the original byte sequence.",
      concepts: ["Python", "Standard Library (zlib)", "Round-Trip Testing"],
    },
    {
      taskId: "R30-T028",
      prNumber: 80,
      title: "Define the supported boundaries of test_comparison_operators (test_co…",
      url: "https://github.com/S-AI-Projects/learn-python/pull/80",
      status: "Open",
      date: "2026-11-21",
      files: [
        "src/operators/test_comparison.py",
        "work/R30-T028/check.py",
        "work/R30-T028/report.json",
      ],
      summary:
        "Exercised documented absent-result / False branches for comparison operators in test_comparison_operators, verifying that reaching the False branch leaves caller-owned state intact and subsequent valid operations succeed.",
      concepts: ["Python", "Comparison Operators", "Branch Coverage", "State Integrity"],
    },
    {
      taskId: "R30-T029",
      prNumber: 81,
      title: "Define the supported boundaries of test_class_and_instance_variables …",
      url: "https://github.com/S-AI-Projects/learn-python/pull/81",
      status: "Open",
      date: "2026-11-21",
      files: [
        "src/classes/test_class_and_instance_variables.py",
        "work/R30-T029/check.py",
        "work/R30-T029/report.json",
      ],
      summary:
        "Measured scaling of test_class_and_instance_variables on valid inputs while verifying correctness, isolating object instantiation and instance variable manipulation from startup/I/O overhead, and adding fixture anchor assertions.",
      concepts: ["Python", "OOP", "Class & Instance Variables", "Scaling Checks"],
    },
    {
      taskId: "R30-T030",
      prNumber: 82,
      title: "Define the supported boundaries of test_function_keyword_arguments (t…",
      url: "https://github.com/S-AI-Projects/learn-python/pull/82",
      status: "Open",
      date: "2026-11-21",
      files: [
        "src/functions/test_function_keyword_arguments.py",
        "work/R30-T030/check.py",
        "work/R30-T030/report.json",
      ],
      summary:
        "Proved that a regression test detects a plausible one-line mistake in test_function_keyword_arguments (omitting trailing separator space), verifying that the original implementation passes while the mutant fails.",
      concepts: ["Python", "Functions (**kwargs)", "Regression & Mutation Testing"],
    },
  ],
  checklistNote:
    "All 10 pull requests (#71–#77, #80–#82) were verified against S-AI-Projects/learn-python on GitHub. If additional PRs are submitted later, add them to pullRequests in js/data.js.",
};

// SECTION 4: PROJECTS (2.5 Marks)
export const PROJECTS = [
  {
    name: "LILAC AI LAB",
    category: "AI Web Application",
    description:
      "An AI-focused web application featuring a modern lilac-themed interface and interactive visual elements designed for exploring AI workflows.",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    features: [
      "Modern lilac-themed responsive user interface",
      "Interactive AI-focused interface components",
      "Clean visual hierarchy built with Tailwind CSS",
    ],
    githubUrl: "",
    githubPlaceholder: "[GITHUB LINK PLACEHOLDER — add LILAC AI LAB repository URL]",
    liveUrl: "",
    livePlaceholder: "[LIVE DEMO PLACEHOLDER — add deployment URL if available]",
  },
  {
    name: "MiniGit",
    category: "CLI & Version Control",
    description:
      "A Python-based Git-like command-line application that rebuilds core version-control internals in plain Python without external dependencies.",
    technologies: ["Python", "CLI", "SHA-1 Hashing", "Git Internals"],
    features: [
      "Initializes repositories and tracks file changes via a staging area",
      "Implements SHA-1 content-addressed object store, trees, commits, and branches",
      "Writes real Git-compatible objects readable by standard Git",
    ],
    githubUrl: "https://github.com/pandyaprisha25-source/minigit",
    liveUrl: "",
    livePlaceholder: "",
  },
  {
    name: "Python Projects",
    category: "Programming & Problem Solving",
    description:
      "A collection of Python programming exercises, practice scripts, and test implementations covering core language fundamentals and problem solving.",
    technologies: ["Python", "Exception Handling", "Recursion", "Testing"],
    features: [
      "Implementations covering functions, loops, recursion, lists, and classes",
      "Exception handling and boundary-testing exercises in learn-python",
      "Additional practice scripts and lab exercises in GitHub repositories",
    ],
    githubUrl: "https://github.com/pandyaprisha25-source/learn-python",
    liveUrl: "",
    livePlaceholder: "",
  },
  {
    name: "Perplexity",
    category: "AI Language Explorer",
    description:
      "Perplexity Explorer — an interactive web application built to help users understand how an AI language model predicts each token in a sentence.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Token probability heatmap highlighting surprisal bits per token",
      "Interactive token inspector showing the AI's top 8 next-token predictions",
      "Live prompt input for analyzing custom sentences and short paragraphs",
    ],
    githubUrl: "https://github.com/pandyaprisha25-source/Perplexity",
    liveUrl: "https://perplexity-ivory.vercel.app",
    livePlaceholder: "",
  },
  {
    name: "MiniGoogle",
    category: "Search Interface Lab",
    description:
      "Mini Google 1998 (First-Year AI Lab) — a web-based search interface built as part of S&AI lab work with interactive search controls and result highlighting.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Retro 1998-inspired search bar and control panel",
      "Quick-search example buttons and interactive query input",
      "Dynamic search-word highlighting across displayed results",
    ],
    githubUrl: "https://github.com/pandyaprisha25-source/Mini-Google",
    liveUrl: "https://my-project-lac-seven-28.vercel.app",
    livePlaceholder: "",
  },
];

// SECTION 5: EDUCATION AND ACHIEVEMENTS (1 Mark)
export const EDUCATION_AND_ACHIEVEMENTS = {
  education: [
    {
      title: "Current Academic Program",
      institution: "[INSTITUTION / COLLEGE NAME PLACEHOLDER]",
      degree: "[DEGREE / PROGRAM PLACEHOLDER — e.g., B.Tech / B.Sc. in Computer Science]",
      period: "[ACADEMIC YEAR PLACEHOLDER — e.g., First Year / 2025–Present]",
      details: [
        "Coursework and lab work in programming fundamentals, data structures, and software development.",
        "Active participant in the S&AI (Software & AI) course and hands-on lab sessions.",
        "Practical learning in Python, C++, Go, web development, and Git/GitHub workflows.",
      ],
    },
  ],
  achievements: [
    {
      title: "S&AI Open-Source Contributions",
      description:
        "Submitted 10 pull requests (#71–#77, #80–#82) to S-AI-Projects/learn-python covering exception handling, functions, file I/O, OOP, and standard library boundary tests.",
    },
    {
      title: "Personal & Academic Software Projects",
      description:
        "Built and deployed web applications including Perplexity Explorer and MiniGoogle, alongside Python CLI work in MiniGit and React/Tailwind UI work.",
    },
    {
      title: "Git & GitHub Version Control Workflow",
      description:
        "Applied branching, forking, pull requests, commit history management, and automated check verification across coursework and open-source tasks.",
    },
    {
      title: "Practical Coding & Problem Solving",
      description:
        "Completed structured programming assignments and lab exercises in Python, C++, and web technologies.",
    },
  ],
};
