// Dev-only fixtures for NEXT_PUBLIC_USE_MOCKS=true. Mirrors the server seed (verified reference data).
// The real app never imports this: it only loads through src/mocks.

export interface MockProblemDetail {
  _id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
  companies: string[];
  examples: { input: string; output: string; explanation?: string }[];
  testCases: { input: string; expectedOutput: string; isHidden: boolean }[];
  hints: string[];
  starterCode: { javascript: string; python: string; java: string; cpp: string };
  hiddenTestCount: number;
}

export const MOCK_PROBLEM_DETAILS: MockProblemDetail[] = [
  {
    _id: "mock-two-sum",
    title: "Two Sum",
    slug: "two-sum",
    description:
      "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`.\n\nExactly one valid pair exists, and you may not use the same element twice. Print the smaller index first.\n\nConstraints:\n- 2 <= nums.length <= 10^4\n- -10^9 <= nums[i], target <= 10^9\n- Exactly one solution exists\n\nInput format (stdin): Line 1: n. Line 2: the n integers. Line 3: target.\nOutput format (stdout): Two indices separated by a space.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "easy",
    tags: ["array", "hashing"],
    companies: ["Google", "Amazon", "Microsoft", "Meta", "Apple"],
    examples: [
      {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "0 1",
        explanation: "nums[0] + nums[1] = 2 + 7 = 9, so we return 0 and 1.",
      },
      {
        input: "nums = [3, 2, 4], target = 6",
        output: "1 2",
        explanation: "nums[1] + nums[2] = 2 + 4 = 6.",
      },
    ],
    testCases: [
      {
        input: "4\n2 7 11 15\n9\n",
        expectedOutput: "0 1\n",
        isHidden: false,
      },
      {
        input: "3\n3 2 4\n6\n",
        expectedOutput: "1 2\n",
        isHidden: false,
      },
      {
        input: "2\n3 3\n6\n",
        expectedOutput: "0 1\n",
        isHidden: false,
      },
    ],
    hints: [
      "A brute force checks every pair in O(n^2). Can you do it in one pass?",
      "For each number x, you need target - x. How can you look it up in O(1)?",
    ],
    starterCode: {
      javascript:
        'function solve(nums, target) {\n  // Write your solution here\n  return [0, 0];\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst nums = (lines[1] || "").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst target = Number(lines[2]);\nconst result = solve(nums, target);\nconsole.log(result.join(" "));\n',
      python:
        'import sys\n\n\ndef solve(nums, target):\n    # Write your solution here\n    return [0, 0]\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\ntarget = int(lines[2])\nresult = solve(nums, target)\nprint(*result)\n',
      java: 'import java.util.*;\n\npublic class Main {\n    static int[] solve(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{0, 0};\n    }\n\n    // --- input handling: you don\'t need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        int[] result = solve(nums, target);\n        System.out.println(result[0] + " " + result[1]);\n    }\n}\n',
      cpp: '#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums, int target) {\n    // Write your solution here\n    return {0, 0};\n}\n\n// --- input handling: you don\'t need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    int target;\n    cin >> target;\n    auto result = solve(nums, target);\n    cout << result[0] << " " << result[1] << endl;\n    return 0;\n}\n',
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-valid-parentheses",
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    description:
      "Given a string `s` containing only the characters `(`, `)`, `{`, `}`, `[` and `]`, determine whether the input is valid.\n\nA string is valid when every open bracket is closed by the same type of bracket, and in the correct order.\n\nConstraints:\n- 1 <= s.length <= 10^4\n- s consists only of ()[]{}\n\nInput format (stdin): A single line containing the string.\nOutput format (stdout): `true` or `false`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "easy",
    tags: ["stack", "string"],
    companies: ["Amazon", "Google", "Meta", "Microsoft", "Bloomberg"],
    examples: [
      {
        input: 's = "()"',
        output: "true",
        explanation: "Every bracket is closed in the right order.",
      },
      {
        input: 's = "()[]{}"',
        output: "true",
        explanation: "Each pair is opened and closed correctly.",
      },
    ],
    testCases: [
      {
        input: "()\n",
        expectedOutput: "true\n",
        isHidden: false,
      },
      {
        input: "()[]{}\n",
        expectedOutput: "true\n",
        isHidden: false,
      },
      {
        input: "(]\n",
        expectedOutput: "false\n",
        isHidden: false,
      },
    ],
    hints: [
      "The most recently opened bracket must be the first one closed.",
      "Which data structure gives you last-in, first-out?",
    ],
    starterCode: {
      javascript:
        'function solve(s) {\n  // Write your solution here\n  return false;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst s = (lines[0] || "").replace(/\\r$/, "");\nconst result = solve(s);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(s):\n    # Write your solution here\n    return False\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\ns = lines[0].rstrip("\\r")\nresult = solve(s)\nprint(str(result).lower())\n',
      java: 'import java.util.*;\n\npublic class Main {\n    static boolean solve(String s) {\n        // Write your solution here\n        return false;\n    }\n\n    // --- input handling: you don\'t need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : "";\n        boolean result = solve(s);\n        System.out.println(result);\n    }\n}\n',
      cpp: '#include <bits/stdc++.h>\nusing namespace std;\n\nbool solve(const string& s) {\n    // Write your solution here\n    return false;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nint main() {\n    string s;\n    getline(cin, s);\n    if (!s.empty() && s.back() == \'\\r\') s.pop_back();\n    auto result = solve(s);\n    cout << (result ? "true" : "false") << endl;\n    return 0;\n}\n',
    },
    hiddenTestCount: 4,
  },
  {
    _id: "mock-best-time-to-buy-and-sell-stock",
    title: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    description:
      "`prices[i]` is the price of a stock on day `i`. Choose one day to buy and a later day to sell to maximise profit.\n\nReturn the maximum profit, or `0` if no profit is possible.\n\nConstraints:\n- 1 <= prices.length <= 10^5\n- 0 <= prices[i] <= 10^4\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "easy",
    tags: ["array", "greedy"],
    companies: ["Amazon", "Meta", "Goldman Sachs", "Bloomberg"],
    examples: [
      {
        input: "nums = [7, 1, 5, 3, 6, 4]",
        output: "5",
        explanation: "Buy at 1, sell at 6: profit 5.",
      },
      {
        input: "nums = [7, 6, 4, 3, 1]",
        output: "0",
        explanation: "Prices only fall, so the best profit is 0.",
      },
    ],
    testCases: [
      {
        input: "6\n7 1 5 3 6 4\n",
        expectedOutput: "5\n",
        isHidden: false,
      },
      {
        input: "5\n7 6 4 3 1\n",
        expectedOutput: "0\n",
        isHidden: false,
      },
      {
        input: "3\n2 4 1\n",
        expectedOutput: "2\n",
        isHidden: false,
      },
    ],
    hints: [
      "Track the cheapest price seen so far.",
      "At each day, the best sale is price - cheapest_so_far.",
    ],
    starterCode: {
      javascript:
        'function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst nums = (lines[1] || "").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n',
      java: "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n",
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-maximum-subarray",
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    description:
      "Given an integer array `nums`, find the contiguous subarray with the largest sum and return that sum.\n\nConstraints:\n- 1 <= nums.length <= 10^5\n- -10^4 <= nums[i] <= 10^4\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "medium",
    tags: ["array", "dynamic-programming"],
    companies: ["Amazon", "Microsoft", "Apple", "LinkedIn"],
    examples: [
      {
        input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        output: "6",
        explanation: "The subarray [4, -1, 2, 1] has the largest sum, 6.",
      },
      {
        input: "nums = [1]",
        output: "1",
        explanation: "A single element is its own best subarray.",
      },
    ],
    testCases: [
      {
        input: "9\n-2 1 -3 4 -1 2 1 -5 4\n",
        expectedOutput: "6\n",
        isHidden: false,
      },
      {
        input: "1\n1\n",
        expectedOutput: "1\n",
        isHidden: false,
      },
      {
        input: "5\n5 4 -1 7 8\n",
        expectedOutput: "23\n",
        isHidden: false,
      },
    ],
    hints: [
      "Decide at each element: extend the previous subarray or start fresh.",
      "Keep the best sum ending at the current index.",
    ],
    starterCode: {
      javascript:
        'function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst nums = (lines[1] || "").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n',
      java: "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n",
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-binary-search",
    title: "Binary Search",
    slug: "binary-search",
    description:
      "Given an array `nums` sorted in ascending order and an integer `target`, return the index of `target` in `nums`, or `-1` if it is not present.\n\nYour solution must run in O(log n) time.\n\nConstraints:\n- 1 <= nums.length <= 10^4\n- All values in nums are distinct and sorted ascending\n\nInput format (stdin): Line 1: n. Line 2: the n integers. Line 3: target.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "easy",
    tags: ["binary-search", "array"],
    companies: ["Microsoft", "Amazon", "Adobe"],
    examples: [
      {
        input: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
        output: "4",
        explanation: "9 exists at index 4.",
      },
      {
        input: "nums = [-1, 0, 3, 5, 9, 12], target = 2",
        output: "-1",
        explanation: "2 is not in the array, so the answer is -1.",
      },
    ],
    testCases: [
      {
        input: "6\n-1 0 3 5 9 12\n9\n",
        expectedOutput: "4\n",
        isHidden: false,
      },
      {
        input: "6\n-1 0 3 5 9 12\n2\n",
        expectedOutput: "-1\n",
        isHidden: false,
      },
      {
        input: "1\n5\n5\n",
        expectedOutput: "0\n",
        isHidden: false,
      },
    ],
    hints: [
      "Compare the target with the middle element and discard half the array.",
      "Watch your loop condition: lo <= hi.",
    ],
    starterCode: {
      javascript:
        'function solve(nums, target) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst nums = (lines[1] || "").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst target = Number(lines[2]);\nconst result = solve(nums, target);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(nums, target):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\ntarget = int(lines[2])\nresult = solve(nums, target)\nprint(result)\n',
      java: "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums, int target) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        int result = solve(nums, target);\n        System.out.println(result);\n    }\n}\n",
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums, int target) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    int target;\n    cin >> target;\n    auto result = solve(nums, target);\n    cout << result << endl;\n    return 0;\n}\n",
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-climbing-stairs",
    title: "Climbing Stairs",
    slug: "climbing-stairs",
    description:
      "You are climbing a staircase with `n` steps. Each move you can climb 1 or 2 steps.\n\nReturn the number of distinct ways to reach the top.\n\nConstraints:\n- 1 <= n <= 45\n\nInput format (stdin): A single integer n.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "easy",
    tags: ["dynamic-programming", "math"],
    companies: ["Amazon", "Adobe", "Apple"],
    examples: [
      {
        input: "n = 2",
        output: "2",
        explanation: "Two ways: 1+1 or 2.",
      },
      {
        input: "n = 3",
        output: "3",
        explanation: "Three ways: 1+1+1, 1+2, 2+1.",
      },
    ],
    testCases: [
      {
        input: "2\n",
        expectedOutput: "2\n",
        isHidden: false,
      },
      {
        input: "3\n",
        expectedOutput: "3\n",
        isHidden: false,
      },
      {
        input: "1\n",
        expectedOutput: "1\n",
        isHidden: false,
      },
    ],
    hints: ["To reach step n you came from step n-1 or n-2.", "That is the Fibonacci recurrence."],
    starterCode: {
      javascript:
        'function solve(n) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst n = Number(lines[0]);\nconst result = solve(n);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(n):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nn = int(lines[0])\nresult = solve(n)\nprint(result)\n',
      java: "import java.util.*;\n\npublic class Main {\n    static int solve(int n) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int result = solve(n);\n        System.out.println(result);\n    }\n}\n",
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(int n) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    auto result = solve(n);\n    cout << result << endl;\n    return 0;\n}\n",
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-contains-duplicate",
    title: "Contains Duplicate",
    slug: "contains-duplicate",
    description:
      "Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every element is distinct.\n\nConstraints:\n- 1 <= nums.length <= 10^5\n- -10^9 <= nums[i] <= 10^9\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): `true` or `false`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "easy",
    tags: ["array", "hashing", "sorting"],
    companies: ["Apple", "Amazon", "Microsoft"],
    examples: [
      {
        input: "nums = [1, 2, 3, 1]",
        output: "true",
        explanation: "1 appears twice.",
      },
      {
        input: "nums = [1, 2, 3, 4]",
        output: "false",
        explanation: "All elements are distinct.",
      },
    ],
    testCases: [
      {
        input: "4\n1 2 3 1\n",
        expectedOutput: "true\n",
        isHidden: false,
      },
      {
        input: "4\n1 2 3 4\n",
        expectedOutput: "false\n",
        isHidden: false,
      },
      {
        input: "10\n1 1 1 3 3 4 3 2 4 2\n",
        expectedOutput: "true\n",
        isHidden: false,
      },
    ],
    hints: ["Remembering what you have already seen makes this a single pass."],
    starterCode: {
      javascript:
        'function solve(nums) {\n  // Write your solution here\n  return false;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst nums = (lines[1] || "").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return False\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(str(result).lower())\n',
      java: "import java.util.*;\n\npublic class Main {\n    static boolean solve(int[] nums) {\n        // Write your solution here\n        return false;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        boolean result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      cpp: '#include <bits/stdc++.h>\nusing namespace std;\n\nbool solve(vector<int>& nums) {\n    // Write your solution here\n    return false;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << (result ? "true" : "false") << endl;\n    return 0;\n}\n',
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-longest-substring-without-repeating-characters",
    title: "Longest Substring Without Repeating Characters",
    slug: "longest-substring-without-repeating-characters",
    description:
      "Given a string `s`, return the length of the longest substring that contains no repeating characters.\n\nConstraints:\n- 1 <= s.length <= 5 * 10^4\n- s consists of English letters, digits, symbols and spaces\n\nInput format (stdin): A single line containing the string.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "medium",
    tags: ["string", "sliding-window", "hashing"],
    companies: ["Amazon", "Google", "Meta", "Adobe", "Bloomberg"],
    examples: [
      {
        input: 's = "abcabcbb"',
        output: "3",
        explanation: 'The answer is "abc", with length 3.',
      },
      {
        input: 's = "bbbbb"',
        output: "1",
        explanation: 'The answer is "b", with length 1.',
      },
    ],
    testCases: [
      {
        input: "abcabcbb\n",
        expectedOutput: "3\n",
        isHidden: false,
      },
      {
        input: "bbbbb\n",
        expectedOutput: "1\n",
        isHidden: false,
      },
      {
        input: "pwwkew\n",
        expectedOutput: "3\n",
        isHidden: false,
      },
    ],
    hints: [
      "Maintain a window [start, i] that has no duplicates.",
      "When you see a repeat, move start just past its previous position.",
    ],
    starterCode: {
      javascript:
        'function solve(s) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst s = (lines[0] || "").replace(/\\r$/, "");\nconst result = solve(s);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(s):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\ns = lines[0].rstrip("\\r")\nresult = solve(s)\nprint(result)\n',
      java: 'import java.util.*;\n\npublic class Main {\n    static int solve(String s) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don\'t need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : "";\n        int result = solve(s);\n        System.out.println(result);\n    }\n}\n',
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(const string& s) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    string s;\n    getline(cin, s);\n    if (!s.empty() && s.back() == '\\r') s.pop_back();\n    auto result = solve(s);\n    cout << result << endl;\n    return 0;\n}\n",
    },
    hiddenTestCount: 4,
  },
  {
    _id: "mock-trapping-rain-water",
    title: "Trapping Rain Water",
    slug: "trapping-rain-water",
    description:
      "Given `n` non-negative integers representing an elevation map where each bar has width 1, compute how much water it can trap after raining.\n\nConstraints:\n- 1 <= n <= 2 * 10^4\n- 0 <= height[i] <= 10^5\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "hard",
    tags: ["two-pointers", "array", "stack"],
    companies: ["Amazon", "Google", "Meta", "Goldman Sachs", "Microsoft"],
    examples: [
      {
        input: "nums = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
        output: "6",
        explanation: "6 units of water are trapped between the bars.",
      },
      {
        input: "nums = [4, 2, 0, 3, 2, 5]",
        output: "9",
        explanation: "9 units of water are trapped.",
      },
    ],
    testCases: [
      {
        input: "12\n0 1 0 2 1 0 1 3 2 1 2 1\n",
        expectedOutput: "6\n",
        isHidden: false,
      },
      {
        input: "6\n4 2 0 3 2 5\n",
        expectedOutput: "9\n",
        isHidden: false,
      },
      {
        input: "1\n1\n",
        expectedOutput: "0\n",
        isHidden: false,
      },
    ],
    hints: [
      "Water above a bar = min(maxLeft, maxRight) - height.",
      "Two pointers can track the left and right maxima without extra arrays.",
    ],
    starterCode: {
      javascript:
        'function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst nums = (lines[1] || "").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n',
      java: "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n",
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-house-robber",
    title: "House Robber",
    slug: "house-robber",
    description:
      "You are planning to rob houses along a street. Each house holds `nums[i]` money, but robbing two adjacent houses triggers the alarm.\n\nReturn the maximum amount you can rob without alerting the police.\n\nConstraints:\n- 1 <= nums.length <= 100\n- 0 <= nums[i] <= 400\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "medium",
    tags: ["dynamic-programming", "array"],
    companies: ["Amazon", "Microsoft", "Cisco"],
    examples: [
      {
        input: "nums = [1, 2, 3, 1]",
        output: "4",
        explanation: "Rob houses 1 and 3: 1 + 3 = 4.",
      },
      {
        input: "nums = [2, 7, 9, 3, 1]",
        output: "12",
        explanation: "Rob houses 1, 3 and 5: 2 + 9 + 1 = 12.",
      },
    ],
    testCases: [
      {
        input: "4\n1 2 3 1\n",
        expectedOutput: "4\n",
        isHidden: false,
      },
      {
        input: "5\n2 7 9 3 1\n",
        expectedOutput: "12\n",
        isHidden: false,
      },
      {
        input: "1\n5\n",
        expectedOutput: "5\n",
        isHidden: false,
      },
    ],
    hints: [
      "For each house: take it (plus best from two houses back) or skip it.",
      "You only need the previous two results.",
    ],
    starterCode: {
      javascript:
        'function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst nums = (lines[1] || "").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n',
      java: "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n",
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-valid-palindrome",
    title: "Valid Palindrome",
    slug: "valid-palindrome",
    description:
      "A phrase is a palindrome if, after lower-casing it and removing every non-alphanumeric character, it reads the same forwards and backwards.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.\n\nConstraints:\n- 1 <= s.length <= 2 * 10^5\n- s consists of printable ASCII characters\n\nInput format (stdin): A single line containing the string.\nOutput format (stdout): `true` or `false`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "easy",
    tags: ["two-pointers", "string"],
    companies: ["Meta", "Microsoft", "Amazon"],
    examples: [
      {
        input: 's = "A man, a plan, a canal: Panama"',
        output: "true",
        explanation: 'After cleaning: "amanaplanacanalpanama" reads the same both ways.',
      },
      {
        input: 's = "race a car"',
        output: "false",
        explanation: '"raceacar" is not a palindrome.',
      },
    ],
    testCases: [
      {
        input: "A man, a plan, a canal: Panama\n",
        expectedOutput: "true\n",
        isHidden: false,
      },
      {
        input: "race a car\n",
        expectedOutput: "false\n",
        isHidden: false,
      },
      {
        input: " \n",
        expectedOutput: "true\n",
        isHidden: false,
      },
    ],
    hints: [
      "Use two pointers that skip non-alphanumeric characters.",
      "Compare characters case-insensitively.",
    ],
    starterCode: {
      javascript:
        'function solve(s) {\n  // Write your solution here\n  return false;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst s = (lines[0] || "").replace(/\\r$/, "");\nconst result = solve(s);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(s):\n    # Write your solution here\n    return False\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\ns = lines[0].rstrip("\\r")\nresult = solve(s)\nprint(str(result).lower())\n',
      java: 'import java.util.*;\n\npublic class Main {\n    static boolean solve(String s) {\n        // Write your solution here\n        return false;\n    }\n\n    // --- input handling: you don\'t need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : "";\n        boolean result = solve(s);\n        System.out.println(result);\n    }\n}\n',
      cpp: '#include <bits/stdc++.h>\nusing namespace std;\n\nbool solve(const string& s) {\n    // Write your solution here\n    return false;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nint main() {\n    string s;\n    getline(cin, s);\n    if (!s.empty() && s.back() == \'\\r\') s.pop_back();\n    auto result = solve(s);\n    cout << (result ? "true" : "false") << endl;\n    return 0;\n}\n',
    },
    hiddenTestCount: 3,
  },
  {
    _id: "mock-container-with-most-water",
    title: "Container With Most Water",
    slug: "container-with-most-water",
    description:
      "You are given an array `height` of `n` vertical lines, where line `i` has height `height[i]` and sits at x = `i`.\n\nPick two lines that, together with the x-axis, hold the most water, and return that maximum area.\n\nConstraints:\n- 2 <= n <= 10^5\n- 0 <= height[i] <= 10^4\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    difficulty: "medium",
    tags: ["two-pointers", "array", "greedy"],
    companies: ["Amazon", "Google", "Goldman Sachs", "Adobe"],
    examples: [
      {
        input: "nums = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
        output: "49",
        explanation: "Lines 1 and 8 give an area of 7 x 7 = 49.",
      },
      {
        input: "nums = [1, 1]",
        output: "1",
        explanation: "Two lines of height 1 with distance 1: area 1.",
      },
    ],
    testCases: [
      {
        input: "9\n1 8 6 2 5 4 8 3 7\n",
        expectedOutput: "49\n",
        isHidden: false,
      },
      {
        input: "2\n1 1\n",
        expectedOutput: "1\n",
        isHidden: false,
      },
      {
        input: "5\n4 3 2 1 4\n",
        expectedOutput: "16\n",
        isHidden: false,
      },
    ],
    hints: [
      "Area = min(h[l], h[r]) * (r - l).",
      "Move the pointer at the shorter line. Moving the taller one can never help.",
    ],
    starterCode: {
      javascript:
        'function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don\'t need to change anything below ---\nconst lines = require("fs").readFileSync(0, "utf8").split("\\n");\nconst nums = (lines[1] || "").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n',
      python:
        'import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don\'t need to change anything below ---\nlines = sys.stdin.read().split("\\n")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n',
      java: "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n",
    },
    hiddenTestCount: 3,
  },
];
