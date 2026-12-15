export const COMPANIES_DATA = [
  {
    id: 'tcs',
    name: 'TCS (Tata Consultancy Services)',
    shortCode: 'TCS',
    color: '#0F62FE',
    category: 'Service-Based',
    tagline: 'India’s largest IT services & digital consulting enterprise',
    hiringMode: 'TCS NQT (On-Campus & Off-Campus)',
    roles: [
      { title: 'Ninja', ctc: '₹3.36 - ₹3.6 LPA' },
      { title: 'Digital', ctc: '₹7.0 - ₹7.3 LPA' },
      { title: 'Prime', ctc: '₹9.0 - ₹11.5 LPA' }
    ],
    eligibility: {
      degree: 'B.E / B.Tech / M.E / M.Tech / MCA / M.Sc',
      tenth: 'Minimum 60% or 6.0 CGPA',
      twelfth: 'Minimum 60% or 6.0 CGPA',
      graduation: 'Minimum 60% or 6.0 CGPA',
      backlogs: 'No active backlogs at the time of appearing',
      gapYear: 'Maximum 24 months gap allowed with valid reason'
    },
    examPattern: [
      { section: 'Numerical Ability', questions: '20 Qs', duration: '25 mins', marks: 'Part A (Foundation)', difficulty: 'Easy - Medium' },
      { section: 'Verbal Ability', questions: '25 Qs', duration: '25 mins', marks: 'Part A (Foundation)', difficulty: 'Easy - Medium' },
      { section: 'Reasoning Ability', questions: '20 Qs', duration: '25 mins', marks: 'Part A (Foundation)', difficulty: 'Medium' },
      { section: 'Advanced Quantitative & Reasoning', questions: '15 Qs', duration: '25 mins', marks: 'Part B (Advanced)', difficulty: 'Medium - Hard' },
      { section: 'Advanced Coding (2 Problems)', questions: '2 Qs', duration: '90 mins', marks: 'Part B (Advanced)', difficulty: 'Easy + Medium-Hard' }
    ],
    rounds: [
      {
        name: 'Round 1: TCS NQT Integrated Test',
        duration: '190 mins',
        description: 'Part A tests Foundation Aptitude & Verbal; Part B tests Advanced Quant/Reasoning + 2 Coding problems. Score in Part B decides Ninja vs Digital vs Prime shortlist.'
      },
      {
        name: 'Round 2: Technical + Managerial Interview',
        duration: '30 - 45 mins',
        description: 'Deep dive into resume projects, OOPs, DBMS, SQL queries, SDLC, and live coding (especially for Digital/Prime).'
      },
      {
        name: 'Round 3: HR Interview',
        duration: '15 - 20 mins',
        description: 'Relocation readiness, night-shift/bond check, background verification, and behavioral alignment.'
      }
    ],
    syllabus: {
      aptitude: ['Percentages, Profit & Loss', 'Time, Speed & Distance', 'Time & Work', 'Permutations & Probability', 'Number System & Divisibility', 'Data Interpretation', 'Syllogisms & Seating Arrangement'],
      coding: ['Arrays & String Manipulation', 'Number Theory (GCD, Primes, Armstrong)', 'Matrix Traversal', 'Sliding Window & HashMaps', 'Basic DP / Greedy (for Prime)'],
      technical: ['OOPs Concepts', 'SQL Joins & Normalization', 'OS Basics (Processes, Deadlocks)', 'SDLC & Agile', 'Resume Projects']
    },
    tips: [
      'Never leave either coding problem blank — passing even 1 full + 1 partial test case boosts Digital/Prime chances significantly.',
      'Practice strict per-section timers since TCS NQT does not let you revisit submitted sections.',
      'Know every line and library used in your final-year or portfolio projects.'
    ],
    prepFocus: ['aptitude', 'dsa', 'technical', 'hr']
  },
  {
    id: 'infosys',
    name: 'Infosys',
    shortCode: 'INF',
    color: '#007CC3',
    category: 'Service-Based',
    tagline: 'Global digital consulting leader with specialized high-CTC engineering tracks',
    hiringMode: 'InfyTQ / HackWithInfy / Campus Drive',
    roles: [
      { title: 'Systems Engineer (SE)', ctc: '₹3.6 LPA' },
      { title: 'Digital Specialist Engineer (DSE)', ctc: '₹6.25 LPA' },
      { title: 'Specialist Programmer (SP)', ctc: '₹9.5 LPA' }
    ],
    eligibility: {
      degree: 'B.E / B.Tech / M.E / M.Tech / MCA / M.Sc (CS/IT)',
      tenth: 'Minimum 60% (State dependent up to 65%)',
      twelfth: 'Minimum 60%',
      graduation: '60% or 6.0+ CGPA',
      backlogs: 'Zero active backlogs',
      gapYear: 'Up to 2 years gap permitted'
    },
    examPattern: [
      { section: 'Reasoning Ability', questions: '15 Qs', duration: '25 mins', marks: 'No Negative', difficulty: 'Medium' },
      { section: 'Technical / Mathematical Ability', questions: '10 Qs', duration: '35 mins', marks: 'No Negative', difficulty: 'Medium - Hard' },
      { section: 'Verbal Ability', questions: '20 Qs', duration: '20 mins', marks: 'No Negative', difficulty: 'Easy - Medium' },
      { section: 'Pseudocode', questions: '5 Qs', duration: '10 mins', marks: 'No Negative', difficulty: 'Medium' },
      { section: 'Puzzle Solving', questions: '4 Qs', duration: '10 mins', marks: 'No Negative', difficulty: 'Medium - Hard' }
    ],
    rounds: [
      {
        name: 'Round 1: Online Assessment (or HackWithInfy Coding)',
        duration: '100 mins (SE) / 180 mins (SP)',
        description: 'SE track includes Aptitude + Pseudocode + Puzzles. SP/DSE track (HackWithInfy) features 3 pure DSA coding problems (Easy, Medium, Hard).'
      },
      {
        name: 'Round 2: Technical + Behavioral Interview',
        duration: '40 - 60 mins',
        description: 'For SE: Resume + DBMS + Python/Java basics. For SP/DSE: Live DSA problem solving, system design basics, and project architecture.'
      }
    ],
    syllabus: {
      aptitude: ['Cryptarithmetic & Grid Puzzles', 'Data Sufficiency', 'Permutations & Combinations', 'Syllogisms', 'Reading Comprehension & Para-jumbles'],
      coding: ['Bitwise Operators & Pseudocode Tracing', 'Greedy & Dynamic Programming (SP)', 'Graphs & Trees (SP)', 'Strings & Sorting'],
      technical: ['DBMS & SQL Queries', 'OOPs Polymorphism & Inheritance', 'Computer Networks (HTTP, DNS, TCP)', 'OS Scheduling & Memory']
    },
    tips: [
      'Infosys puzzles and pseudocode sections have very short time limits (10 mins) — practice bitwise & recursion tracing.',
      'For SP ₹9.5 LPA via HackWithInfy, focus heavily on Greedy, DP, and Graph problems.'
    ],
    prepFocus: ['aptitude', 'dsa', 'technical']
  },
  {
    id: 'accenture',
    name: 'Accenture',
    shortCode: 'ACN',
    color: '#A100FF',
    category: 'Service-Based',
    tagline: 'Global strategy, consulting, technology, and operations powerhouse',
    hiringMode: 'On-Campus & Off-Campus National Hiring',
    roles: [
      { title: 'Associate Software Engineer (ASE)', ctc: '₹4.5 LPA' },
      { title: 'Advanced Associate Software Engineer (AASE)', ctc: '₹6.5 LPA' }
    ],
    eligibility: {
      degree: 'All B.E / B.Tech branches, MCA, M.Sc (CS/IT)',
      tenth: 'No strict percentage cutoff in most drives',
      twelfth: 'No strict percentage cutoff',
      graduation: '6.0 CGPA or 60% (varies slightly by college)',
      backlogs: 'No active backlogs during assessment',
      gapYear: 'Maximum 1 year educational gap'
    },
    examPattern: [
      { section: 'Cognitive & Technical Assessment', questions: '90 Qs', duration: '90 mins', marks: 'Elimination Round', difficulty: 'Easy - Medium' },
      { section: 'Coding Assessment', questions: '2 Qs', duration: '45 mins', marks: 'Mandatory after Cognitive', difficulty: 'Easy - Medium' },
      { section: 'Communication Assessment', questions: 'Voice / Read / Listen', duration: '30 mins', marks: 'Non-elimination / Crucial', difficulty: 'Easy' }
    ],
    rounds: [
      {
        name: 'Round 1: Cognitive & Technical MCQ',
        duration: '90 mins',
        description: 'Covers English, Critical Reasoning, Abstract Reasoning, Pseudocode, Common Applications (MS Office), and Cloud/Network Security basics.'
      },
      {
        name: 'Round 2: Coding Test',
        duration: '45 mins',
        description: 'Unlocked immediately if you clear Round 1 cutoff. 2 coding problems in C, C++, Java, or Python.'
      },
      {
        name: 'Round 3: Communication Test',
        duration: '30 mins',
        description: 'Automated spoken English evaluation: Reading sentences, repeating audio, open storytelling, and comprehension.'
      },
      {
        name: 'Round 4: Combined Technical + HR Interview',
        duration: '25 - 35 mins',
        description: 'Project deep dive, teamwork scenarios, challenges overcome, and why Accenture.'
      }
    ],
    syllabus: {
      aptitude: ['Abstract Visual Reasoning', 'Flowcharts & Critical Thinking', 'Sentence Correction & Idioms'],
      coding: ['Arrays & Loops', 'String Frequency & Anagrams', 'Number & Pattern Math'],
      technical: ['Pseudocode (Bitwise & Loops)', 'Networking & Cloud Fundamentals', 'Cybersecurity Basics', 'MS Office & Common Apps']
    },
    tips: [
      'Use a quiet room with a clear headset mic for the Communication Round — clarity and steady pace matter more than accent.',
      'In Cognitive + Technical, don’t neglect Cloud & Cybersecurity MCQs (CIA triad, firewalls, SaaS/PaaS/IaaS).'
    ],
    prepFocus: ['aptitude', 'technical', 'hr']
  },
  {
    id: 'wipro',
    name: 'Wipro',
    shortCode: 'WP',
    color: '#6D28D9',
    category: 'Service-Based',
    tagline: 'Global IT, consulting, and business process services company',
    hiringMode: 'Wipro Elite NTH / WILP',
    roles: [
      { title: 'Project Engineer (Elite)', ctc: '₹3.5 - ₹4.0 LPA' },
      { title: 'Turbo Engineer', ctc: '₹5.5 - ₹6.5 LPA' }
    ],
    eligibility: {
      degree: 'B.E / B.Tech (All streams)',
      tenth: '60% or above',
      twelfth: '60% or above',
      graduation: '60% or 6.0 CGPA',
      backlogs: 'Maximum 1 active backlog allowed during test (must clear before joining)',
      gapYear: 'Max 3 years gap between 10th and Graduation'
    },
    examPattern: [
      { section: 'Aptitude (Quant + Logical + Verbal)', questions: '48 Qs', duration: '48 mins', marks: 'No Negative', difficulty: 'Easy - Medium' },
      { section: 'Written Communication (Essay)', questions: '1 Essay (200-400 words)', duration: '20 mins', marks: 'Grammar & Structure', difficulty: 'Easy' },
      { section: 'Online Programming Test', questions: '2 Qs', duration: '60 mins', marks: 'C / C++ / Java / Python', difficulty: 'Easy - Medium' }
    ],
    rounds: [
      {
        name: 'Round 1: Online Assessment',
        duration: '128 mins',
        description: 'Aptitude + Automated Essay Writing + 2 Coding questions.'
      },
      {
        name: 'Round 2: Business Discussion (Tech + HR)',
        duration: '25 - 35 mins',
        description: 'Fundamental CS questions, project explanation, relocation & service agreement check.'
      }
    ],
    syllabus: {
      aptitude: ['Ratios & Proportions', 'Time & Work', 'Blood Relations & Coding-Decoding', 'Reading Comprehension'],
      coding: ['Arrays, Sorting, GCD/LCM', 'String Palindromes & Vowel Removal', 'Basic Matrix Operations'],
      technical: ['OOPs Basics', 'C Pointers & Java Basics', 'SQL Select/Join Queries']
    },
    tips: [
      'For the Essay section, write 3 clear paragraphs (Intro, Body, Conclusion) with zero spelling mistakes and ~250 words.',
      'Aim for full execution on at least 1 coding question and clean logic on the second.'
    ],
    prepFocus: ['aptitude', 'dsa', 'hr']
  },
  {
    id: 'amazon',
    name: 'Amazon',
    shortCode: 'AZ',
    color: '#FF9900',
    category: 'Product-Based',
    tagline: 'Global e-commerce & AWS cloud leader driven by 16 Leadership Principles',
    hiringMode: 'Amazon WoW / Campus / Off-Campus SDE-1',
    roles: [
      { title: 'SDE Intern (6 Months)', ctc: '₹1.1 Lakh / month' },
      { title: 'SDE - 1 (University Grad)', ctc: '₹18 - ₹28 LPA (Total Comp ₹40L+)' }
    ],
    eligibility: {
      degree: 'B.E / B.Tech / M.Tech (CS/IT/ECE/EE preferred)',
      tenth: 'No strict cutoff for off-campus',
      twelfth: 'No strict cutoff',
      graduation: '6.5 - 7.0+ CGPA on campus',
      backlogs: 'Zero active backlogs',
      gapYear: 'No restriction if skills & projects are strong'
    },
    examPattern: [
      { section: 'Coding Challenge', questions: '2 Qs', duration: '70 mins', marks: 'All test cases matter', difficulty: 'Medium - Hard' },
      { section: 'Work Simulation (Debugging / System Scenarios)', questions: 'Scenario Based', duration: '20 mins', marks: 'LP Alignment', difficulty: 'Medium' },
      { section: 'Work Style Survey', questions: 'Behavioral MCQs', duration: '15 mins', marks: 'Leadership Principles', difficulty: 'Easy' }
    ],
    rounds: [
      {
        name: 'Round 1: Online Assessment (OA)',
        duration: '105 mins',
        description: '2 DSA coding problems (Graphs, Trees, Sliding Window, Heaps, DP) + Work Simulation based on Amazon Leadership Principles.'
      },
      {
        name: 'Round 2: Technical Interview 1',
        duration: '60 mins',
        description: '2 live DSA coding questions (write bug-free optimal code on shared editor) + 15 mins Leadership Principle questions.'
      },
      {
        name: 'Round 3: Technical Interview 2',
        duration: '60 mins',
        description: 'DSA + CS Fundamentals (OS, DBMS, Networks) or Low-Level Design (LLD) + 2 behavioral STAR stories.'
      },
      {
        name: 'Round 4: Bar Raiser Interview',
        duration: '60 mins',
        description: 'Senior interviewer outside target team evaluating long-term engineering bar, ownership, and deep STAR behavioral probing.'
      }
    ],
    syllabus: {
      aptitude: ['Not tested separately — focus 100% on DSA & Leadership Principles'],
      coding: ['Trees & BSTs (LCA, Views, Serialization)', 'Graphs (BFS, DFS, Topo Sort, Dijkstra)', 'Heaps / Priority Queues', 'Sliding Window & Two Pointers', 'Dynamic Programming (Knapsack, LIS, Grid)'],
      technical: ['Amazon 16 Leadership Principles (STAR stories)', 'OS Concurrency & Deadlocks', 'DBMS Indexing & Transactions', 'Object-Oriented Low Level Design']
    },
    tips: [
      'Always verbalize your brute-force approach first, state complexity, then optimize before writing code.',
      'Prepare at least 6 distinct STAR-format stories mapped to Customer Obsession, Ownership, Dive Deep, and Bias for Action.'
    ],
    prepFocus: ['dsa', 'technical', 'hr']
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    shortCode: 'MS',
    color: '#107C10',
    category: 'Product-Based',
    tagline: 'Cloud, productivity & AI platform giant valuing clean code and system clarity',
    hiringMode: 'Engage / Campus / Off-Campus Careers',
    roles: [
      { title: 'SWE Intern', ctc: '₹1.25 Lakh / month' },
      { title: 'Software Engineer (L59)', ctc: '₹24 - ₹32 LPA (TC ₹45L+)' }
    ],
    eligibility: {
      degree: 'B.Tech / M.Tech / Dual Degree',
      tenth: '70%+ typically on campus',
      twelfth: '70%+ typically on campus',
      graduation: '7.0 - 7.5+ CGPA',
      backlogs: 'Zero active backlogs',
      gapYear: 'Flexible'
    },
    examPattern: [
      { section: 'Online Coding Assessment (Codility)', questions: '2 - 3 Qs', duration: '90 - 110 mins', marks: 'Edge cases & Time limit', difficulty: 'Medium' }
    ],
    rounds: [
      {
        name: 'Round 1: Codility Online Assessment',
        duration: '90 mins',
        description: '2-3 algorithmic problems focusing heavily on edge cases, clean logic, and optimal complexity.'
      },
      {
        name: 'Round 2: Technical Interview 1',
        duration: '45 - 60 mins',
        description: 'Resume walkthrough + 1-2 DSA problems (Linked Lists, Trees, Strings, Arrays).'
      },
      {
        name: 'Round 3: Technical Interview 2 (Design + DSA)',
        duration: '45 - 60 mins',
        description: 'OOP / Low-Level Design (Parking Lot, Rate Limiter, LRU Cache) + CS core concepts.'
      },
      {
        name: 'Round 4: AA (As Appropriate) / Hiring Manager',
        duration: '45 - 60 mins',
        description: 'Deep project architecture discussion, team fit, growth mindset, and one clean coding/design challenge.'
      }
    ],
    syllabus: {
      aptitude: ['No separate aptitude test'],
      coding: ['Arrays, Hashing & Intervals', 'Linked Lists & Fast/Slow Pointers', 'Binary Trees & Trie', 'Graphs & BFS/DFS', 'Recursion & Backtracking'],
      technical: ['OOP & SOLID Design Principles', 'Multithreading & Locks', 'DBMS Normalization & Indexing', 'REST APIs & Caching']
    },
    tips: [
      'Codility does not show all failed test cases — manually test empty inputs, negative numbers, duplicates, and max constraints.',
      'Be ready to explain every architectural trade-off in your top 2 resume projects.'
    ],
    prepFocus: ['dsa', 'technical', 'hr']
  },
  {
    id: 'google',
    name: 'Google',
    shortCode: 'GG',
    color: '#4285F4',
    category: 'Product-Based',
    tagline: 'Planet-scale search, AI, and cloud engineering with deep algorithmic rigor',
    hiringMode: 'University Graduate / Step / Kickstart / Careers',
    roles: [
      { title: 'SWE Intern', ctc: '₹1.2 - ₹1.35 Lakh / month' },
      { title: 'Software Engineer (L3)', ctc: '₹28 - ₹36 LPA (TC ₹50L+)' }
    ],
    eligibility: {
      degree: 'B.Tech / M.Tech / PhD in CS/IT or equivalent experience',
      tenth: 'No strict percentage cutoff',
      twelfth: 'No strict percentage cutoff',
      graduation: 'Open to strong CGPA or standout competitive programming / open-source profile',
      backlogs: 'Cleared before joining',
      gapYear: 'No restriction'
    },
    examPattern: [
      { section: 'Google Online Challenge (GOC)', questions: '2 Qs', duration: '60 mins', marks: 'High algorithmic bar', difficulty: 'Medium - Hard' }
    ],
    rounds: [
      {
        name: 'Round 1: Online Coding Challenge / Phone Screen',
        duration: '45 - 60 mins',
        description: 'Ambiguous algorithmic prompt where you must clarify constraints, derive optimal O(N log N) / O(N) solution, and code cleanly.'
      },
      {
        name: 'Round 2 & 3: Technical Onsite Loops (DSA)',
        duration: '45 mins each',
        description: 'Open-ended DSA problems (Graphs, DP, Intervals, Monotonic Stacks, Union-Find) with follow-up scaling constraints.'
      },
      {
        name: 'Round 4: Googleyness & Leadership',
        duration: '45 mins',
        description: 'Hypothetical & behavioral scenarios: navigating ambiguity, constructive conflict, inclusion, and user empathy.'
      }
    ],
    syllabus: {
      aptitude: ['No aptitude MCQ round'],
      coding: ['Graphs (Shortest Path, Union-Find, Topological Sort)', 'Dynamic Programming (Bitmask, Interval, Tree DP)', 'Trees, Tries & Segment Trees', 'Binary Search on Answer', 'Intervals & Sweep Line'],
      technical: ['Clean Code & Variable Naming', 'Time/Space Complexity Proof', 'Unit Testing & Dry Running', 'Googleyness Behavioral Scenarios']
    },
    tips: [
      'Do NOT jump straight to coding — ask clarifying questions about input size, memory bounds, duplicates, and directed/undirected edges.',
      'Dry-run your written code line-by-line with a small tricky test case before saying you are done.'
    ],
    prepFocus: ['dsa', 'hr']
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    shortCode: 'FK',
    color: '#F59E0B',
    category: 'Fintech & Unicorn',
    tagline: 'India’s homegrown e-commerce leader known for Machine Coding & System Design',
    hiringMode: 'Flipkart GRiD / Campus / Direct Careers',
    roles: [
      { title: 'SDE - 1', ctc: '₹18 - ₹24 LPA (TC ₹32L+)' },
      { title: 'Product / Data Analyst', ctc: '₹12 - ₹17 LPA' }
    ],
    eligibility: {
      degree: 'B.E / B.Tech / M.Tech',
      tenth: '60%+',
      twelfth: '60%+',
      graduation: '6.5+ CGPA',
      backlogs: 'Zero active backlogs',
      gapYear: 'Flexible'
    },
    examPattern: [
      { section: 'Online Coding / GRiD Quiz + Coding', questions: '3 Qs', duration: '90 mins', marks: 'Speed & Accuracy', difficulty: 'Medium - Hard' }
    ],
    rounds: [
      {
        name: 'Round 1: Online Assessment',
        duration: '90 mins',
        description: '3 DSA problems (often Graphs, Greedy, DP, and Stacks).'
      },
      {
        name: 'Round 2: Machine Coding Round (Unique to Flipkart)',
        duration: '90 mins + 30 mins eval',
        description: 'Build a working, modular, extensible OOP application in your IDE (e.g., Splitwise, Cab Booking, Ride Sharing, In-Memory Cache) with clean Separation of Concerns.'
      },
      {
        name: 'Round 3: Problem Solving & Data Structures (PSDS)',
        duration: '60 mins',
        description: '2 medium-hard DSA problems solved interactively.'
      },
      {
        name: 'Round 4: Hiring Manager Round',
        duration: '45 mins',
        description: 'Past projects, architecture decisions, ownership, and cultural alignment.'
      }
    ],
    syllabus: {
      aptitude: ['GRiD Round 1 includes fast CS + E-commerce tech MCQs'],
      coding: ['Graphs & Shortest Paths', 'Sliding Window & Monotonic Stack', 'Dynamic Programming'],
      technical: ['Machine Coding (SOLID, Design Patterns: Strategy, Factory, Observer)', 'In-memory Models, Services & Repositories', 'Concurrency Basics']
    },
    tips: [
      'For Flipkart’s Machine Coding round, prioritize working, demoable code with clean Service/Model separation over over-engineering a database.',
      'Always handle edge-case exceptions gracefully with custom exception classes.'
    ],
    prepFocus: ['dsa', 'technical', 'hr']
  },
  {
    id: 'zoho',
    name: 'Zoho',
    shortCode: 'ZH',
    color: '#E11D48',
    category: 'Product-Based',
    tagline: 'Bootstrapped SaaS powerhouse valuing raw C/Java programming craft over degrees',
    hiringMode: 'Off-Campus Drives / Walk-ins / Campus',
    roles: [
      { title: 'Software Developer (MTS)', ctc: '₹6.5 - ₹8.4 LPA' },
      { title: 'QA / Support Engineer', ctc: '₹4.5 - ₹6.0 LPA' }
    ],
    eligibility: {
      degree: 'Any Bachelor’s / Master’s Degree (Skills prioritized over branch/CGPA)',
      tenth: 'No strict percentage barrier',
      twelfth: 'No strict percentage barrier',
      graduation: 'Open to all streams with strong coding',
      backlogs: 'Standing arrears generally accepted if skills stand out in walk-ins',
      gapYear: 'Accepted'
    },
    examPattern: [
      { section: 'Round 1: C / Java Output & General Aptitude', questions: '20 - 30 Qs', duration: '90 mins', marks: 'Pointers, Loops, Quant', difficulty: 'Medium' },
      { section: 'Round 2: Basic Programming (5-7 Problems)', questions: '5 - 7 Qs', duration: '120 - 150 mins', marks: 'No built-in shortcuts', difficulty: 'Medium' },
      { section: 'Round 3: Advanced App Development', questions: '1 Console App', duration: '180 mins', marks: 'OOP & Design', difficulty: 'Medium - Hard' }
    ],
    rounds: [
      {
        name: 'Round 1: Written Aptitude & C/Java Output Tracing',
        duration: '90 mins',
        description: 'Heavy focus on C pointers, recursion tracing, string/array outputs, and logical math puzzles.'
      },
      {
        name: 'Round 2: Short Coding Problems (Face-to-Face Eval)',
        duration: '2 - 2.5 hours',
        description: '5-7 problems on arrays, matrices, strings, and patterns — interviewers check your code WITHOUT heavy STL/library shortcuts.'
      },
      {
        name: 'Round 3: Advanced Programming (Console Application)',
        duration: '3 hours',
        description: 'Build a complete menu-driven OOP app (Taxi Booking, Railway Reservation, Dungeon Game, Banking System) on a local machine.'
      },
      {
        name: 'Round 4 & 5: Technical & HR Interviews',
        duration: '30 - 45 mins',
        description: 'DBMS queries, puzzles, OOP concepts, and long-term career alignment.'
      }
    ],
    syllabus: {
      aptitude: ['Time & Work, Speed & Distance', 'C Pointers & Recursion Output Tracing', 'Number Puzzles'],
      coding: ['Matrix Rotation & Spiral Traversal', 'Pattern Printing', 'String Manipulation without built-ins', 'Array Merging & Subarrays'],
      technical: ['OOP Design for Console Apps', 'DBMS & SQL', 'Core Java / C++']
    },
    tips: [
      'Avoid relying on built-in regex or high-level collection magic in Round 2 — Zoho evaluators love clean manual loops and O(1) space.',
      'Practice building 3-4 console apps (Railway Ticket Booking, Call Taxi Booking, Snake & Ladder) before your Zoho interview.'
    ],
    prepFocus: ['aptitude', 'dsa', 'technical']
  },
  {
    id: 'razorpay',
    name: 'Razorpay',
    shortCode: 'RZ',
    color: '#2563EB',
    category: 'Fintech & Unicorn',
    tagline: 'India’s leading fintech infrastructure powering payments & banking APIs',
    hiringMode: 'Campus / Internship PPO / Off-Campus',
    roles: [
      { title: 'Frontend / Backend Intern', ctc: '₹45,000 - ₹55,000 / month' },
      { title: 'SDE - 1 (Backend / Frontend)', ctc: '₹16 - ₹22 LPA' }
    ],
    eligibility: {
      degree: 'B.E / B.Tech / MCA',
      tenth: 'No strict cutoff for off-campus',
      twelfth: 'No strict cutoff',
      graduation: 'Strong GitHub / real-world projects valued highly',
      backlogs: 'Zero active backlogs at joining',
      gapYear: 'Flexible'
    },
    examPattern: [
      { section: 'Online Assessment (Role Specific)', questions: '2 Coding + 10 MCQs', duration: '90 mins', marks: 'DSA + CS/Web MCQs', difficulty: 'Medium' }
    ],
    rounds: [
      {
        name: 'Round 1: Online Assessment',
        duration: '90 mins',
        description: '2 DSA problems + 10 role-specific MCQs (JavaScript/React for Frontend; SQL/OS/Networks for Backend).'
      },
      {
        name: 'Round 2: Machine Coding / Practical Pairing',
        duration: '60 - 75 mins',
        description: 'Frontend: Build an interactive React UI widget (Searchable table, Kanban, Accordion). Backend: Design APIs/LLD + database schema.'
      },
      {
        name: 'Round 3: Problem Solving & Architecture',
        duration: '60 mins',
        description: 'DSA + DBMS transactions (ACID, Idempotency in payments, REST API design).'
      },
      {
        name: 'Round 4: Hiring Manager / Culture Fit',
        duration: '45 mins',
        description: 'Deep dive into ownership, production debugging stories, and fintech curiosity.'
      }
    ],
    syllabus: {
      aptitude: ['Not tested separately'],
      coding: ['HashMaps, Stacks, Trees & BFS/DFS', 'Async JS, Promises, Debouncing/Throttling (Frontend)'],
      technical: ['ACID Transactions & Idempotency Keys', 'SQL Indexing & Locking', 'React State, Hooks & Performance', 'REST & Webhook Security']
    },
    tips: [
      'For Fintech Backend roles, understand Database Transactions, Race Conditions, and Idempotency deeply.',
      'For Frontend roles, practice building clean UI widgets in vanilla React without external UI component libraries.'
    ],
    prepFocus: ['dsa', 'technical', 'hr']
  }
];
