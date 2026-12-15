export const PRACTICE_QUESTIONS = [
  // ================= APTITUDE =================
  {
    id: 'q-apt-1',
    category: 'aptitude',
    type: 'mcq',
    topic: 'Percentages',
    difficulty: 'Easy',
    question: 'If the price of petrol rises by 25%, by what percentage must a motorist reduce consumption so that the expenditure remains unchanged?',
    options: ['15%', '20%', '22.5%', '25%'],
    correctIndex: 1,
    explanation: 'Required reduction % = [R / (100 + R)] × 100 = (25 / 125) × 100 = 20%.'
  },
  {
    id: 'q-apt-2',
    category: 'aptitude',
    type: 'mcq',
    topic: 'Profit & Loss',
    difficulty: 'Medium',
    question: 'A trader sells two watches at ₹4,800 each. On one he gains 20% and on the other he loses 20%. What is his overall profit or loss percentage?',
    options: ['No profit, no loss', '4% Profit', '4% Loss', '2% Loss'],
    correctIndex: 2,
    explanation: 'When two items have the same Selling Price with x% gain and x% loss, there is always a net loss of (x² / 100)% = (20² / 100)% = 4% Loss.'
  },
  {
    id: 'q-apt-3',
    category: 'aptitude',
    type: 'mcq',
    topic: 'Time & Work',
    difficulty: 'Medium',
    question: 'A can finish a task in 12 days and B can finish it in 18 days. They work together for 4 days, after which A leaves. How many more days will B take to finish the remaining work?',
    options: ['6 days', '8 days', '10 days', '7.5 days'],
    correctIndex: 1,
    explanation: 'LCM(12, 18) = 36 units. A = 3 units/day, B = 2 units/day. Together in 4 days = 4 × 5 = 20 units. Remaining = 16 units. B alone takes 16 / 2 = 8 days.'
  },
  {
    id: 'q-apt-4',
    category: 'aptitude',
    type: 'mcq',
    topic: 'Time, Speed & Distance',
    difficulty: 'Easy',
    question: 'A train 150 meters long passes a pole in 15 seconds. What is its speed in km/hr?',
    options: ['32 km/hr', '36 km/hr', '40 km/hr', '45 km/hr'],
    correctIndex: 1,
    explanation: 'Speed = 150 / 15 = 10 m/s. Converting to km/hr: 10 × (18 / 5) = 36 km/hr.'
  },
  {
    id: 'q-apt-5',
    category: 'aptitude',
    type: 'mcq',
    topic: 'Probability',
    difficulty: 'Medium',
    question: 'Two fair six-sided dice are rolled simultaneously. What is the probability of getting a sum of 8?',
    options: ['1/6', '5/36', '7/36', '1/9'],
    correctIndex: 1,
    explanation: 'Total outcomes = 36. Pairs summing to 8: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 favorable outcomes. Probability = 5/36.'
  },
  {
    id: 'q-apt-6',
    category: 'aptitude',
    type: 'mcq',
    topic: 'Permutations',
    difficulty: 'Hard',
    question: 'In how many distinct ways can the letters of the word "CORPORATE" be arranged so that all vowels always come together?',
    options: ['2,160', '4,320', '2,880', '1,440'],
    correctIndex: 1,
    explanation: 'Consonants: C, R, P, R, T (5 letters, R repeats 2 times). Vowel block: [O, O, A, E] (4 letters, O repeats 2 times). Total units = 5 + 1 = 6 units ⇒ 6! / 2! = 360. Internal vowel arrangements = 4! / 2! = 12. Total = 360 × 12 = 4,320 ways.'
  },
  {
    id: 'q-apt-7',
    category: 'aptitude',
    type: 'mcq',
    topic: 'Compound Interest',
    difficulty: 'Medium',
    question: 'The difference between Compound Interest and Simple Interest on a certain sum at 10% per annum for 2 years is ₹65. Find the principal sum.',
    options: ['₹5,500', '₹6,000', '₹6,500', '₹7,000'],
    correctIndex: 2,
    explanation: '2-year CI - SI difference = P × (R/100)² ⇒ 65 = P × (10/100)² = P / 100 ⇒ P = ₹6,500.'
  },
  {
    id: 'q-apt-8',
    category: 'aptitude',
    type: 'mcq',
    topic: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'Pointing to a photograph, Ravi said, "She is the daughter of the only son of my grandfather." How is the girl in the photograph related to Ravi?',
    options: ['Cousin', 'Sister', 'Aunt', 'Niece'],
    correctIndex: 1,
    explanation: 'Only son of Ravi’s grandfather = Ravi’s father. Daughter of Ravi’s father = Ravi’s sister.'
  },

  // ================= DSA =================
  {
    id: 'q-dsa-1',
    category: 'dsa',
    type: 'mcq',
    topic: 'Time Complexity',
    difficulty: 'Easy',
    question: 'What is the worst-case time complexity of searching for an element in a balanced Binary Search Tree (such as an AVL or Red-Black tree) with N nodes?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctIndex: 1,
    explanation: 'A balanced BST maintains height h = O(log N), so search traverses at most one root-to-leaf path of length O(log N).'
  },
  {
    id: 'q-dsa-2',
    category: 'dsa',
    type: 'mcq',
    topic: 'Stacks & Queues',
    difficulty: 'Medium',
    question: 'Which data structure is used internally to find the Next Greater Element for every array item in O(N) time?',
    options: ['Min Heap', 'Monotonic Decreasing Stack', 'Circular Queue', 'Disjoint Set'],
    correctIndex: 1,
    explanation: 'A monotonic decreasing stack stores unresolved indices; whenever a larger element arrives, it pops smaller indices and records their next greater value in amortized O(1) per element.'
  },
  {
    id: 'q-dsa-3',
    category: 'dsa',
    type: 'mcq',
    topic: 'Graphs',
    difficulty: 'Medium',
    question: 'Why does Dijkstra’s algorithm fail when a graph contains negative edge weights?',
    options: [
      'Priority queues cannot store negative integers',
      'It assumes once a node is popped with minimum distance, no future path can reduce it',
      'BFS cannot traverse negative cycles',
      'Topological sorting requires positive weights'
    ],
    correctIndex: 1,
    explanation: 'Dijkstra greedily finalizes the closest unvisited vertex assuming path costs never decrease when adding edges. Negative edges break that monotonicity; use Bellman-Ford instead.'
  },
  {
    id: 'q-dsa-4',
    category: 'dsa',
    type: 'mcq',
    topic: 'Sorting',
    difficulty: 'Easy',
    question: 'Which of the following sorting algorithms is BOTH in-place (O(1) extra space) and has O(N log N) worst-case time complexity?',
    options: ['Merge Sort', 'Quick Sort', 'Heap Sort', 'Counting Sort'],
    correctIndex: 2,
    explanation: 'Heap Sort runs in O(N log N) worst-case time with O(1) auxiliary space. Merge Sort uses O(N) space, and Quick Sort has O(N²) worst-case time.'
  },
  {
    id: 'q-dsa-5',
    category: 'dsa',
    type: 'coding',
    topic: 'Arrays & Hashing',
    difficulty: 'Easy',
    question: 'Two Sum: Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume exactly one solution exists.',
    examples: [
      'Input: nums = [2, 7, 11, 15], target = 9  →  Output: [0, 1]',
      'Input: nums = [3, 2, 4], target = 6  →  Output: [1, 2]'
    ],
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i], target <= 10^9', 'Target Complexity: O(N) time, O(N) space'],
    hint: 'Instead of checking all pairs in O(N²), store each seen number and its index in a HashMap and check if (target - nums[i]) was already seen.',
    approach: 'Iterate through `nums` once. For each element `x` at index `i`, compute `complement = target - x`. If `complement` is in the Map, return `[map.get(complement), i]`. Otherwise store `map.set(x, i)`.',
    complexity: 'Time: O(N) | Space: O(N)',
    solutionCode: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`
  },
  {
    id: 'q-dsa-6',
    category: 'dsa',
    type: 'coding',
    topic: 'Sliding Window',
    difficulty: 'Medium',
    question: 'Best Time to Buy and Sell Stock (Single Transaction): Given an array `prices` where `prices[i]` is the price on day `i`, maximize profit by choosing one day to buy and a future day to sell.',
    examples: [
      'Input: prices = [7, 1, 5, 3, 6, 4]  →  Output: 5 (Buy at 1, Sell at 6)',
      'Input: prices = [7, 6, 4, 3, 1]  →  Output: 0'
    ],
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4', 'Target Complexity: O(N) time, O(1) space'],
    hint: 'Track the minimum price seen so far as you scan left to right, and compute candidate profit at every day.',
    approach: 'Maintain `minPrice = Infinity` and `maxProfit = 0`. For each price `p`, update `minPrice = Math.min(minPrice, p)` and `maxProfit = Math.max(maxProfit, p - minPrice)`.',
    complexity: 'Time: O(N) | Space: O(1)',
    solutionCode: `function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;
  for (const p of prices) {
    if (p < minPrice) minPrice = p;
    else if (p - minPrice > maxProfit) maxProfit = p - minPrice;
  }
  return maxProfit;
}`
  },
  {
    id: 'q-dsa-7',
    category: 'dsa',
    type: 'coding',
    topic: 'Trees & BFS',
    difficulty: 'Medium',
    question: 'Binary Tree Level Order Traversal: Given the `root` of a binary tree, return the level order traversal of its nodes’ values (from left to right, level by level).',
    examples: [
      'Input: root = [3, 9, 20, null, null, 15, 7]  →  Output: [[3], [9, 20], [15, 7]]',
      'Input: root = []  →  Output: []'
    ],
    constraints: ['0 <= Number of nodes <= 2000', 'Target Complexity: O(N) time, O(N) space'],
    hint: 'Use a Queue (BFS). At the start of each level, snapshot `queue.length` so you process exact nodes belonging to the current depth.',
    approach: 'Push `root` to queue if non-null. While queue is non-empty, loop `size = queue.length` times, dequeue each node, push its value to `level`, and enqueue non-null left/right children.',
    complexity: 'Time: O(N) | Space: O(W) where W is max tree width',
    solutionCode: `function levelOrder(root) {
  if (!root) return [];
  const res = [], queue = [root];
  while (queue.length) {
    const size = queue.length;
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    res.push(level);
  }
  return res;
}`
  },
  {
    id: 'q-dsa-8',
    category: 'dsa',
    type: 'coding',
    topic: 'Dynamic Programming',
    difficulty: 'Hard',
    question: 'Coin Change (Minimum Coins): Given an integer array `coins` of different denominations and an integer `amount`, return the fewest number of coins needed to make up that amount, or -1 if impossible.',
    examples: [
      'Input: coins = [1, 2, 5], amount = 11  →  Output: 3 (5 + 5 + 1)',
      'Input: coins = [2], amount = 3  →  Output: -1'
    ],
    constraints: ['1 <= coins.length <= 12', '0 <= amount <= 10^4', 'Target Complexity: O(amount * coins.length)'],
    hint: 'Greedy fails on coins = [1, 3, 4], amount = 6 (greedy picks 4+1+1=3, optimal is 3+3=2). Use bottom-up DP where dp[a] = min coins to form a.',
    approach: 'Initialize `dp = Array(amount + 1).fill(Infinity)` with `dp[0] = 0`. For each `a` from 1 to `amount`, for each `c` in `coins`, if `a >= c`, set `dp[a] = Math.min(dp[a], 1 + dp[a - c])`.',
    complexity: 'Time: O(amount × N) | Space: O(amount)',
    solutionCode: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (a >= c) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`
  },

  // ================= TECHNICAL =================
  {
    id: 'q-tech-1',
    category: 'technical',
    type: 'mcq',
    topic: 'DBMS & SQL',
    difficulty: 'Easy',
    question: 'Which SQL clause is used to filter aggregated groups AFTER a GROUP BY operation has been performed?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
    correctIndex: 1,
    explanation: 'WHERE filters individual rows before grouping; HAVING filters groups created by GROUP BY using aggregate conditions like COUNT(*) > 5.'
  },
  {
    id: 'q-tech-2',
    category: 'technical',
    type: 'mcq',
    topic: 'Operating Systems',
    difficulty: 'Medium',
    question: 'Which of the following memory areas is NOT shared among threads belonging to the same process?',
    options: ['Code (Text) segment', 'Heap memory', 'Global variables (Data)', 'Call Stack & CPU Registers'],
    correctIndex: 3,
    explanation: 'Threads of a process share Code, Data, Heap, and open file descriptors, while each thread has its own private Call Stack and CPU Register state.'
  },
  {
    id: 'q-tech-3',
    category: 'technical',
    type: 'mcq',
    topic: 'Computer Networks',
    difficulty: 'Easy',
    question: 'Which HTTP status code specifically indicates that a client is authenticated, yet lacks permission to access the requested resource?',
    options: ['400 Bad Request', '401 Unauthorized', '403 Forbidden', '404 Not Found'],
    correctIndex: 2,
    explanation: '401 Unauthorized means authentication is missing or invalid; 403 Forbidden means the server knows who you are, but you do not have authorization/permission.'
  },
  {
    id: 'q-tech-4',
    category: 'technical',
    type: 'mcq',
    topic: 'DBMS Normalization',
    difficulty: 'Medium',
    question: 'A relation in 2NF is guaranteed to be in 3NF if and only if it contains no:',
    options: ['Multi-valued attributes', 'Partial dependencies', 'Transitive dependencies of non-prime attributes on candidate keys', 'Foreign keys'],
    correctIndex: 2,
    explanation: '2NF removes partial dependencies. 3NF additionally eliminates transitive dependencies where a non-prime attribute determines another non-prime attribute.'
  },
  {
    id: 'q-tech-5',
    category: 'technical',
    type: 'mcq',
    topic: 'OOPs',
    difficulty: 'Medium',
    question: 'How does C++ / Java achieve Runtime Polymorphism (dynamic method dispatch)?',
    options: [
      'Function Overloading',
      'Operator Overloading',
      'Method Overriding resolved via virtual method tables (vtable)',
      'Inline functions'
    ],
    correctIndex: 2,
    explanation: 'Overriding with a parent reference pointing to a child instance is resolved at runtime using virtual method dispatch (vtable/vptr).'
  },
  {
    id: 'q-tech-6',
    category: 'technical',
    type: 'mcq',
    topic: 'Operating Systems',
    difficulty: 'Hard',
    question: 'Which page replacement algorithm suffers from Belady’s Anomaly (where adding more RAM frames can actually increase page faults)?',
    options: ['LRU (Least Recently Used)', 'Optimal Page Replacement', 'FIFO (First-In, First-Out)', 'LFU'],
    correctIndex: 2,
    explanation: 'FIFO is not a stack algorithm and exhibits Belady’s Anomaly on specific reference strings. LRU and Optimal are stack algorithms and never suffer from it.'
  },

  // ================= HR INTERVIEW =================
  {
    id: 'q-hr-1',
    category: 'hr',
    type: 'mcq',
    topic: 'STAR Framework',
    difficulty: 'Easy',
    question: 'In a 90-second behavioral STAR answer, which component should take up the largest share (~50-55%) of your response?',
    options: [
      'Situation — lengthy background context',
      'Task — listing what the whole team was asked to do',
      'Action — specific technical and leadership steps YOU took',
      'Greeting — thanking the interviewer'
    ],
    correctIndex: 2,
    explanation: 'Interviewers evaluate your personal ownership and decision-making in the Action section. Keep Situation/Task brief and close with measurable Results.'
  },
  {
    id: 'q-hr-2',
    category: 'hr',
    type: 'mcq',
    topic: 'Weakness Question',
    difficulty: 'Medium',
    question: 'What is the strongest way to answer "What is your biggest weakness?" in an HR interview?',
    options: [
      '"I have no weaknesses; I always deliver 100%."',
      '"I am a perfectionist and work way too hard."',
      'Share a real, non-critical skill gap and explain the concrete process/steps you are using to improve it',
      'Mention a core requirement of the job, like "I dislike coding or teamwork."'
    ],
    correctIndex: 2,
    explanation: 'Self-awareness plus an actionable improvement system proves maturity. Cliché humble-brags ("perfectionist") or disqualifying flaws hurt credibility.'
  },
  {
    id: 'q-hr-3',
    category: 'hr',
    type: 'mcq',
    topic: 'Conflict Resolution',
    difficulty: 'Medium',
    question: 'A teammate disagrees strongly with your database schema design 3 days before a major project demo. What is the best HR-aligned response?',
    options: [
      'Escalate immediately to your manager/professor to force your design',
      'Quietly rewrite their code overnight without telling them',
      'Listen to their trade-offs, compare both designs against demo latency/requirements objectively, and agree on the simplest workable path',
      'Abandon the project and work solo'
    ],
    correctIndex: 2,
    explanation: 'Tech HR panels look for ego-free collaboration, active listening, data-backed evaluation, and bias toward shipping.'
  },
  {
    id: 'q-hr-4',
    category: 'hr',
    type: 'mcq',
    topic: 'Closing Questions',
    difficulty: 'Easy',
    question: 'At the end of the interview, the hiring manager asks: "Do you have any questions for me?" What should you do?',
    options: [
      'Say "No, everything is clear" to save their time',
      'Ask thoughtful questions about the team’s engineering challenges, onboarding, or 90-day expectations',
      'Immediately ask how many paid holidays you get per year',
      'Ask what score you got in the interview'
    ],
    correctIndex: 1,
    explanation: 'Asking curious, role-relevant questions shows genuine motivation, ownership, and preparation.'
  }
];
