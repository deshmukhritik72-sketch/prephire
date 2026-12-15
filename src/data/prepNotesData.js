export const PREP_TRACKS = [
  {
    id: 'aptitude',
    label: 'Aptitude',
    subtitle: 'Quantitative, Logical & Verbal Shortcuts',
    accent: '#4F46E5',
    bgSoft: '#EEF2FF',
    description: 'Master placement test speed-math formulas, logical deduction rules, and verbal elimination tricks.'
  },
  {
    id: 'dsa',
    label: 'DSA',
    subtitle: 'Patterns, Complexities & Code Templates',
    accent: '#059669',
    bgSoft: '#ECFDF5',
    description: 'Core data structures, algorithmic patterns, edge-case checklists, and Big-O optimization guides.'
  },
  {
    id: 'technical',
    label: 'Technical',
    subtitle: 'DBMS, OS, CN, OOPs & System Design',
    accent: '#D97706',
    bgSoft: '#FFFBEB',
    description: 'High-yield CS core fundamentals frequently asked in technical interviews and OA MCQs.'
  },
  {
    id: 'hr',
    label: 'HR Interview',
    subtitle: 'STAR Stories, Behavioral Scripts & Negotiation',
    accent: '#DB2777',
    bgSoft: '#FDF2F8',
    description: 'Structured frameworks, model answers, red flags to avoid, and smart questions for interviewers.'
  }
];

export const PREP_NOTES = {
  aptitude: [
    {
      id: 'apt-percent-ratio',
      title: 'Percentages, Ratios & Successive Change',
      readTime: '6 min read',
      level: 'Foundation',
      summary: 'High-frequency fraction equivalents and rapid percentage change formulas used across Quant & DI.',
      keyPoints: [
        'Fraction-to-Percent Cheat Sheet: 1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8.33%.',
        'Successive Percentage Change of a% and b%: Net Change = a + b + (a × b) / 100.',
        'If price rises by x%, consumption must decrease by [x / (100 + x)] × 100% to keep expenditure constant.',
        'A is r% more than B ⇒ B is [r / (100 + r)] × 100% less than A.'
      ],
      codeOrExampleTitle: 'Solved Shortcut Example',
      codeOrExample: `Q: Price of sugar increases by 25%. By what % must a family reduce consumption so expenditure stays unchanged?\n\nShortcut:\nReduction % = (25 / (100 + 25)) × 100 = (25 / 125) × 100 = 20%\n\nVerification:\nOld: 100 × 100 = 10,000\nNew: 125 × 80 = 10,000 (0% change)`
    },
    {
      id: 'apt-profit-loss',
      title: 'Profit, Loss, Discount & Simple/Compound Interest',
      readTime: '7 min read',
      level: 'Foundation',
      summary: 'Core CP/SP/MP relationships, dishonest shopkeeper tricks, and 2-year/3-year CI-SI difference formulas.',
      keyPoints: [
        'Profit % = ((SP - CP) / CP) × 100 | Discount % = ((MP - SP) / MP) × 100.',
        'CP : MP Ratio Shortcut = (100 - Discount%) : (100 + Profit%).',
        'When two items are sold at the SAME SP, one at x% profit and one at x% loss ⇒ Always Net Loss of (x² / 100)%.',
        'Difference between CI and SI for 2 years = P × (R / 100)².',
        'Difference between CI and SI for 3 years = P × (R / 100)² × (300 + R) / 100.'
      ],
      codeOrExampleTitle: 'Solved Shortcut Example',
      codeOrExample: `Q: A shopkeeper marks goods 40% above CP and gives 20% discount. Find profit %.\n\nUsing Successive Formula (a = +40, b = -20):\nNet Profit % = 40 - 20 + (40 × -20)/100 = 20 - 8 = 12% Profit.`
    },
    {
      id: 'apt-time-work',
      title: 'Time, Work, Efficiency & Pipes/Cisterns',
      readTime: '6 min read',
      level: 'Medium',
      summary: 'LCM unit-work method to solve multi-person, alternate-day, and leak-pipe questions without fractions.',
      keyPoints: [
        'Always assume Total Work = LCM of individual days given (avoids messy 1/A + 1/B fractions).',
        'Efficiency = Total Work / Days. Work done is directly proportional to Efficiency.',
        'Chain Rule: (M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂.',
        'For Pipes: Inlet efficiency is positive (+), Outlet/Leak efficiency is negative (-).'
      ],
      codeOrExampleTitle: 'LCM Method Example',
      codeOrExample: `Q: A finishes work in 12 days, B in 15 days. They work together for 4 days, then A leaves. How many more days for B?\n\n1. Total Work = LCM(12, 15) = 60 units\n2. Efficiency: A = 60/12 = 5 units/day, B = 60/15 = 4 units/day\n3. Together for 4 days = 4 × (5 + 4) = 36 units done\n4. Remaining = 60 - 36 = 24 units\n5. Days for B alone = 24 / 4 = 6 days.`
    },
    {
      id: 'apt-speed-distance',
      title: 'Time, Speed, Distance, Trains & Boats',
      readTime: '7 min read',
      level: 'Medium',
      summary: 'Unit conversions, relative speed rules, average speed traps, and upstream/downstream formulas.',
      keyPoints: [
        'km/hr × (5 / 18) = m/s  |  m/s × (18 / 5) = km/hr.',
        'Average Speed for equal distances at speeds x and y = 2xy / (x + y) (Harmonic Mean, NOT (x+y)/2!).',
        'Relative Speed: Opposite direction = (S₁ + S₂); Same direction = |S₁ - S₂|.',
        'Train crossing platform of length L: Distance = Length of Train + L.',
        'Boats: Downstream D = B + S, Upstream U = B - S ⇒ Boat Speed B = (D + U)/2, Stream Speed S = (D - U)/2.'
      ],
      codeOrExampleTitle: 'Solved Trap Example',
      codeOrExample: `Q: A car travels A→B at 40 km/h and returns B→A at 60 km/h. Find average speed.\n\nTrap: (40+60)/2 = 50 is WRONG!\nCorrect: 2 × 40 × 60 / (40 + 60) = 4800 / 100 = 48 km/hr.`
    },
    {
      id: 'apt-pnc-prob',
      title: 'Permutations, Combinations & Probability',
      readTime: '8 min read',
      level: 'High-Yield',
      summary: 'Selection vs arrangement rules, circular permutations, Bayes intuition, and dice/card shortcuts.',
      keyPoints: [
        'Use Permutation (nPr) when ORDER matters; Combination (nCr) when only SELECTION matters.',
        'Circular arrangement of n distinct items = (n - 1)! (or (n - 1)!/2 for necklaces where flip is identical).',
        'Number of words with repeated letters = n! / (p! × q! × ...).',
        'At-least-one probability shortcut: P(at least one) = 1 - P(none).',
        '2 Dice Sum Trick: Sum 7 occurs 6 ways (max); Sum 2 or 12 occurs 1 way; Sum S ≤ 7 occurs (S - 1) ways.'
      ],
      codeOrExampleTitle: 'Vowel-Together Trick',
      codeOrExample: `Q: Arrange letters of "LEADER" so vowels always stay together.\n\nLetters: L, D, R + [E, A, E]\n1. Treat [EAE] as 1 block → 4 blocks (L, D, R, [EAE]) = 4! = 24 ways\n2. Internal arrangement of [EAE] (E repeats twice) = 3! / 2! = 3 ways\n3. Total = 24 × 3 = 72 ways.`
    },
    {
      id: 'apt-logical',
      title: 'Syllogisms, Blood Relations & Number Series',
      readTime: '6 min read',
      level: 'Medium',
      summary: 'Venn diagram rules for "Some / All / No" statements and quick patterns for number series.',
      keyPoints: [
        'Syllogisms: A conclusion is definitely true ONLY if it holds in ALL valid Venn diagrams (including overlapping edge cases).',
        'Complementary Pair ("Either-Or"): Check if both conclusions are individually false, share the same subject/predicate, and form Some + No or All + Some Not.',
        'Number Series Checklist: Difference → Double Difference → Squares/Cubes (±1, ±n) → Alternating Series → Prime Multipliers.',
        'Blood Relations: Always draw a family tree (+ Male, - Female, = Spouse, | Vertical parent-child, — Sibling).'
      ],
      codeOrExampleTitle: 'Either-Or Quick Check',
      codeOrExample: `Statements: Some pens are books. Some books are pencils.\nConclusions:\nI. Some pens are pencils.\nII. No pen is a pencil.\n\nBoth I and II are individually uncertain (not definitely true), share (pens, pencils), and form "Some + No" pair.\nAnswer: Either I or II follows.`
    }
  ],
  dsa: [
    {
      id: 'dsa-arrays-hashing',
      title: 'Arrays, Hashing & Prefix Sums',
      readTime: '7 min read',
      level: 'Must Know',
      summary: 'Convert O(N²) nested loops into O(N) using HashMaps, Frequency Counters, and Prefix Sum arrays.',
      keyPoints: [
        'Two-Sum Pattern: Store value → index in a Map while scanning; check if (target - nums[i]) already exists.',
        'Subarray Sum Equals K: Use running prefixSum + HashMap<prefixSum, count>. Check if (prefixSum - k) exists!',
        'Kadane’s Algorithm (Max Subarray Sum): Reset currentSum = max(num, currentSum + num), update best = max(best, currentSum).',
        'Time Complexity: HashMap lookup/insert is O(1) average, O(N) space.'
      ],
      codeOrExampleTitle: 'Subarray Sum Equals K — O(N) Template',
      codeOrExample: `function subarraySum(nums, k) {\n  const map = new Map([[0, 1]]);\n  let sum = 0, count = 0;\n  for (const x of nums) {\n    sum += x;\n    if (map.has(sum - k)) count += map.get(sum - k);\n    map.set(sum, (map.get(sum) || 0) + 1);\n  }\n  return count;\n}`
    },
    {
      id: 'dsa-two-pointers',
      title: 'Two Pointers & Sliding Window',
      readTime: '8 min read',
      level: 'Must Know',
      summary: 'Solve sorted pair, triplet, container, and contiguous substring problems in linear O(N) time.',
      keyPoints: [
        'Opposite Ends Pointers (left=0, right=n-1): Ideal for sorted Two-Sum, 3Sum, Container With Most Water, Valid Palindrome.',
        'Fixed Sliding Window (size k): Add right element, if (right - left + 1 === k) update answer and remove left element.',
        'Variable Sliding Window: Expand right; while window condition is INVALID (or VALID depending on min/max), shrink left.',
        'Watch out for duplicate skipping in 3Sum: while (left < right && nums[left] === nums[left - 1]) left++;'
      ],
      codeOrExampleTitle: 'Longest Substring Without Repeating Chars — O(N)',
      codeOrExample: `function lengthOfLongestSubstring(s) {\n  const seen = new Map();\n  let left = 0, best = 0;\n  for (let right = 0; right < s.length; right++) {\n    if (seen.has(s[right]) && seen.get(s[right]) >= left) {\n      left = seen.get(s[right]) + 1;\n    }\n    seen.set(s[right], right);\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}`
    },
    {
      id: 'dsa-linked-list',
      title: 'Linked Lists & Fast/Slow Pointers',
      readTime: '6 min read',
      level: 'Medium',
      summary: 'In-place reversal, cycle detection (Floyd’s Tortoise & Hare), and dummy-head edge-case elimination.',
      keyPoints: [
        'Always use a dummy node (`const dummy = new ListNode(0, head)`) when head might change (merge, remove Nth from end).',
        'Floyd’s Cycle Detection: slow moves 1 step, fast moves 2 steps. If they meet, a cycle exists; reset one to head and move both 1 step to find cycle entry.',
        'In-Place Reversal uses 3 pointers: prev = null, curr = head, next = curr.next.',
        'Find Middle: slow reaches middle when fast or fast.next becomes null.'
      ],
      codeOrExampleTitle: 'Iterative Linked List Reversal — O(N) Time, O(1) Space',
      codeOrExample: `function reverseList(head) {\n  let prev = null, curr = head;\n  while (curr) {\n    const next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}`
    },
    {
      id: 'dsa-stacks-queues',
      title: 'Stacks, Monotonic Stack & Binary Search',
      readTime: '8 min read',
      level: 'High-Yield',
      summary: 'Next Greater Element in O(N) using monotonic stacks and Binary Search on Answer spaces.',
      keyPoints: [
        'Monotonic Decreasing Stack finds Next Greater Element in O(N) (each element pushed and popped at most once).',
        'Binary Search Pitfall: Use `mid = left + Math.floor((right - left) / 2)` to avoid integer overflow.',
        'Binary Search on Answer: Whenever problem asks "Minimum possible maximum" or "Maximum possible minimum" with monotonic feasibility (e.g., Koko Eating Bananas, Allocate Books), binary search over the answer range [low, high]!'
      ],
      codeOrExampleTitle: 'Next Greater Element — Monotonic Stack',
      codeOrExample: `function nextGreater(nums) {\n  const res = new Array(nums.length).fill(-1);\n  const stack = []; // stores indices\n  for (let i = 0; i < nums.length; i++) {\n    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {\n      res[stack.pop()] = nums[i];\n    }\n    stack.push(i);\n  }\n  return res;\n}`
    },
    {
      id: 'dsa-trees-bst',
      title: 'Binary Trees, BST & Traversals',
      readTime: '9 min read',
      level: 'High-Yield',
      summary: 'DFS (Pre/In/Post), BFS level-order queues, Lowest Common Ancestor, and BST invariants.',
      keyPoints: [
        'BST Inorder Traversal ALWAYS produces nodes in strictly sorted ascending order.',
        'Height / Diameter / Max Path Sum: Compute bottom-up via post-order DFS returning height/gain while updating global max.',
        'Level Order Traversal (BFS): Push root to queue; loop `const size = queue.length` per level.',
        'Lowest Common Ancestor (LCA): If root is null or equals p or q, return root. Recurse left & right; if both non-null, root is LCA!'
      ],
      codeOrExampleTitle: 'Lowest Common Ancestor (Binary Tree)',
      codeOrExample: `function lowestCommonAncestor(root, p, q) {\n  if (!root || root === p || root === q) return root;\n  const left = lowestCommonAncestor(root.left, p, q);\n  const right = lowestCommonAncestor(root.right, p, q);\n  if (left && right) return root;\n  return left || right;\n}`
    },
    {
      id: 'dsa-graphs',
      title: 'Graphs: BFS, DFS, Topo Sort & Dijkstra',
      readTime: '9 min read',
      level: 'Product-Based',
      summary: 'Grid flood-fill, cycle detection, Kahn’s topological sort for DAGs, and weighted shortest paths.',
      keyPoints: [
        'Unweighted Shortest Path → BFS (guarantees fewest edges). Weighted non-negative → Dijkstra (Min-Heap, O(E log V)).',
        'Cycle Detection in Undirected Graph: DFS tracking `parent`; if visited neighbor !== parent, cycle exists.',
        'Cycle Detection / Ordering in Directed Graph: Kahn’s Algorithm (BFS with in-degree array). If processed count < V, a cycle exists!',
        'Union-Find (Disjoint Set) with Path Compression + Union by Rank solves dynamic connectivity & Kruskal MST in ~O(α(N)).'
      ],
      codeOrExampleTitle: 'Kahn’s Topological Sort (Course Schedule)',
      codeOrExample: `function canFinish(n, prerequisites) {\n  const adj = Array.from({ length: n }, () => []);\n  const indeg = new Array(n).fill(0);\n  for (const [u, v] of prerequisites) { adj[v].push(u); indeg[u]++; }\n  const q = [];\n  indeg.forEach((d, i) => { if (d === 0) q.push(i); });\n  let visited = 0;\n  while (q.length) {\n    const node = q.shift();\n    visited++;\n    for (const nxt of adj[node]) if (--indeg[nxt] === 0) q.push(nxt);\n  }\n  return visited === n;\n}`
    },
    {
      id: 'dsa-dp',
      title: 'Dynamic Programming Core Patterns',
      readTime: '10 min read',
      level: 'Product-Based',
      summary: 'Recognize 1D DP, 0/1 Knapsack, Unbounded Knapsack, LCS, and Grid DP in minutes.',
      keyPoints: [
        '4-Step DP Framework: (1) Define state `dp[i]`, (2) Write recurrence transition, (3) Set base cases, (4) Optimize space if only previous row/2 vars needed.',
        '0/1 Knapsack (each item once): Iterate capacity BACKWARDS (`w` from W down to weight[i]) in 1D DP.',
        'Unbounded Knapsack / Coin Change (unlimited items): Iterate capacity FORWARDS (`w` from coin[i] up to W).',
        'Two-String DP (LCS, Edit Distance): State `dp[i][j]` compares prefix `s1[0..i-1]` and `s2[0..j-1]`.'
      ],
      codeOrExampleTitle: '0/1 Knapsack — Space Optimized O(W)',
      codeOrExample: `function knapsack(weights, values, W) {\n  const dp = new Array(W + 1).fill(0);\n  for (let i = 0; i < weights.length; i++) {\n    for (let w = W; w >= weights[i]; w--) {\n      dp[w] = Math.max(dp[w], values[i] + dp[w - weights[i]]);\n    }\n  }\n  return dp[W];\n}`
    }
  ],
  technical: [
    {
      id: 'tech-dbms-norm',
      title: 'DBMS: Normalization, Keys & ACID Properties',
      readTime: '7 min read',
      level: 'Core CS',
      summary: 'Master 1NF through BCNF, candidate vs primary keys, and transaction isolation levels.',
      keyPoints: [
        'ACID: Atomicity (all or nothing), Consistency (valid state invariants), Isolation (concurrent transactions don’t corrupt), Durability (committed data survives crashes via WAL).',
        '1NF: Atomic column values (no repeating groups). 2NF: 1NF + No Partial Dependency on composite key.',
        '3NF: 2NF + No Transitive Dependency (non-key → non-key). BCNF: Every determinant X in X → Y must be a Super Key.',
        'Keys: Super Key (uniquely identifies row) → Candidate Key (minimal super key) → Primary Key (chosen candidate key).'
      ],
      codeOrExampleTitle: 'SQL Isolation Levels vs Anomalies',
      codeOrExample: `Isolation Level    | Dirty Read | Non-Repeatable | Phantom Read\n-------------------|------------|----------------|-------------\nRead Uncommitted   | Possible   | Possible       | Possible\nRead Committed     | Prevented  | Possible       | Possible\nRepeatable Read    | Prevented  | Prevented      | Possible (InnoDB prevents via gap locks)\nSerializable       | Prevented  | Prevented      | Prevented`
    },
    {
      id: 'tech-sql-index',
      title: 'SQL Queries, Joins & B-Tree Indexing',
      readTime: '7 min read',
      level: 'Core CS',
      summary: 'Execution order of SQL clauses, Window functions, Nth highest salary, and clustered vs non-clustered indexes.',
      keyPoints: [
        'SQL Logical Execution Order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
        'WHERE filters rows BEFORE grouping; HAVING filters groups AFTER GROUP BY.',
        'Clustered Index sorts & stores actual table rows in leaf pages (only 1 per table). Non-clustered stores key + pointer to row.',
        'Use `DENSE_RANK() OVER (ORDER BY salary DESC)` to cleanly find the Nth highest distinct salary.'
      ],
      codeOrExampleTitle: 'Top Nth Salary & Second Highest SQL Patterns',
      codeOrExample: `-- 2nd Highest Distinct Salary (Universal)\nSELECT MAX(salary) AS SecondHighest\nFROM Employees\nWHERE salary < (SELECT MAX(salary) FROM Employees);\n\n-- Nth Highest using Window Function (N = 3)\nWITH Ranked AS (\n  SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n  FROM Employees\n)\nSELECT name, salary FROM Ranked WHERE rnk = 3;`
    },
    {
      id: 'tech-os',
      title: 'Operating Systems: Threads, Deadlocks & Virtual Memory',
      readTime: '8 min read',
      level: 'Core CS',
      summary: 'Process vs Thread memory layout, 4 Coffman deadlock conditions, CPU scheduling, and Paging/TLB.',
      keyPoints: [
        'Process vs Thread: Processes have isolated virtual address spaces (heavy context switch); Threads share Code, Data & Heap within the same process, each having its own Stack & Registers.',
        '4 Necessary Deadlock Conditions (Coffman): (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, (4) Circular Wait.',
        'Mutex vs Semaphore: Mutex is binary locking with ownership (only locker can unlock); Semaphore is a signaling counter (wait/signal) across threads.',
        'Virtual Memory & Paging: MMU + Page Table translate virtual → physical frames; TLB caches recent translations. Thrashing happens when excessive page faults starve CPU.'
      ],
      codeOrExampleTitle: 'Process Memory Layout',
      codeOrExample: `High Addr  ┌─────────────────────┐\n           │ Stack (local vars)  │ ↓ grows down (per thread)\n           │         ...         │\n           │ Heap (malloc/new)   │ ↑ grows up (shared)\n           ├─────────────────────┤\n           │ BSS / Data (globals)│ (shared)\n           │ Text (machine code) │ (shared, read-only)\nLow Addr   └─────────────────────┘`
    },
    {
      id: 'tech-cn',
      title: 'Computer Networks: TCP/IP, HTTP/HTTPS & DNS',
      readTime: '7 min read',
      level: 'Core CS',
      summary: 'What happens when you type a URL in a browser — DNS, TCP 3-way handshake, TLS, and HTTP methods.',
      keyPoints: [
        'TCP vs UDP: TCP is connection-oriented, reliable, ordered, congestion-controlled (HTTP, SSH, SMTP). UDP is connectionless, low-latency (Video streaming, DNS queries, Gaming).',
        'TCP 3-Way Handshake: Client sends SYN → Server replies SYN-ACK → Client sends ACK.',
        'HTTPS (TLS): Uses Asymmetric RSA/ECDHE handshake to securely exchange a symmetric session key (AES), then encrypts traffic with fast symmetric encryption.',
        'HTTP Status Codes: 200 OK, 201 Created, 301/302 Redirect, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests, 500/502/503 Server Errors.'
      ],
      codeOrExampleTitle: 'URL-to-Page Lifecycle',
      codeOrExample: `1. Browser checks DNS cache → OS cache → Recursive Resolver → Root/TLD/Authoritative NS → Gets IP.\n2. Opens TCP socket via 3-way handshake (SYN, SYN-ACK, ACK).\n3. Performs TLS handshake (verifies CA certificate & derives session key).\n4. Sends HTTP GET request → Server responds with HTML/JSON → Browser parses DOM + CSSOM → Paints pixels.`
    },
    {
      id: 'tech-oops',
      title: 'OOPs Pillars, Polymorphism & SOLID Principles',
      readTime: '6 min read',
      level: 'Core CS',
      summary: 'Compile-time vs runtime polymorphism, abstract classes vs interfaces, and clean SOLID design.',
      keyPoints: [
        '4 Pillars: Encapsulation (bundle data + restrict via access modifiers), Abstraction (hide implementation behind interfaces), Inheritance (IS-A reuse), Polymorphism (many forms).',
        'Overloading (Compile-time): Same method name, different parameter list in same class. Overriding (Runtime): Child redefines parent virtual method via vtable dispatch.',
        'Abstract Class vs Interface: Abstract class can hold state & constructors (single inheritance); Interface defines contracts (multiple implementation).',
        'SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.'
      ],
      codeOrExampleTitle: 'Dependency Inversion Example',
      codeOrExample: `// Bad: PaymentService tightly coupled to Stripe\n// Good: Depend on PaymentGateway abstraction\ninterface PaymentGateway { pay(amount: number): boolean; }\nclass CheckoutService {\n  constructor(private gateway: PaymentGateway) {}\n  checkout(total: number) { return this.gateway.pay(total); }\n}`
    }
  ],
  hr: [
    {
      id: 'hr-star',
      title: 'The STAR Framework for Behavioral Mastery',
      readTime: '5 min read',
      level: 'Essential',
      summary: 'Turn vague stories into crisp, metric-backed 90-second answers that pass Amazon LP & HR rounds.',
      keyPoints: [
        'S — Situation (15%): Brief context — team, project, deadline, or production constraint.',
        'T — Task (10%): Your specific responsibility or problem to solve.',
        'A — Action (55%): Focus on "I", NOT "we" — exact technical/leadership steps YOU took.',
        'R — Result (20%): Quantifiable outcome (e.g., "reduced API latency by 42%", "shipped 3 days ahead", "resolved conflict and saved sprint").'
      ],
      codeOrExampleTitle: 'STAR Story Template (Ownership Example)',
      codeOrExample: `S: Two days before our college hackathon demo, our auth API started throwing 500 errors under concurrent load.\nT: As backend lead, I needed to isolate and fix the root cause without breaking existing frontend routes.\nA: I profiled DB connections, spotted unclosed pool clients on error paths, wrapped queries in try/finally, and added a 20-req/s rate-limit test.\nR: Zero crashes during final judging of 150 concurrent users, and our team placed 2nd overall.`
    },
    {
      id: 'hr-top-qs',
      title: 'Top 5 Personal HR Questions & Model Scripts',
      readTime: '7 min read',
      level: 'Essential',
      summary: 'Polished structures for "Tell me about yourself", "Strengths & Weaknesses", and "Why hire you?".',
      keyPoints: [
        'Tell Me About Yourself (Present → Past → Future): Current degree/role + 2 standout achievements/projects → Relevant internship/tech stack → Why this company/role.',
        'Greatest Weakness: Pick a REAL, non-fatal flaw (e.g., "over-polishing UI details" or "hesitating to ask early when stuck"), then explain the concrete system you built to fix it.',
        'Why Should We Hire You?: Align 2 of your proven strengths directly to 2 core requirements in their Job Description.',
        'Where Do You See Yourself in 3-5 Years?: Show growth within the engineering ladder (deep technical mastery, mentoring juniors, owning product modules) — avoid "doing MBA / switching field".'
      ],
      codeOrExampleTitle: 'Model "Tell Me About Yourself" (60-sec Pitch)',
      codeOrExample: `"I'm a final-year B.Tech Computer Science student specializing in full-stack development and data structures. Over the past year, I built a real-time collaborative code editor using React, Node.js, and WebSockets that supported 200+ active student users, and solved 350+ DSA problems. During my summer internship, I reduced page load latency by 30% by introducing lazy loading and query caching. I'm excited about this SDE role because of your focus on high-scale consumer systems where I can contribute from day one."`
    },
    {
      id: 'hr-conflict',
      title: 'Handling Conflict, Failure & Tight Deadlines',
      readTime: '6 min read',
      level: 'Behavioral',
      summary: 'How to talk about failures or teammate disagreements with maturity and zero blame.',
      keyPoints: [
        'Never badmouth a teammate, professor, or past manager — focus on differing technical perspectives and shared project goals.',
        'Disagreement formula: Listen actively → Gather objective data/benchmarks → Prototype or compromise → Commit fully once decided.',
        'Failure question rule: Pick a real mistake where YOU miscalculated, own it 100% without excuses, and highlight the permanent habit change afterward.'
      ],
      codeOrExampleTitle: 'Red Flags to Avoid',
      codeOrExample: `✗ "I'm a perfectionist and I work too hard." (Sounds rehearsed & fake)\n✗ "My teammate was lazy so I did everything myself." (Signals poor collaboration)\n✗ "I don't know much about your company yet." (Signals low interest)\n✓ Show curiosity, ownership, and data-driven empathy.`
    },
    {
      id: 'hr-negotiation',
      title: 'Questions to Ask & Offer Discussion Tips',
      readTime: '5 min read',
      level: 'Closing',
      summary: 'Smart questions that impress hiring managers at the end of an interview, plus compensation etiquette.',
      keyPoints: [
        'Always prepare 2-3 thoughtful questions — saying "No, I have no questions" feels disengaged.',
        'Great Questions: (1) "What does success in the first 90 days look like for this role?", (2) "What is the biggest technical bottleneck the team is tackling this quarter?", (3) "How are code reviews and mentorship structured for new grads?"',
        'Salary / CTC Discussion: For campus drives, packages are fixed; for off-campus, research market bands first and express enthusiasm for the role before discussing total compensation.'
      ],
      codeOrExampleTitle: 'Quick Checklist Before Any HR Call',
      codeOrExample: `• Know the company's 2 main products, recent news, and tech stack.\n• Keep resume PDF open to verify dates & project metrics.\n• Prepare 2 strengths, 1 real weakness + mitigation, and 3 STAR stories.\n• Test mic, lighting, and quiet room 15 minutes prior.`
    }
  ]
};
