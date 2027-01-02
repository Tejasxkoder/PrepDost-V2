// Generated from verified reference solutions — expected outputs are computed, not typed by hand.
// Company tags are synced from liquidslr/leetcode-company-wise-problems (FAANG, WITCH & actively hiring companies).
// Re-seeding is safe: problems are upserted by slug.

export interface SeedProblem {
  title: string
  slug: string
  difficulty: "easy" | "medium" | "hard"
  tags: string[]
  companies: string[]
  description: string
  examples: { input: string; output: string; explanation?: string }[]
  testCases: { input: string; expectedOutput: string; isHidden: boolean }[]
  hints: string[]
  solution: string
  starterCode: { javascript: string; python: string; java: string; cpp: string }
}

export const SEED_PROBLEMS: SeedProblem[] = [
  {
    "title": "Two Sum",
    "slug": "two-sum",
    "difficulty": "easy",
    "tags": [
      "array",
      "hashing"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Wipro",
      "HCL",
      "Tech Mahindra",
      "Cognizant",
      "Accenture",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Atlassian",
      "Oracle",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Qualcomm",
      "Intel",
      "Samsung",
      "SAP",
      "Databricks",
      "Snowflake",
      "DoorDash",
      "Airbnb",
      "ByteDance",
      "TikTok",
      "Intuit",
      "MongoDB",
      "Spotify",
      "Expedia",
      "Booking.com",
      "Roblox",
      "Yahoo",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Barclays",
      "Mastercard",
      "Visa",
      "Citadel",
      "Jane Street",
      "Flipkart",
      "Walmart Labs",
      "PhonePe",
      "Freshworks",
      "Zoho"
    ],
    "description": "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`.\n\nExactly one valid pair exists, and you may not use the same element twice. Print the smaller index first.\n\nConstraints:\n- 2 <= nums.length <= 10^4\n- -10^9 <= nums[i], target <= 10^9\n- Exactly one solution exists\n\nInput format (stdin): Line 1: n. Line 2: the n integers. Line 3: target.\nOutput format (stdout): Two indices separated by a space.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [2, 7, 11, 15], target = 9",
        "output": "0 1",
        "explanation": "nums[0] + nums[1] = 2 + 7 = 9, so we return 0 and 1."
      },
      {
        "input": "nums = [3, 2, 4], target = 6",
        "output": "1 2",
        "explanation": "nums[1] + nums[2] = 2 + 4 = 6."
      }
    ],
    "testCases": [
      {
        "input": "4\n2 7 11 15\n9\n",
        "expectedOutput": "0 1\n",
        "isHidden": false
      },
      {
        "input": "3\n3 2 4\n6\n",
        "expectedOutput": "1 2\n",
        "isHidden": false
      },
      {
        "input": "2\n3 3\n6\n",
        "expectedOutput": "0 1\n",
        "isHidden": false
      },
      {
        "input": "6\n0 -11 5 21 -17 -16\n-17\n",
        "expectedOutput": "0 4\n",
        "isHidden": true
      },
      {
        "input": "9\n3 17 -17 12 -7 -18 -15 7 6\n29\n",
        "expectedOutput": "1 3\n",
        "isHidden": true
      },
      {
        "input": "4\n-3 4 3 90\n0\n",
        "expectedOutput": "0 2\n",
        "isHidden": true
      }
    ],
    "hints": [
      "A brute force checks every pair in O(n^2). Can you do it in one pass?",
      "For each number x, you need target - x. How can you look it up in O(1)?"
    ],
    "solution": "Single pass with a hash map from value to index. For each x, check whether target - x was seen; otherwise store x. Time O(n), space O(n).",
    "starterCode": {
      "javascript": "function solve(nums, target) {\n  // Write your solution here\n  return [0, 0];\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst nums = (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst target = Number(lines[2]);\nconst result = solve(nums, target);\nconsole.log(result.join(\" \"));\n",
      "python": "import sys\n\n\ndef solve(nums, target):\n    # Write your solution here\n    return [0, 0]\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\ntarget = int(lines[2])\nresult = solve(nums, target)\nprint(*result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int[] solve(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{0, 0};\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        int[] result = solve(nums, target);\n        System.out.println(result[0] + \" \" + result[1]);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums, int target) {\n    // Write your solution here\n    return {0, 0};\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    int target;\n    cin >> target;\n    auto result = solve(nums, target);\n    cout << result[0] << \" \" << result[1] << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Valid Parentheses",
    "slug": "valid-parentheses",
    "difficulty": "easy",
    "tags": [
      "stack",
      "string"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Wipro",
      "HCL",
      "Cognizant",
      "Accenture",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Qualcomm",
      "Intel",
      "SAP",
      "ServiceNow",
      "Airbnb",
      "TikTok",
      "Intuit",
      "Spotify",
      "Expedia",
      "Roblox",
      "Yahoo",
      "Goldman Sachs",
      "PayPal",
      "Barclays",
      "Mastercard",
      "Visa",
      "DE Shaw",
      "Jane Street",
      "Two Sigma",
      "Flipkart",
      "Walmart Labs",
      "PhonePe",
      "Freshworks",
      "Zoho"
    ],
    "description": "Given a string `s` containing only the characters `(`, `)`, `{`, `}`, `[` and `]`, determine whether the input is valid.\n\nA string is valid when every open bracket is closed by the same type of bracket, and in the correct order.\n\nConstraints:\n- 1 <= s.length <= 10^4\n- s consists only of ()[]{}\n\nInput format (stdin): A single line containing the string.\nOutput format (stdout): `true` or `false`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "s = \"()\"",
        "output": "true",
        "explanation": "Every bracket is closed in the right order."
      },
      {
        "input": "s = \"()[]{}\"",
        "output": "true",
        "explanation": "Each pair is opened and closed correctly."
      }
    ],
    "testCases": [
      {
        "input": "()\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "()[]{}\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "(]\n",
        "expectedOutput": "false\n",
        "isHidden": false
      },
      {
        "input": "([{}])\n",
        "expectedOutput": "true\n",
        "isHidden": true
      },
      {
        "input": "((\n",
        "expectedOutput": "false\n",
        "isHidden": true
      },
      {
        "input": "{[(])}\n",
        "expectedOutput": "false\n",
        "isHidden": true
      },
      {
        "input": "]\n",
        "expectedOutput": "false\n",
        "isHidden": true
      }
    ],
    "hints": [
      "The most recently opened bracket must be the first one closed.",
      "Which data structure gives you last-in, first-out?"
    ],
    "solution": "Push opening brackets on a stack; on a closing bracket, the stack top must be its match. The string is valid when the stack ends empty. O(n).",
    "starterCode": {
      "javascript": "function solve(s) {\n  // Write your solution here\n  return false;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst s = (lines[0] || \"\").replace(/\\r$/, \"\");\nconst result = solve(s);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(s):\n    # Write your solution here\n    return False\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\ns = lines[0].rstrip(\"\\r\")\nresult = solve(s)\nprint(str(result).lower())\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static boolean solve(String s) {\n        // Write your solution here\n        return false;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        boolean result = solve(s);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nbool solve(const string& s) {\n    // Write your solution here\n    return false;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    string s;\n    getline(cin, s);\n    if (!s.empty() && s.back() == '\\r') s.pop_back();\n    auto result = solve(s);\n    cout << (result ? \"true\" : \"false\") << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Best Time to Buy and Sell Stock",
    "slug": "best-time-to-buy-and-sell-stock",
    "difficulty": "easy",
    "tags": [
      "array",
      "greedy"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Wipro",
      "HCL",
      "Cognizant",
      "Accenture",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Atlassian",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "Bloomberg",
      "Cisco",
      "SAP",
      "ByteDance",
      "TikTok",
      "Expedia",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Deutsche Bank",
      "Mastercard",
      "Visa",
      "Coinbase",
      "Robinhood",
      "DE Shaw",
      "Citadel",
      "Flipkart",
      "Walmart Labs",
      "Swiggy",
      "Paytm",
      "Myntra",
      "Groww",
      "Zoho"
    ],
    "description": "`prices[i]` is the price of a stock on day `i`. Choose one day to buy and a later day to sell to maximise profit.\n\nReturn the maximum profit, or `0` if no profit is possible.\n\nConstraints:\n- 1 <= prices.length <= 10^5\n- 0 <= prices[i] <= 10^4\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [7, 1, 5, 3, 6, 4]",
        "output": "5",
        "explanation": "Buy at 1, sell at 6: profit 5."
      },
      {
        "input": "nums = [7, 6, 4, 3, 1]",
        "output": "0",
        "explanation": "Prices only fall, so the best profit is 0."
      }
    ],
    "testCases": [
      {
        "input": "6\n7 1 5 3 6 4\n",
        "expectedOutput": "5\n",
        "isHidden": false
      },
      {
        "input": "5\n7 6 4 3 1\n",
        "expectedOutput": "0\n",
        "isHidden": false
      },
      {
        "input": "3\n2 4 1\n",
        "expectedOutput": "2\n",
        "isHidden": false
      },
      {
        "input": "1\n5\n",
        "expectedOutput": "0\n",
        "isHidden": true
      },
      {
        "input": "12\n6 36 28 4 37 8 15 41 41 38 4 37\n",
        "expectedOutput": "37\n",
        "isHidden": true
      },
      {
        "input": "7\n1 2 3 4 5 0 10\n",
        "expectedOutput": "10\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Track the cheapest price seen so far.",
      "At each day, the best sale is price - cheapest_so_far."
    ],
    "solution": "One pass keeping the minimum price so far and the best difference. O(n) time, O(1) space.",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst nums = (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Maximum Subarray",
    "slug": "maximum-subarray",
    "difficulty": "medium",
    "tags": [
      "array",
      "dynamic-programming"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "HCL",
      "Accenture",
      "IBM",
      "Deloitte",
      "Atlassian",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Intel",
      "SAP",
      "ServiceNow",
      "ByteDance",
      "TikTok",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Mastercard",
      "Visa",
      "Citadel",
      "Walmart Labs",
      "Zomato",
      "Swiggy",
      "PhonePe",
      "Meesho",
      "Zoho"
    ],
    "description": "Given an integer array `nums`, find the contiguous subarray with the largest sum and return that sum.\n\nConstraints:\n- 1 <= nums.length <= 10^5\n- -10^4 <= nums[i] <= 10^4\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        "output": "6",
        "explanation": "The subarray [4, -1, 2, 1] has the largest sum, 6."
      },
      {
        "input": "nums = [1]",
        "output": "1",
        "explanation": "A single element is its own best subarray."
      }
    ],
    "testCases": [
      {
        "input": "9\n-2 1 -3 4 -1 2 1 -5 4\n",
        "expectedOutput": "6\n",
        "isHidden": false
      },
      {
        "input": "1\n1\n",
        "expectedOutput": "1\n",
        "isHidden": false
      },
      {
        "input": "5\n5 4 -1 7 8\n",
        "expectedOutput": "23\n",
        "isHidden": false
      },
      {
        "input": "3\n-3 -1 -2\n",
        "expectedOutput": "-1\n",
        "isHidden": true
      },
      {
        "input": "14\n9 3 -8 -2 -8 8 -5 0 4 -5 8 -6 9 0\n",
        "expectedOutput": "13\n",
        "isHidden": true
      },
      {
        "input": "20\n12 0 -2 1 6 -2 12 -3 -4 1 10 12 8 5 9 9 6 4 2 0\n",
        "expectedOutput": "86\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Decide at each element: extend the previous subarray or start fresh.",
      "Keep the best sum ending at the current index."
    ],
    "solution": "Kadane's algorithm: cur = max(x, cur + x); best = max(best, cur). O(n) time, O(1) space.",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst nums = (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Binary Search",
    "slug": "binary-search",
    "difficulty": "easy",
    "tags": [
      "binary-search",
      "array"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Bloomberg"
    ],
    "description": "Given an array `nums` sorted in ascending order and an integer `target`, return the index of `target` in `nums`, or `-1` if it is not present.\n\nYour solution must run in O(log n) time.\n\nConstraints:\n- 1 <= nums.length <= 10^4\n- All values in nums are distinct and sorted ascending\n\nInput format (stdin): Line 1: n. Line 2: the n integers. Line 3: target.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [-1, 0, 3, 5, 9, 12], target = 9",
        "output": "4",
        "explanation": "9 exists at index 4."
      },
      {
        "input": "nums = [-1, 0, 3, 5, 9, 12], target = 2",
        "output": "-1",
        "explanation": "2 is not in the array, so the answer is -1."
      }
    ],
    "testCases": [
      {
        "input": "6\n-1 0 3 5 9 12\n9\n",
        "expectedOutput": "4\n",
        "isHidden": false
      },
      {
        "input": "6\n-1 0 3 5 9 12\n2\n",
        "expectedOutput": "-1\n",
        "isHidden": false
      },
      {
        "input": "1\n5\n5\n",
        "expectedOutput": "0\n",
        "isHidden": false
      },
      {
        "input": "7\n1 3 5 7 9 11 13\n13\n",
        "expectedOutput": "6\n",
        "isHidden": true
      },
      {
        "input": "7\n1 3 5 7 9 11 13\n1\n",
        "expectedOutput": "0\n",
        "isHidden": true
      },
      {
        "input": "4\n2 4 6 8\n7\n",
        "expectedOutput": "-1\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Compare the target with the middle element and discard half the array.",
      "Watch your loop condition: lo <= hi."
    ],
    "solution": "Classic binary search with lo/hi pointers, halving the range each step. O(log n).",
    "starterCode": {
      "javascript": "function solve(nums, target) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst nums = (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst target = Number(lines[2]);\nconst result = solve(nums, target);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(nums, target):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\ntarget = int(lines[2])\nresult = solve(nums, target)\nprint(result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums, int target) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        int result = solve(nums, target);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums, int target) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    int target;\n    cin >> target;\n    auto result = solve(nums, target);\n    cout << result << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Climbing Stairs",
    "slug": "climbing-stairs",
    "difficulty": "easy",
    "tags": [
      "dynamic-programming",
      "math"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Cognizant",
      "Accenture",
      "IBM",
      "Deloitte",
      "Adobe",
      "Oracle",
      "Nvidia",
      "Bloomberg",
      "Qualcomm",
      "TikTok",
      "Intuit",
      "Goldman Sachs",
      "Zoho"
    ],
    "description": "You are climbing a staircase with `n` steps. Each move you can climb 1 or 2 steps.\n\nReturn the number of distinct ways to reach the top.\n\nConstraints:\n- 1 <= n <= 45\n\nInput format (stdin): A single integer n.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "n = 2",
        "output": "2",
        "explanation": "Two ways: 1+1 or 2."
      },
      {
        "input": "n = 3",
        "output": "3",
        "explanation": "Three ways: 1+1+1, 1+2, 2+1."
      }
    ],
    "testCases": [
      {
        "input": "2\n",
        "expectedOutput": "2\n",
        "isHidden": false
      },
      {
        "input": "3\n",
        "expectedOutput": "3\n",
        "isHidden": false
      },
      {
        "input": "1\n",
        "expectedOutput": "1\n",
        "isHidden": false
      },
      {
        "input": "5\n",
        "expectedOutput": "8\n",
        "isHidden": true
      },
      {
        "input": "10\n",
        "expectedOutput": "89\n",
        "isHidden": true
      },
      {
        "input": "45\n",
        "expectedOutput": "1836311903\n",
        "isHidden": true
      }
    ],
    "hints": [
      "To reach step n you came from step n-1 or n-2.",
      "That is the Fibonacci recurrence."
    ],
    "solution": "ways(n) = ways(n-1) + ways(n-2). Keep only the last two values: O(n) time, O(1) space.",
    "starterCode": {
      "javascript": "function solve(n) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst n = Number(lines[0]);\nconst result = solve(n);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(n):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nn = int(lines[0])\nresult = solve(n)\nprint(result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int n) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int result = solve(n);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(int n) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    auto result = solve(n);\n    cout << result << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Contains Duplicate",
    "slug": "contains-duplicate",
    "difficulty": "easy",
    "tags": [
      "array",
      "hashing",
      "sorting"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "Netflix",
      "TCS",
      "Infosys",
      "Accenture",
      "Capgemini",
      "IBM",
      "Nvidia",
      "Bloomberg",
      "SAP",
      "Airbnb",
      "Yahoo",
      "Visa"
    ],
    "description": "Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every element is distinct.\n\nConstraints:\n- 1 <= nums.length <= 10^5\n- -10^9 <= nums[i] <= 10^9\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): `true` or `false`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [1, 2, 3, 1]",
        "output": "true",
        "explanation": "1 appears twice."
      },
      {
        "input": "nums = [1, 2, 3, 4]",
        "output": "false",
        "explanation": "All elements are distinct."
      }
    ],
    "testCases": [
      {
        "input": "4\n1 2 3 1\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "4\n1 2 3 4\n",
        "expectedOutput": "false\n",
        "isHidden": false
      },
      {
        "input": "10\n1 1 1 3 3 4 3 2 4 2\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "1\n7\n",
        "expectedOutput": "false\n",
        "isHidden": true
      },
      {
        "input": "12\n89 99 31 10 73 38 67 63 43 93 57 36\n",
        "expectedOutput": "false\n",
        "isHidden": true
      },
      {
        "input": "3\n5 9 5\n",
        "expectedOutput": "true\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Remembering what you have already seen makes this a single pass."
    ],
    "solution": "Insert into a hash set; if an element is already present, return true. O(n) time, O(n) space.",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return false;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst nums = (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return False\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(str(result).lower())\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static boolean solve(int[] nums) {\n        // Write your solution here\n        return false;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        boolean result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nbool solve(vector<int>& nums) {\n    // Write your solution here\n    return false;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << (result ? \"true\" : \"false\") << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Longest Substring Without Repeating Characters",
    "slug": "longest-substring-without-repeating-characters",
    "difficulty": "medium",
    "tags": [
      "string",
      "sliding-window",
      "hashing"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "Netflix",
      "TCS",
      "Infosys",
      "Wipro",
      "HCL",
      "Cognizant",
      "Accenture",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Atlassian",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Qualcomm",
      "Intel",
      "SAP",
      "ServiceNow",
      "TikTok",
      "Nutanix",
      "Spotify",
      "Twilio",
      "Booking.com",
      "Snap",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Visa",
      "DE Shaw",
      "Walmart Labs",
      "Zomato",
      "Swiggy",
      "Paytm",
      "Myntra",
      "Freshworks",
      "Zoho"
    ],
    "description": "Given a string `s`, return the length of the longest substring that contains no repeating characters.\n\nConstraints:\n- 1 <= s.length <= 5 * 10^4\n- s consists of English letters, digits, symbols and spaces\n\nInput format (stdin): A single line containing the string.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3",
        "explanation": "The answer is \"abc\", with length 3."
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1",
        "explanation": "The answer is \"b\", with length 1."
      }
    ],
    "testCases": [
      {
        "input": "abcabcbb\n",
        "expectedOutput": "3\n",
        "isHidden": false
      },
      {
        "input": "bbbbb\n",
        "expectedOutput": "1\n",
        "isHidden": false
      },
      {
        "input": "pwwkew\n",
        "expectedOutput": "3\n",
        "isHidden": false
      },
      {
        "input": "a\n",
        "expectedOutput": "1\n",
        "isHidden": true
      },
      {
        "input": "dvdf\n",
        "expectedOutput": "3\n",
        "isHidden": true
      },
      {
        "input": "abba\n",
        "expectedOutput": "2\n",
        "isHidden": true
      },
      {
        "input": "tmmzuxt\n",
        "expectedOutput": "5\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Maintain a window [start, i] that has no duplicates.",
      "When you see a repeat, move start just past its previous position."
    ],
    "solution": "Sliding window with a map of last-seen indices. Jump `start` past the earlier duplicate. O(n) time.",
    "starterCode": {
      "javascript": "function solve(s) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst s = (lines[0] || \"\").replace(/\\r$/, \"\");\nconst result = solve(s);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(s):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\ns = lines[0].rstrip(\"\\r\")\nresult = solve(s)\nprint(result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(String s) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        int result = solve(s);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(const string& s) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    string s;\n    getline(cin, s);\n    if (!s.empty() && s.back() == '\\r') s.pop_back();\n    auto result = solve(s);\n    cout << result << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Trapping Rain Water",
    "slug": "trapping-rain-water",
    "difficulty": "hard",
    "tags": [
      "two-pointers",
      "array",
      "stack"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "HCL",
      "Accenture",
      "Capgemini",
      "IBM",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "Bloomberg",
      "Cisco",
      "Qualcomm",
      "Samsung",
      "ServiceNow",
      "Snowflake",
      "Airbnb",
      "ByteDance",
      "TikTok",
      "Intuit",
      "Nutanix",
      "Roblox",
      "Goldman Sachs",
      "PayPal",
      "Visa",
      "DE Shaw",
      "Citadel",
      "IMC",
      "Flipkart",
      "Walmart Labs",
      "Swiggy",
      "PhonePe",
      "Paytm",
      "Zoho"
    ],
    "description": "Given `n` non-negative integers representing an elevation map where each bar has width 1, compute how much water it can trap after raining.\n\nConstraints:\n- 1 <= n <= 2 * 10^4\n- 0 <= height[i] <= 10^5\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
        "output": "6",
        "explanation": "6 units of water are trapped between the bars."
      },
      {
        "input": "nums = [4, 2, 0, 3, 2, 5]",
        "output": "9",
        "explanation": "9 units of water are trapped."
      }
    ],
    "testCases": [
      {
        "input": "12\n0 1 0 2 1 0 1 3 2 1 2 1\n",
        "expectedOutput": "6\n",
        "isHidden": false
      },
      {
        "input": "6\n4 2 0 3 2 5\n",
        "expectedOutput": "9\n",
        "isHidden": false
      },
      {
        "input": "1\n1\n",
        "expectedOutput": "0\n",
        "isHidden": false
      },
      {
        "input": "3\n3 0 3\n",
        "expectedOutput": "3\n",
        "isHidden": true
      },
      {
        "input": "15\n9 1 1 8 6 2 5 2 7 6 0 1 8 9 5\n",
        "expectedOutput": "61\n",
        "isHidden": true
      },
      {
        "input": "5\n5 4 3 2 1\n",
        "expectedOutput": "0\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Water above a bar = min(maxLeft, maxRight) - height.",
      "Two pointers can track the left and right maxima without extra arrays."
    ],
    "solution": "Two pointers moving inward from the lower side, maintaining left/right maxima and accumulating the difference. O(n) time, O(1) space.",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst nums = (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "House Robber",
    "slug": "house-robber",
    "difficulty": "medium",
    "tags": [
      "dynamic-programming",
      "array"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Uber",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Databricks",
      "Airbnb",
      "ByteDance",
      "TikTok",
      "Intuit",
      "Expedia",
      "Goldman Sachs",
      "PayPal",
      "Walmart Labs",
      "Zoho"
    ],
    "description": "You are planning to rob houses along a street. Each house holds `nums[i]` money, but robbing two adjacent houses triggers the alarm.\n\nReturn the maximum amount you can rob without alerting the police.\n\nConstraints:\n- 1 <= nums.length <= 100\n- 0 <= nums[i] <= 400\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [1, 2, 3, 1]",
        "output": "4",
        "explanation": "Rob houses 1 and 3: 1 + 3 = 4."
      },
      {
        "input": "nums = [2, 7, 9, 3, 1]",
        "output": "12",
        "explanation": "Rob houses 1, 3 and 5: 2 + 9 + 1 = 12."
      }
    ],
    "testCases": [
      {
        "input": "4\n1 2 3 1\n",
        "expectedOutput": "4\n",
        "isHidden": false
      },
      {
        "input": "5\n2 7 9 3 1\n",
        "expectedOutput": "12\n",
        "isHidden": false
      },
      {
        "input": "1\n5\n",
        "expectedOutput": "5\n",
        "isHidden": false
      },
      {
        "input": "4\n2 1 1 2\n",
        "expectedOutput": "4\n",
        "isHidden": true
      },
      {
        "input": "12\n21 22 38 31 37 29 4 5 17 30 4 3\n",
        "expectedOutput": "134\n",
        "isHidden": true
      },
      {
        "input": "7\n10 1 1 10 1 1 10\n",
        "expectedOutput": "30\n",
        "isHidden": true
      }
    ],
    "hints": [
      "For each house: take it (plus best from two houses back) or skip it.",
      "You only need the previous two results."
    ],
    "solution": "dp[i] = max(dp[i-1], dp[i-2] + nums[i]) with two rolling variables. O(n) time, O(1) space.",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst nums = (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Valid Palindrome",
    "slug": "valid-palindrome",
    "difficulty": "easy",
    "tags": [
      "two-pointers",
      "string"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "HCL",
      "Cognizant",
      "Accenture",
      "Deloitte",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Bloomberg",
      "Cisco",
      "TikTok",
      "Intuit",
      "Spotify",
      "Visa",
      "Walmart Labs",
      "Zoho"
    ],
    "description": "A phrase is a palindrome if, after lower-casing it and removing every non-alphanumeric character, it reads the same forwards and backwards.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.\n\nConstraints:\n- 1 <= s.length <= 2 * 10^5\n- s consists of printable ASCII characters\n\nInput format (stdin): A single line containing the string.\nOutput format (stdout): `true` or `false`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "s = \"A man, a plan, a canal: Panama\"",
        "output": "true",
        "explanation": "After cleaning: \"amanaplanacanalpanama\" reads the same both ways."
      },
      {
        "input": "s = \"race a car\"",
        "output": "false",
        "explanation": "\"raceacar\" is not a palindrome."
      }
    ],
    "testCases": [
      {
        "input": "A man, a plan, a canal: Panama\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "race a car\n",
        "expectedOutput": "false\n",
        "isHidden": false
      },
      {
        "input": " \n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "No lemon, no melon\n",
        "expectedOutput": "true\n",
        "isHidden": true
      },
      {
        "input": "0P\n",
        "expectedOutput": "false\n",
        "isHidden": true
      },
      {
        "input": "ab_a\n",
        "expectedOutput": "true\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Use two pointers that skip non-alphanumeric characters.",
      "Compare characters case-insensitively."
    ],
    "solution": "Two pointers from both ends, skipping non-alphanumerics and comparing lower-cased characters. O(n) time, O(1) space.",
    "starterCode": {
      "javascript": "function solve(s) {\n  // Write your solution here\n  return false;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst s = (lines[0] || \"\").replace(/\\r$/, \"\");\nconst result = solve(s);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(s):\n    # Write your solution here\n    return False\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\ns = lines[0].rstrip(\"\\r\")\nresult = solve(s)\nprint(str(result).lower())\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static boolean solve(String s) {\n        // Write your solution here\n        return false;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        boolean result = solve(s);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nbool solve(const string& s) {\n    // Write your solution here\n    return false;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    string s;\n    getline(cin, s);\n    if (!s.empty() && s.back() == '\\r') s.pop_back();\n    auto result = solve(s);\n    cout << (result ? \"true\" : \"false\") << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Container With Most Water",
    "slug": "container-with-most-water",
    "difficulty": "medium",
    "tags": [
      "two-pointers",
      "array",
      "greedy"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Accenture",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "Bloomberg",
      "Cisco",
      "Qualcomm",
      "Intel",
      "Samsung",
      "SAP",
      "ServiceNow",
      "ByteDance",
      "TikTok",
      "Expedia",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Visa",
      "Flipkart",
      "Walmart Labs",
      "Myntra",
      "Freshworks",
      "Zoho"
    ],
    "description": "You are given an array `height` of `n` vertical lines, where line `i` has height `height[i]` and sits at x = `i`.\n\nPick two lines that, together with the x-axis, hold the most water, and return that maximum area.\n\nConstraints:\n- 2 <= n <= 10^5\n- 0 <= height[i] <= 10^4\n\nInput format (stdin): Line 1: n (length of the array). Line 2: the n integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
        "output": "49",
        "explanation": "Lines 1 and 8 give an area of 7 x 7 = 49."
      },
      {
        "input": "nums = [1, 1]",
        "output": "1",
        "explanation": "Two lines of height 1 with distance 1: area 1."
      }
    ],
    "testCases": [
      {
        "input": "9\n1 8 6 2 5 4 8 3 7\n",
        "expectedOutput": "49\n",
        "isHidden": false
      },
      {
        "input": "2\n1 1\n",
        "expectedOutput": "1\n",
        "isHidden": false
      },
      {
        "input": "5\n4 3 2 1 4\n",
        "expectedOutput": "16\n",
        "isHidden": false
      },
      {
        "input": "3\n1 2 1\n",
        "expectedOutput": "2\n",
        "isHidden": true
      },
      {
        "input": "14\n24 23 10 21 19 22 27 15 10 23 13 29 22 12\n",
        "expectedOutput": "264\n",
        "isHidden": true
      },
      {
        "input": "7\n2 3 4 5 18 17 6\n",
        "expectedOutput": "17\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Area = min(h[l], h[r]) * (r - l).",
      "Move the pointer at the shorter line. Moving the taller one can never help."
    ],
    "solution": "Two pointers from both ends; always advance the shorter side. O(n) time, O(1) space.",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(\"\\n\");\nconst nums = (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst result = solve(nums);\nconsole.log(String(result));\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().split(\"\\n\")\nnums = list(map(int, lines[1].split())) if len(lines) > 1 else []\nresult = solve(nums)\nprint(result)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int result = solve(nums);\n        System.out.println(result);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto result = solve(nums);\n    cout << result << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Merge Intervals",
    "slug": "merge-intervals",
    "difficulty": "medium",
    "tags": [
      "array",
      "sorting"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "Netflix",
      "TCS",
      "Infosys",
      "Wipro",
      "Accenture",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Atlassian",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "Stripe",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Samsung",
      "SAP",
      "ServiceNow",
      "Databricks",
      "DoorDash",
      "ByteDance",
      "TikTok",
      "Intuit",
      "Nutanix",
      "MongoDB",
      "Expedia",
      "Snap",
      "Pinterest",
      "Roblox",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Barclays",
      "Visa",
      "Citadel",
      "Flipkart",
      "Walmart Labs",
      "Zomato",
      "Swiggy",
      "Razorpay",
      "Zoho"
    ],
    "description": "Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input, sorted by start time.\n\nConstraints:\n- 1 <= intervals.length <= 10^4\n- 0 <= start_i <= end_i <= 10^4\n\nInput format (stdin): Line 1: `n`. Next `n` lines: `start end`.\nOutput format (stdout): Merged intervals, one per line as `start end`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "1 6\n8 10\n15 18",
        "explanation": "Intervals [1,3] and [2,6] overlap and merge into [1,6]."
      },
      {
        "input": "intervals = [[1,4],[4,5]]",
        "output": "1 5",
        "explanation": "Intervals [1,4] and [4,5] touch at 4 and merge into [1,5]."
      }
    ],
    "testCases": [
      {
        "input": "4\n1 3\n2 6\n8 10\n15 18\n",
        "expectedOutput": "1 6\n8 10\n15 18\n",
        "isHidden": false
      },
      {
        "input": "2\n1 4\n4 5\n",
        "expectedOutput": "1 5\n",
        "isHidden": false
      },
      {
        "input": "3\n6 8\n1 9\n2 4\n",
        "expectedOutput": "1 9\n",
        "isHidden": false
      },
      {
        "input": "1\n5 5\n",
        "expectedOutput": "5 5\n",
        "isHidden": true
      },
      {
        "input": "5\n1 4\n0 2\n3 5\n7 9\n8 12\n",
        "expectedOutput": "0 5\n7 12\n",
        "isHidden": true
      },
      {
        "input": "4\n10 12\n1 2\n3 4\n5 6\n",
        "expectedOutput": "1 2\n3 4\n5 6\n10 12\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Sort the intervals by their start value first.",
      "Once sorted, an interval overlaps with the previous merged interval if and only if its start <= previous end."
    ],
    "solution": "Sort intervals by start time, then scan once merging any interval whose start <= current merged end. Time O(n log n), space O(n).",
    "starterCode": {
      "javascript": "function solve(intervals) {\n  // Write your solution here\n  return intervals;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst n = Number(lines[0]);\nconst intervals = [];\nfor (let i = 1; i <= n; i++) intervals.push(lines[i].trim().split(/\\s+/).map(Number));\nconst res = solve(intervals);\nconsole.log(res.map(x => x[0] + \" \" + x[1]).join(\"\\n\"));\n",
      "python": "import sys\n\n\ndef solve(intervals):\n    # Write your solution here\n    return intervals\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nn = int(lines[0])\nintervals = [list(map(int, lines[i].split())) for i in range(1, n + 1)]\nres = solve(intervals)\nfor a, b in res:\n    print(a, b)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int[][] solve(int[][] intervals) {\n        // Write your solution here\n        return intervals;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[][] intervals = new int[n][2];\n        for (int i = 0; i < n; i++) {\n            intervals[i][0] = sc.nextInt();\n            intervals[i][1] = sc.nextInt();\n        }\n        int[][] res = solve(intervals);\n        StringBuilder sb = new StringBuilder();\n        for (int[] iv : res) sb.append(iv[0]).append(\" \").append(iv[1]).append(\"\\n\");\n        System.out.print(sb.toString());\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<vector<int>> solve(vector<vector<int>>& intervals) {\n    // Write your solution here\n    return intervals;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<vector<int>> intervals(n, vector<int>(2));\n    for (int i = 0; i < n; i++) cin >> intervals[i][0] >> intervals[i][1];\n    auto res = solve(intervals);\n    for (auto& iv : res) cout << iv[0] << \" \" << iv[1] << \"\\n\";\n    return 0;\n}\n"
    }
  },
  {
    "title": "Longest Palindromic Substring",
    "slug": "longest-palindromic-substring",
    "difficulty": "medium",
    "tags": [
      "string",
      "dynamic-programming",
      "two-pointers"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "HCL",
      "Cognizant",
      "Accenture",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "SAP",
      "ServiceNow",
      "TikTok",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Visa",
      "Citadel",
      "Flipkart",
      "Walmart Labs",
      "PhonePe",
      "Zoho"
    ],
    "description": "Given a string `s`, return the longest palindromic substring in `s`. If multiple substrings have the maximum length, return the **first** (leftmost) one.\n\nConstraints:\n- 1 <= s.length <= 1000\n- s consists of only digits and English letters.\n\nInput format (stdin): A single line containing `s`.\nOutput format (stdout): The longest palindromic substring.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "s = \"babad\"",
        "output": "bab",
        "explanation": "\"bab\" is the leftmost longest palindrome."
      },
      {
        "input": "s = \"cbbd\"",
        "output": "bb"
      }
    ],
    "testCases": [
      {
        "input": "babad\n",
        "expectedOutput": "bab\n",
        "isHidden": false
      },
      {
        "input": "cbbd\n",
        "expectedOutput": "bb\n",
        "isHidden": false
      },
      {
        "input": "a\n",
        "expectedOutput": "a\n",
        "isHidden": false
      },
      {
        "input": "racecarxyz\n",
        "expectedOutput": "racecar\n",
        "isHidden": true
      },
      {
        "input": "ac\n",
        "expectedOutput": "a\n",
        "isHidden": true
      },
      {
        "input": "abbcccbbbcaaccbababcbcabca\n",
        "expectedOutput": "bbcccbb\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Every palindrome mirrors around its center. There are 2n - 1 possible centers (each character and each gap between characters).",
      "Expand outwards from each center while left and right characters match."
    ],
    "solution": "Expand around all 2n - 1 centers (odd and even lengths), updating the best range only when strictly longer so leftmost ties win. Time O(n^2), space O(1).",
    "starterCode": {
      "javascript": "function solve(s) {\n  // Write your solution here\n  return \"\";\n}\n\n// --- input handling: you don't need to change anything below ---\nconst s = require(\"fs\").readFileSync(0, \"utf8\").trim();\nconsole.log(solve(s));\n",
      "python": "import sys\n\n\ndef solve(s):\n    # Write your solution here\n    return \"\"\n\n\n# --- input handling: you don't need to change anything below ---\ns = sys.stdin.read().strip()\nprint(solve(s))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static String solve(String s) {\n        // Write your solution here\n        return \"\";\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        System.out.println(solve(s));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstring solve(string s) {\n    // Write your solution here\n    return \"\";\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    string s;\n    cin >> s;\n    cout << solve(s) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Longest Consecutive Sequence",
    "slug": "longest-consecutive-sequence",
    "difficulty": "medium",
    "tags": [
      "array",
      "hashing"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Cognizant",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Atlassian",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "TikTok",
      "Goldman Sachs",
      "PayPal",
      "DE Shaw",
      "Arcesium",
      "Walmart Labs",
      "Swiggy",
      "Paytm",
      "Myntra",
      "Zoho"
    ],
    "description": "Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence.\n\nYou must write an algorithm that runs in `O(n)` time.\n\nConstraints:\n- 0 <= nums.length <= 10^5\n- -10^9 <= nums[i] <= 10^9\n\nInput format (stdin): Line 1: `n`. Line 2: `n` space-separated integers (empty if `n = 0`).\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [100, 4, 200, 1, 3, 2]",
        "output": "4",
        "explanation": "The longest consecutive sequence is [1, 2, 3, 4]."
      },
      {
        "input": "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]",
        "output": "9"
      }
    ],
    "testCases": [
      {
        "input": "6\n100 4 200 1 3 2\n",
        "expectedOutput": "4\n",
        "isHidden": false
      },
      {
        "input": "10\n0 3 7 2 5 8 4 6 0 1\n",
        "expectedOutput": "9\n",
        "isHidden": false
      },
      {
        "input": "0\n\n",
        "expectedOutput": "0\n",
        "isHidden": false
      },
      {
        "input": "5\n1 2 0 1 2\n",
        "expectedOutput": "3\n",
        "isHidden": true
      },
      {
        "input": "6\n-3 -2 -1 0 5 6\n",
        "expectedOutput": "4\n",
        "isHidden": true
      },
      {
        "input": "1\n42\n",
        "expectedOutput": "1\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Put all numbers into a HashSet for O(1) lookups.",
      "Only start counting a streak from numbers `x` where `x - 1` is NOT in the set."
    ],
    "solution": "Insert all elements into a HashSet. For each element that has no predecessor (x - 1 not in set), count forward while x + 1 exists. Time O(n), space O(n).",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(/\\r?\\n/);\nconst n = Number(lines[0]);\nconst nums = n > 0 && (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconsole.log(solve(nums));\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().splitlines()\nn = int(lines[0])\nnums = list(map(int, lines[1].split())) if n > 0 and len(lines) > 1 else []\nprint(solve(nums))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        System.out.println(solve(nums));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    cout << solve(nums) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "3Sum",
    "slug": "3sum",
    "difficulty": "medium",
    "tags": [
      "array",
      "two-pointers",
      "sorting"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Cognizant",
      "Accenture",
      "IBM",
      "Deloitte",
      "Adobe",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "Bloomberg",
      "Cisco",
      "Qualcomm",
      "Samsung",
      "ByteDance",
      "TikTok",
      "Nutanix",
      "Cloudflare",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Visa",
      "Flipkart",
      "Walmart Labs",
      "PhonePe",
      "Meesho",
      "Zoho"
    ],
    "description": "Given an integer array `nums`, return all unique triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.\n\nEach triplet must be in non-decreasing order, and the list of triplets must be sorted lexicographically without duplicates.\n\nConstraints:\n- 3 <= nums.length <= 3000\n- -10^5 <= nums[i] <= 10^5\n\nInput format (stdin): Line 1: `n`. Line 2: `n` space-separated integers.\nOutput format (stdout): One triplet `a b c` per line, or `NONE` if no triplets exist.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [-1, 0, 1, 2, -1, -4]",
        "output": "-1 -1 2\n-1 0 1"
      },
      {
        "input": "nums = [0, 1, 1]",
        "output": "NONE"
      }
    ],
    "testCases": [
      {
        "input": "6\n-1 0 1 2 -1 -4\n",
        "expectedOutput": "-1 -1 2\n-1 0 1\n",
        "isHidden": false
      },
      {
        "input": "3\n0 1 1\n",
        "expectedOutput": "NONE\n",
        "isHidden": false
      },
      {
        "input": "3\n0 0 0\n",
        "expectedOutput": "0 0 0\n",
        "isHidden": false
      },
      {
        "input": "4\n0 0 0 0\n",
        "expectedOutput": "0 0 0\n",
        "isHidden": true
      },
      {
        "input": "7\n-2 0 1 1 2 -1 -4\n",
        "expectedOutput": "-2 0 2\n-2 1 1\n-1 0 1\n",
        "isHidden": true
      },
      {
        "input": "5\n1 2 -2 -1 0\n",
        "expectedOutput": "-2 0 2\n-1 0 1\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Sort the array first so duplicates sit next to each other and two pointers can work.",
      "Fix one element `nums[i]` and run two pointers on `(i + 1 .. n - 1)` skipping duplicate values."
    ],
    "solution": "Sort the array, fix each distinct `nums[i]`, and use two pointers to find pairs summing to `-nums[i]`, skipping duplicates. Time O(n^2), space O(1) extra.",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return [];\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst nums = lines[1].trim().split(/\\s+/).map(Number);\nconst res = solve(nums);\nconsole.log(res.length ? res.map(t => t.join(\" \")).join(\"\\n\") : \"NONE\");\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return []\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nnums = list(map(int, lines[1].split()))\nres = solve(nums)\nif not res:\n    print(\"NONE\")\nelse:\n    for t in res:\n        print(*t)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static List<List<Integer>> solve(int[] nums) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        List<List<Integer>> res = solve(nums);\n        if (res.isEmpty()) System.out.println(\"NONE\");\n        else for (List<Integer> t : res) System.out.println(t.get(0) + \" \" + t.get(1) + \" \" + t.get(2));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<vector<int>> solve(vector<int>& nums) {\n    // Write your solution here\n    return {};\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto res = solve(nums);\n    if (res.empty()) cout << \"NONE\\n\";\n    else for (auto& t : res) cout << t[0] << \" \" << t[1] << \" \" << t[2] << \"\\n\";\n    return 0;\n}\n"
    }
  },
  {
    "title": "Subarray Sum Equals K",
    "slug": "subarray-sum-equals-k",
    "difficulty": "medium",
    "tags": [
      "array",
      "hashing"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Cognizant",
      "Accenture",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Adobe",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Qualcomm",
      "ServiceNow",
      "ByteDance",
      "TikTok",
      "Yahoo",
      "Goldman Sachs",
      "PayPal",
      "Visa",
      "Flipkart",
      "Walmart Labs",
      "Zoho"
    ],
    "description": "Given an array of integers `nums` and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`.\n\nConstraints:\n- 1 <= nums.length <= 2 * 10^4\n- -1000 <= nums[i] <= 1000\n- -10^7 <= k <= 10^7\n\nInput format (stdin): Line 1: `n`. Line 2: `n` integers. Line 3: `k`.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [1, 1, 1], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1, 2, 3], k = 3",
        "output": "2"
      }
    ],
    "testCases": [
      {
        "input": "3\n1 1 1\n2\n",
        "expectedOutput": "2\n",
        "isHidden": false
      },
      {
        "input": "3\n1 2 3\n3\n",
        "expectedOutput": "2\n",
        "isHidden": false
      },
      {
        "input": "5\n1 -1 0 1 -1\n0\n",
        "expectedOutput": "7\n",
        "isHidden": false
      },
      {
        "input": "1\n5\n5\n",
        "expectedOutput": "1\n",
        "isHidden": true
      },
      {
        "input": "6\n3 4 7 2 -3 1\n7\n",
        "expectedOutput": "3\n",
        "isHidden": true
      },
      {
        "input": "4\n-1 -1 1 1\n0\n",
        "expectedOutput": "2\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Sliding window fails when negative numbers exist. Think about prefix sums.",
      "If prefixSum[j] - prefixSum[i] == k, then prefixSum[i] == prefixSum[j] - k. Count how many times each prefix sum has appeared."
    ],
    "solution": "Maintain a running prefix sum and a hash map of prefix sum frequencies (seeded with 0 -> 1). Add freq[sum - k] at each step. Time O(n), space O(n).",
    "starterCode": {
      "javascript": "function solve(nums, k) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst nums = lines[1].trim().split(/\\s+/).map(Number);\nconst k = Number(lines[2]);\nconsole.log(solve(nums, k));\n",
      "python": "import sys\n\n\ndef solve(nums, k):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nnums = list(map(int, lines[1].split()))\nk = int(lines[2])\nprint(solve(nums, k))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums, int k) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int k = sc.nextInt();\n        System.out.println(solve(nums, k));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums, int k) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    int k;\n    cin >> k;\n    cout << solve(nums, k) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Koko Eating Bananas",
    "slug": "koko-eating-bananas",
    "difficulty": "medium",
    "tags": [
      "array",
      "binary-search"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "Netflix",
      "TCS",
      "Infosys",
      "Accenture",
      "IBM",
      "Adobe",
      "Uber",
      "Atlassian",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "DoorDash",
      "TikTok",
      "Expedia",
      "Snap",
      "Goldman Sachs",
      "PayPal",
      "Citadel",
      "Flipkart",
      "Swiggy",
      "Zoho"
    ],
    "description": "Koko loves to eat bananas. There are `n` piles of bananas, the `i`-th pile has `piles[i]` bananas. The guards will return in `h` hours.\n\nEach hour, Koko chooses some pile and eats `k` bananas from it (or the whole pile if it has fewer than `k`). Return the minimum integer `k` such that she can eat all the bananas within `h` hours.\n\nConstraints:\n- 1 <= piles.length <= 10^4\n- piles.length <= h <= 10^9\n- 1 <= piles[i] <= 10^9\n\nInput format (stdin): Line 1: `n`. Line 2: `n` integers. Line 3: `h`.\nOutput format (stdout): Minimum integer `k`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "piles = [3, 6, 7, 11], h = 8",
        "output": "4"
      },
      {
        "input": "piles = [30, 11, 23, 4, 20], h = 5",
        "output": "30"
      }
    ],
    "testCases": [
      {
        "input": "4\n3 6 7 11\n8\n",
        "expectedOutput": "4\n",
        "isHidden": false
      },
      {
        "input": "5\n30 11 23 4 20\n5\n",
        "expectedOutput": "30\n",
        "isHidden": false
      },
      {
        "input": "5\n30 11 23 4 20\n6\n",
        "expectedOutput": "23\n",
        "isHidden": false
      },
      {
        "input": "1\n1000000000\n2\n",
        "expectedOutput": "500000000\n",
        "isHidden": true
      },
      {
        "input": "3\n1 1 1\n3\n",
        "expectedOutput": "1\n",
        "isHidden": true
      },
      {
        "input": "4\n312884470 312884469 312884468 312884467\n968709470\n",
        "expectedOutput": "2\n",
        "isHidden": true
      }
    ],
    "hints": [
      "If speed k works, any speed > k also works. That monotonic property means you can binary search on k.",
      "Search k in [1, max(piles)], checking total hours = sum(ceil(p / k))."
    ],
    "solution": "Binary search the eating speed k in [1, max(piles)], checking whether sum(ceil(p / k)) <= h. Time O(n log max(piles)), space O(1).",
    "starterCode": {
      "javascript": "function solve(piles, h) {\n  // Write your solution here\n  return 1;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst piles = lines[1].trim().split(/\\s+/).map(Number);\nconst h = Number(lines[2]);\nconsole.log(solve(piles, h));\n",
      "python": "import sys\n\n\ndef solve(piles, h):\n    # Write your solution here\n    return 1\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\npiles = list(map(int, lines[1].split()))\nh = int(lines[2])\nprint(solve(piles, h))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] piles, int h) {\n        // Write your solution here\n        return 1;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] piles = new int[n];\n        for (int i = 0; i < n; i++) piles[i] = sc.nextInt();\n        int h = sc.nextInt();\n        System.out.println(solve(piles, h));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& piles, int h) {\n    // Write your solution here\n    return 1;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> piles(n);\n    for (auto& x : piles) cin >> x;\n    int h;\n    cin >> h;\n    cout << solve(piles, h) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Number of Islands",
    "slug": "number-of-islands",
    "difficulty": "medium",
    "tags": [
      "graph",
      "array"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Accenture",
      "IBM",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Qualcomm",
      "Intel",
      "Samsung",
      "ServiceNow",
      "Snowflake",
      "DoorDash",
      "ByteDance",
      "TikTok",
      "Intuit",
      "Nutanix",
      "Cloudflare",
      "Expedia",
      "Snap",
      "Pinterest",
      "Goldman Sachs",
      "PayPal",
      "Barclays",
      "Visa",
      "DE Shaw",
      "Citadel",
      "Walmart Labs",
      "Zomato",
      "PhonePe",
      "Zoho"
    ],
    "description": "Given an `m x n` 2D binary grid representing a map of `'1'`s (land) and `'0'`s (water), return the number of islands.\n\nAn island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.\n\nConstraints:\n- 1 <= m, n <= 300\n- grid[i][j] is `'0'` or `'1'`.\n\nInput format (stdin): Line 1: `m n`. Next `m` lines: a string of length `n` consisting of `0` and `1`.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "grid = [\"11110\",\"11010\",\"11000\",\"00000\"]",
        "output": "1"
      },
      {
        "input": "grid = [\"11000\",\"11000\",\"00100\",\"00011\"]",
        "output": "3"
      }
    ],
    "testCases": [
      {
        "input": "4 5\n11110\n11010\n11000\n00000\n",
        "expectedOutput": "1\n",
        "isHidden": false
      },
      {
        "input": "4 5\n11000\n11000\n00100\n00011\n",
        "expectedOutput": "3\n",
        "isHidden": false
      },
      {
        "input": "1 1\n0\n",
        "expectedOutput": "0\n",
        "isHidden": false
      },
      {
        "input": "1 1\n1\n",
        "expectedOutput": "1\n",
        "isHidden": true
      },
      {
        "input": "3 3\n101\n010\n101\n",
        "expectedOutput": "5\n",
        "isHidden": true
      },
      {
        "input": "3 4\n1111\n1001\n1111\n",
        "expectedOutput": "1\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Treat each '1' cell as a graph node connected to its 4-directional neighbors.",
      "Whenever you find an unvisited '1', increment the island count and flood-fill (DFS/BFS) to mark the whole island visited."
    ],
    "solution": "Scan the grid; each time an unvisited '1' is encountered, increment count and run BFS/DFS to sink all connected '1's to '0'. Time O(m*n), space O(m*n).",
    "starterCode": {
      "javascript": "function solve(grid) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst [m] = lines[0].trim().split(/\\s+/).map(Number);\nconst grid = lines.slice(1, 1 + m).map(l => l.trim().split(\"\"));\nconsole.log(solve(grid));\n",
      "python": "import sys\n\n\ndef solve(grid):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nm, _ = map(int, lines[0].split())\ngrid = [list(lines[i + 1].strip()) for i in range(m)]\nprint(solve(grid))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(char[][] grid) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int m = sc.nextInt(), n = sc.nextInt();\n        char[][] grid = new char[m][n];\n        for (int i = 0; i < m; i++) grid[i] = sc.next().toCharArray();\n        System.out.println(solve(grid));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<string>& grid) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int m, n;\n    cin >> m >> n;\n    vector<string> grid(m);\n    for (int i = 0; i < m; i++) cin >> grid[i];\n    cout << solve(grid) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Move Zeroes",
    "slug": "move-zeroes",
    "difficulty": "easy",
    "tags": [
      "array",
      "two-pointers"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Cognizant",
      "Accenture",
      "Capgemini",
      "IBM",
      "Adobe",
      "Uber",
      "Oracle",
      "Nvidia",
      "Bloomberg",
      "Qualcomm",
      "SAP",
      "TikTok",
      "Booking.com",
      "Goldman Sachs",
      "PayPal",
      "Visa",
      "Walmart Labs",
      "Zomato",
      "Zoho"
    ],
    "description": "Given an integer array `nums`, move all `0`s to the end of it while maintaining the relative order of the non-zero elements.\n\nConstraints:\n- 1 <= nums.length <= 10^4\n- -2^31 <= nums[i] <= 2^31 - 1\n\nInput format (stdin): Line 1: `n`. Line 2: `n` integers.\nOutput format (stdout): `n` space-separated integers.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [0, 1, 0, 3, 12]",
        "output": "1 3 12 0 0"
      },
      {
        "input": "nums = [0]",
        "output": "0"
      }
    ],
    "testCases": [
      {
        "input": "5\n0 1 0 3 12\n",
        "expectedOutput": "1 3 12 0 0\n",
        "isHidden": false
      },
      {
        "input": "1\n0\n",
        "expectedOutput": "0\n",
        "isHidden": false
      },
      {
        "input": "4\n1 2 3 4\n",
        "expectedOutput": "1 2 3 4\n",
        "isHidden": false
      },
      {
        "input": "5\n0 0 0 0 1\n",
        "expectedOutput": "1 0 0 0 0\n",
        "isHidden": true
      },
      {
        "input": "6\n-1 0 0 5 -3 0\n",
        "expectedOutput": "-1 5 -3 0 0 0\n",
        "isHidden": true
      },
      {
        "input": "3\n0 0 0\n",
        "expectedOutput": "0 0 0\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Use a write pointer that tracks where the next non-zero element should go.",
      "Swap each non-zero element with the element at the write pointer, then advance the write pointer."
    ],
    "solution": "Two pointers: maintain a `write` index for the next non-zero position and swap non-zero elements into place in one pass. Time O(n), space O(1).",
    "starterCode": {
      "javascript": "function solve(nums) {\n  // Write your solution here\n  return nums;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst nums = lines[1].trim().split(/\\s+/).map(Number);\nconsole.log(solve(nums).join(\" \"));\n",
      "python": "import sys\n\n\ndef solve(nums):\n    # Write your solution here\n    return nums\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nnums = list(map(int, lines[1].split()))\nprint(*solve(nums))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int[] solve(int[] nums) {\n        // Write your solution here\n        return nums;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int[] res = solve(nums);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < res.length; i++) {\n            if (i > 0) sb.append(\" \");\n            sb.append(res[i]);\n        }\n        System.out.println(sb.toString());\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums) {\n    // Write your solution here\n    return nums;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    auto res = solve(nums);\n    for (int i = 0; i < (int)res.size(); i++) {\n        if (i) cout << \" \";\n        cout << res[i];\n    }\n    cout << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Median of Two Sorted Arrays",
    "slug": "median-of-two-sorted-arrays",
    "difficulty": "hard",
    "tags": [
      "array",
      "binary-search"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Cognizant",
      "Accenture",
      "Capgemini",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "Bloomberg",
      "Qualcomm",
      "Samsung",
      "TikTok",
      "VMware",
      "Yahoo",
      "Goldman Sachs",
      "DE Shaw",
      "Flipkart",
      "Walmart Labs",
      "Zoho"
    ],
    "description": "Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be `O(log (m+n))`.\n\nConstraints:\n- 0 <= m, n <= 1000\n- 1 <= m + n <= 2000\n- -10^6 <= nums1[i], nums2[i] <= 10^6\n\nInput format (stdin): Line 1: `m n`. Line 2: `m` sorted integers (empty line if `m = 0`). Line 3: `n` sorted integers (empty line if `n = 0`).\nOutput format (stdout): Median formatted to 5 decimal places (e.g. `2.00000`).\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums1 = [1, 3], nums2 = [2]",
        "output": "2.00000"
      },
      {
        "input": "nums1 = [1, 2], nums2 = [3, 4]",
        "output": "2.50000"
      }
    ],
    "testCases": [
      {
        "input": "2 1\n1 3\n2\n",
        "expectedOutput": "2.00000\n",
        "isHidden": false
      },
      {
        "input": "2 2\n1 2\n3 4\n",
        "expectedOutput": "2.50000\n",
        "isHidden": false
      },
      {
        "input": "0 1\n\n1\n",
        "expectedOutput": "1.00000\n",
        "isHidden": false
      },
      {
        "input": "2 0\n1 2\n\n",
        "expectedOutput": "1.50000\n",
        "isHidden": true
      },
      {
        "input": "4 5\n1 3 8 9\n2 4 5 7 10\n",
        "expectedOutput": "5.00000\n",
        "isHidden": true
      },
      {
        "input": "3 3\n-5 -2 0\n-1 3 6\n",
        "expectedOutput": "-0.50000\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Binary search the partition index on the smaller array so the left half has `(m + n + 1) / 2` elements.",
      "Ensure `maxLeftA <= minRightB` and `maxLeftB <= minRightA`."
    ],
    "solution": "Binary search a partition on the smaller array so left and right halves are balanced and ordered (`maxLeftA <= minRightB` and `maxLeftB <= minRightA`). Time O(log min(m, n)).",
    "starterCode": {
      "javascript": "function solve(nums1, nums2) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").split(/\\r?\\n/);\nconst [m, n] = lines[0].trim().split(/\\s+/).map(Number);\nconst nums1 = m > 0 && (lines[1] || \"\").trim() ? lines[1].trim().split(/\\s+/).map(Number) : [];\nconst nums2 = n > 0 && (lines[2] || \"\").trim() ? lines[2].trim().split(/\\s+/).map(Number) : [];\nconsole.log(solve(nums1, nums2).toFixed(5));\n",
      "python": "import sys\n\n\ndef solve(nums1, nums2):\n    # Write your solution here\n    return 0.0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().splitlines()\nm, n = map(int, lines[0].split())\nnums1 = list(map(int, lines[1].split())) if m > 0 else []\nnums2 = list(map(int, lines[2].split())) if n > 0 else []\nprint(f\"{solve(nums1, nums2):.5f}\")\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static double solve(int[] nums1, int[] nums2) {\n        // Write your solution here\n        return 0.0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int m = sc.nextInt(), n = sc.nextInt();\n        int[] nums1 = new int[m];\n        int[] nums2 = new int[n];\n        for (int i = 0; i < m; i++) nums1[i] = sc.nextInt();\n        for (int i = 0; i < n; i++) nums2[i] = sc.nextInt();\n        System.out.printf(\"%.5f%n\", solve(nums1, nums2));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\ndouble solve(vector<int>& nums1, vector<int>& nums2) {\n    // Write your solution here\n    return 0.0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int m, n;\n    cin >> m >> n;\n    vector<int> nums1(m), nums2(n);\n    for (auto& x : nums1) cin >> x;\n    for (auto& x : nums2) cin >> x;\n    cout << fixed << setprecision(5) << solve(nums1, nums2) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Rotting Oranges",
    "slug": "rotting-oranges",
    "difficulty": "medium",
    "tags": [
      "graph",
      "queue",
      "array"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Cognizant",
      "IBM",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "ServiceNow",
      "Databricks",
      "Snowflake",
      "DoorDash",
      "TikTok",
      "Intuit",
      "Expedia",
      "Pinterest",
      "Roblox",
      "Lyft",
      "Goldman Sachs",
      "PayPal",
      "Visa",
      "DE Shaw",
      "Flipkart",
      "Walmart Labs",
      "Myntra",
      "Zoho"
    ],
    "description": "You are given an `m x n` grid where each cell has one of three values: `0` (empty), `1` (fresh orange), or `2` (rotten orange).\n\nEvery minute, any fresh orange 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum number of minutes until no fresh orange remains, or `-1` if impossible.\n\nConstraints:\n- 1 <= m, n <= 10\n- grid[i][j] is `0`, `1`, or `2`.\n\nInput format (stdin): Line 1: `m n`. Next `m` lines: `n` space-separated integers.\nOutput format (stdout): A single integer.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "grid = [[2,1,1],[1,1,0],[0,1,1]]",
        "output": "4"
      },
      {
        "input": "grid = [[2,1,1],[0,1,1],[1,0,1]]",
        "output": "-1"
      }
    ],
    "testCases": [
      {
        "input": "3 3\n2 1 1\n1 1 0\n0 1 1\n",
        "expectedOutput": "4\n",
        "isHidden": false
      },
      {
        "input": "3 3\n2 1 1\n0 1 1\n1 0 1\n",
        "expectedOutput": "-1\n",
        "isHidden": false
      },
      {
        "input": "1 2\n0 2\n",
        "expectedOutput": "0\n",
        "isHidden": false
      },
      {
        "input": "1 1\n1\n",
        "expectedOutput": "-1\n",
        "isHidden": true
      },
      {
        "input": "2 3\n2 1 1\n1 1 2\n",
        "expectedOutput": "1\n",
        "isHidden": true
      },
      {
        "input": "1 1\n0\n",
        "expectedOutput": "0\n",
        "isHidden": true
      }
    ],
    "hints": [
      "All initially rotten oranges spread rot simultaneously — start a multi-source BFS from all `2`s at minute 0.",
      "Track the count of fresh oranges (`1`). If any remain when the queue empties, return `-1`."
    ],
    "solution": "Multi-source BFS seeded with all rotten cells, processing level by level (1 minute per BFS layer) while decrementing the fresh count. Time O(m*n), space O(m*n).",
    "starterCode": {
      "javascript": "function solve(grid) {\n  // Write your solution here\n  return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst [m] = lines[0].trim().split(/\\s+/).map(Number);\nconst grid = lines.slice(1, 1 + m).map(l => l.trim().split(/\\s+/).map(Number));\nconsole.log(solve(grid));\n",
      "python": "import sys\n\n\ndef solve(grid):\n    # Write your solution here\n    return 0\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nm, _ = map(int, lines[0].split())\ngrid = [list(map(int, lines[i + 1].split())) for i in range(m)]\nprint(solve(grid))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[][] grid) {\n        // Write your solution here\n        return 0;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int m = sc.nextInt(), n = sc.nextInt();\n        int[][] grid = new int[m][n];\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++) grid[i][j] = sc.nextInt();\n        System.out.println(solve(grid));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<vector<int>>& grid) {\n    // Write your solution here\n    return 0;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int m, n;\n    cin >> m >> n;\n    vector<vector<int>> grid(m, vector<int>(n));\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) cin >> grid[i][j];\n    cout << solve(grid) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Valid Anagram",
    "slug": "valid-anagram",
    "difficulty": "easy",
    "tags": [
      "string",
      "hashing",
      "sorting"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Microsoft",
      "TCS",
      "Infosys",
      "Wipro",
      "Cognizant",
      "Accenture",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Uber",
      "Oracle",
      "Nvidia",
      "Bloomberg",
      "Cisco",
      "Spotify",
      "Goldman Sachs",
      "PayPal",
      "Deutsche Bank",
      "Visa",
      "Zoho"
    ],
    "description": "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.\n\nConstraints:\n- 1 <= s.length, t.length <= 5 * 10^4\n- `s` and `t` consist of lowercase English letters.\n\nInput format (stdin): Line 1: `s`. Line 2: `t`.\nOutput format (stdout): `true` or `false`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "s = \"anagram\", t = \"nagaram\"",
        "output": "true"
      },
      {
        "input": "s = \"rat\", t = \"car\"",
        "output": "false"
      }
    ],
    "testCases": [
      {
        "input": "anagram\nnagaram\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "rat\ncar\n",
        "expectedOutput": "false\n",
        "isHidden": false
      },
      {
        "input": "a\na\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "ab\na\n",
        "expectedOutput": "false\n",
        "isHidden": true
      },
      {
        "input": "aacc\nccac\n",
        "expectedOutput": "false\n",
        "isHidden": true
      },
      {
        "input": "listen\nsilent\n",
        "expectedOutput": "true\n",
        "isHidden": true
      }
    ],
    "hints": [
      "If the two strings have different lengths, they cannot be anagrams.",
      "Count the frequency of each of the 26 lowercase letters in `s` and subtract for `t`."
    ],
    "solution": "Use a 26-element frequency array: increment for `s`, decrement for `t`, and check all counts are 0. Time O(n), space O(1).",
    "starterCode": {
      "javascript": "function solve(s, t) {\n  // Write your solution here\n  return false;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst [s, t] = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconsole.log(solve(s, t) ? \"true\" : \"false\");\n",
      "python": "import sys\n\n\ndef solve(s, t):\n    # Write your solution here\n    return False\n\n\n# --- input handling: you don't need to change anything below ---\ns, t = sys.stdin.read().strip().splitlines()\nprint(\"true\" if solve(s, t) else \"false\")\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static boolean solve(String s, String t) {\n        // Write your solution here\n        return false;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        String t = sc.next();\n        System.out.println(solve(s, t) ? \"true\" : \"false\");\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nbool solve(string s, string t) {\n    // Write your solution here\n    return false;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    string s, t;\n    cin >> s >> t;\n    cout << (solve(s, t) ? \"true\" : \"false\") << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Longest Common Prefix",
    "slug": "longest-common-prefix",
    "difficulty": "easy",
    "tags": [
      "string"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Wipro",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Oracle",
      "Nvidia",
      "Bloomberg",
      "Qualcomm",
      "SAP",
      "TikTok",
      "Roblox",
      "Yahoo",
      "Barclays",
      "Visa",
      "Jane Street",
      "Walmart Labs",
      "PhonePe",
      "Zoho"
    ],
    "description": "Write a function to find the longest common prefix string amongst an array of strings.\n\nIf there is no common prefix, return `NONE`.\n\nConstraints:\n- 1 <= strs.length <= 200\n- 1 <= strs[i].length <= 200\n- strs[i] consists of only lowercase English letters.\n\nInput format (stdin): Line 1: `n`. Next `n` lines: one string per line.\nOutput format (stdout): The longest common prefix, or `NONE` if empty.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "strs = [\"flower\",\"flow\",\"flight\"]",
        "output": "fl"
      },
      {
        "input": "strs = [\"dog\",\"racecar\",\"car\"]",
        "output": "NONE"
      }
    ],
    "testCases": [
      {
        "input": "3\nflower\nflow\nflight\n",
        "expectedOutput": "fl\n",
        "isHidden": false
      },
      {
        "input": "3\ndog\nracecar\ncar\n",
        "expectedOutput": "NONE\n",
        "isHidden": false
      },
      {
        "input": "1\ninterview\n",
        "expectedOutput": "interview\n",
        "isHidden": false
      },
      {
        "input": "4\ninterspecies\ninterstellar\ninterstate\ninternet\n",
        "expectedOutput": "inter\n",
        "isHidden": true
      },
      {
        "input": "2\na\nab\n",
        "expectedOutput": "a\n",
        "isHidden": true
      },
      {
        "input": "3\nabc\nabc\nabc\n",
        "expectedOutput": "abc\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Start with the first string as your candidate prefix.",
      "Shorten the candidate from the end until every remaining string starts with it."
    ],
    "solution": "Initialize prefix to `strs[0]` and shrink it from the end until each subsequent string starts with it. Time O(S) where S is total characters, space O(1).",
    "starterCode": {
      "javascript": "function solve(strs) {\n  // Write your solution here\n  return \"\";\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst n = Number(lines[0]);\nconst strs = lines.slice(1, 1 + n).map(s => s.trim());\nconst res = solve(strs);\nconsole.log(res || \"NONE\");\n",
      "python": "import sys\n\n\ndef solve(strs):\n    # Write your solution here\n    return \"\"\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nn = int(lines[0])\nstrs = [lines[i + 1].strip() for i in range(n)]\nres = solve(strs)\nprint(res if res else \"NONE\")\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static String solve(String[] strs) {\n        // Write your solution here\n        return \"\";\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        String[] strs = new String[n];\n        for (int i = 0; i < n; i++) strs[i] = sc.next();\n        String res = solve(strs);\n        System.out.println(res.isEmpty() ? \"NONE\" : res);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nstring solve(vector<string>& strs) {\n    // Write your solution here\n    return \"\";\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<string> strs(n);\n    for (int i = 0; i < n; i++) cin >> strs[i];\n    string res = solve(strs);\n    cout << (res.empty() ? \"NONE\" : res) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Sliding Window Maximum",
    "slug": "sliding-window-maximum",
    "difficulty": "hard",
    "tags": [
      "array",
      "sliding-window",
      "queue",
      "heap"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "IBM",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "Bloomberg",
      "Cisco",
      "ServiceNow",
      "DoorDash",
      "ByteDance",
      "TikTok",
      "Nutanix",
      "Expedia",
      "Booking.com",
      "Roblox",
      "Goldman Sachs",
      "DE Shaw",
      "Citadel",
      "Walmart Labs",
      "PhonePe",
      "Zoho"
    ],
    "description": "You are given an array of integers `nums` and a sliding window of size `k` moving from left to right one position at a time. Return the max sliding window.\n\nConstraints:\n- 1 <= nums.length <= 10^5\n- -10^4 <= nums[i] <= 10^4\n- 1 <= k <= nums.length\n\nInput format (stdin): Line 1: `n`. Line 2: `n` integers. Line 3: `k`.\nOutput format (stdout): Space-separated maximums for each window.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [1,3,-1,-3,5,3,6,7], k = 3",
        "output": "3 3 5 5 6 7"
      },
      {
        "input": "nums = [1], k = 1",
        "output": "1"
      }
    ],
    "testCases": [
      {
        "input": "8\n1 3 -1 -3 5 3 6 7\n3\n",
        "expectedOutput": "3 3 5 5 6 7\n",
        "isHidden": false
      },
      {
        "input": "1\n1\n1\n",
        "expectedOutput": "1\n",
        "isHidden": false
      },
      {
        "input": "5\n9 11 8 5 7\n2\n",
        "expectedOutput": "11 11 8 7\n",
        "isHidden": false
      },
      {
        "input": "6\n5 4 3 2 1 0\n3\n",
        "expectedOutput": "5 4 3 2\n",
        "isHidden": true
      },
      {
        "input": "6\n1 2 3 4 5 6\n4\n",
        "expectedOutput": "4 5 6\n",
        "isHidden": true
      },
      {
        "input": "4\n-7 -8 7 5\n2\n",
        "expectedOutput": "-7 7 7\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Use a monotonic decreasing deque storing indices.",
      "Pop indices from the front when they fall out of the window (`<= i - k`), and pop smaller values from the back before pushing `i`."
    ],
    "solution": "Maintain a monotonic decreasing deque of indices. Each element enters and leaves the deque at most once, giving O(n) time and O(k) space.",
    "starterCode": {
      "javascript": "function solve(nums, k) {\n  // Write your solution here\n  return [];\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst nums = lines[1].trim().split(/\\s+/).map(Number);\nconst k = Number(lines[2]);\nconsole.log(solve(nums, k).join(\" \"));\n",
      "python": "import sys\n\n\ndef solve(nums, k):\n    # Write your solution here\n    return []\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nnums = list(map(int, lines[1].split()))\nk = int(lines[2])\nprint(*solve(nums, k))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int[] solve(int[] nums, int k) {\n        // Write your solution here\n        return new int[0];\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int k = sc.nextInt();\n        int[] res = solve(nums, k);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < res.length; i++) {\n            if (i > 0) sb.append(\" \");\n            sb.append(res[i]);\n        }\n        System.out.println(sb.toString());\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> solve(vector<int>& nums, int k) {\n    // Write your solution here\n    return {};\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    int k;\n    cin >> k;\n    auto res = solve(nums, k);\n    for (int i = 0; i < (int)res.size(); i++) {\n        if (i) cout << \" \";\n        cout << res[i];\n    }\n    cout << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Search in Rotated Sorted Array",
    "slug": "search-in-rotated-sorted-array",
    "difficulty": "medium",
    "tags": [
      "array",
      "binary-search"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Adobe",
      "Uber",
      "Oracle",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "SAP",
      "ByteDance",
      "TikTok",
      "Nutanix",
      "Expedia",
      "Snap",
      "Goldman Sachs",
      "PayPal",
      "Visa",
      "Flipkart",
      "Walmart Labs",
      "Freshworks",
      "Zoho"
    ],
    "description": "There is an integer array `nums` sorted in ascending order (with distinct values), possibly rotated at an unknown pivot index.\n\nGiven `nums` after the possible rotation and an integer `target`, return the index of `target` if it is in `nums`, or `-1` if it is not in `nums`.\n\nYou must write an algorithm with `O(log n)` runtime complexity.\n\nConstraints:\n- 1 <= nums.length <= 5000\n- -10^4 <= nums[i], target <= 10^4\n\nInput format (stdin): Line 1: `n`. Line 2: `n` integers. Line 3: `target`.\nOutput format (stdout): Index or `-1`.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 0",
        "output": "4"
      },
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 3",
        "output": "-1"
      }
    ],
    "testCases": [
      {
        "input": "7\n4 5 6 7 0 1 2\n0\n",
        "expectedOutput": "4\n",
        "isHidden": false
      },
      {
        "input": "7\n4 5 6 7 0 1 2\n3\n",
        "expectedOutput": "-1\n",
        "isHidden": false
      },
      {
        "input": "1\n1\n0\n",
        "expectedOutput": "-1\n",
        "isHidden": false
      },
      {
        "input": "1\n1\n1\n",
        "expectedOutput": "0\n",
        "isHidden": true
      },
      {
        "input": "5\n5 1 2 3 4\n1\n",
        "expectedOutput": "1\n",
        "isHidden": true
      },
      {
        "input": "6\n3 4 5 6 1 2\n2\n",
        "expectedOutput": "5\n",
        "isHidden": true
      }
    ],
    "hints": [
      "At least one half (`[l..mid]` or `[mid..r]`) is always sorted.",
      "Check if `target` lies inside the sorted half; if so, search there, otherwise search the other half."
    ],
    "solution": "Modified binary search: determine which half is sorted by comparing `nums[l] <= nums[mid]`, then check if `target` falls in that sorted range. Time O(log n), space O(1).",
    "starterCode": {
      "javascript": "function solve(nums, target) {\n  // Write your solution here\n  return -1;\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst nums = lines[1].trim().split(/\\s+/).map(Number);\nconst target = Number(lines[2]);\nconsole.log(solve(nums, target));\n",
      "python": "import sys\n\n\ndef solve(nums, target):\n    # Write your solution here\n    return -1\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nnums = list(map(int, lines[1].split()))\ntarget = int(lines[2])\nprint(solve(nums, target))\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static int solve(int[] nums, int target) {\n        // Write your solution here\n        return -1;\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        System.out.println(solve(nums, target));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(vector<int>& nums, int target) {\n    // Write your solution here\n    return -1;\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<int> nums(n);\n    for (auto& x : nums) cin >> x;\n    int target;\n    cin >> target;\n    cout << solve(nums, target) << endl;\n    return 0;\n}\n"
    }
  },
  {
    "title": "Group Anagrams",
    "slug": "group-anagrams",
    "difficulty": "medium",
    "tags": [
      "array",
      "string",
      "hashing",
      "sorting"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "TCS",
      "Infosys",
      "Wipro",
      "HCL",
      "Accenture",
      "Capgemini",
      "IBM",
      "Deloitte",
      "Adobe",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "Bloomberg",
      "Cisco",
      "SAP",
      "TikTok",
      "Nutanix",
      "Twilio",
      "Expedia",
      "Booking.com",
      "Snap",
      "Instacart",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Visa",
      "Walmart Labs",
      "PhonePe",
      "Freshworks",
      "Zoho"
    ],
    "description": "Given an array of strings `strs`, group the anagrams together. Sort each group alphabetically, and sort the groups by their first element alphabetically.\n\nConstraints:\n- 1 <= strs.length <= 10^4\n- 1 <= strs[i].length <= 100\n- strs[i] consists of lowercase English letters.\n\nInput format (stdin): Line 1: `n`. Next `n` lines: one string per line.\nOutput format (stdout): One group per line, with space-separated words.\nYou only need to complete the `solve` function; the input handling is already written for you.",
    "examples": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "ate eat tea\nbat\nnat tan"
      },
      {
        "input": "strs = [\"a\"]",
        "output": "a"
      }
    ],
    "testCases": [
      {
        "input": "6\neat\ntea\ntan\nate\nnat\nbat\n",
        "expectedOutput": "ate eat tea\nbat\nnat tan\n",
        "isHidden": false
      },
      {
        "input": "1\na\n",
        "expectedOutput": "a\n",
        "isHidden": false
      },
      {
        "input": "4\nab\nba\ncd\ndc\n",
        "expectedOutput": "ab ba\ncd dc\n",
        "isHidden": false
      },
      {
        "input": "5\nlisten\nsilent\nenlist\ngoogle\nelgoog\n",
        "expectedOutput": "elgoog google\nenlist listen silent\n",
        "isHidden": true
      },
      {
        "input": "3\naaa\naa\na\n",
        "expectedOutput": "a\naa\naaa\n",
        "isHidden": true
      },
      {
        "input": "4\nrat\ntar\nart\ncar\n",
        "expectedOutput": "art rat tar\ncar\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Two strings are anagrams if and only if their sorted character strings are identical.",
      "Use the sorted string (or 26-letter frequency key) as a hash map key."
    ],
    "solution": "Group strings in a hash map keyed by their sorted characters, then sort each group and sort groups by first element. Time O(n * k log k).",
    "starterCode": {
      "javascript": "function solve(strs) {\n  // Write your solution here\n  return [];\n}\n\n// --- input handling: you don't need to change anything below ---\nconst lines = require(\"fs\").readFileSync(0, \"utf8\").trim().split(/\\r?\\n/);\nconst n = Number(lines[0]);\nconst strs = lines.slice(1, 1 + n).map(s => s.trim());\nconsole.log(solve(strs).map(g => g.join(\" \")).join(\"\\n\"));\n",
      "python": "import sys\n\n\ndef solve(strs):\n    # Write your solution here\n    return []\n\n\n# --- input handling: you don't need to change anything below ---\nlines = sys.stdin.read().strip().splitlines()\nn = int(lines[0])\nstrs = [lines[i + 1].strip() for i in range(n)]\nfor g in solve(strs):\n    print(*g)\n",
      "java": "import java.util.*;\n\npublic class Main {\n    static List<List<String>> solve(String[] strs) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n\n    // --- input handling: you don't need to change anything below ---\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        String[] strs = new String[n];\n        for (int i = 0; i < n; i++) strs[i] = sc.next();\n        for (List<String> g : solve(strs)) System.out.println(String.join(\" \", g));\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<vector<string>> solve(vector<string>& strs) {\n    // Write your solution here\n    return {};\n}\n\n// --- input handling: you don't need to change anything below ---\nint main() {\n    int n;\n    cin >> n;\n    vector<string> strs(n);\n    for (int i = 0; i < n; i++) cin >> strs[i];\n    for (auto& g : solve(strs)) {\n        for (int i = 0; i < (int)g.size(); i++) {\n            if (i) cout << \" \";\n            cout << g[i];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}\n"
    }
  },
  {
    "title": "LRU Cache",
    "slug": "lru-cache",
    "difficulty": "medium",
    "tags": [
      "hashing",
      "linked-list"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "Netflix",
      "TCS",
      "Infosys",
      "Accenture",
      "IBM",
      "Adobe",
      "Uber",
      "Atlassian",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Qualcomm",
      "Intel",
      "Samsung",
      "SAP",
      "ServiceNow",
      "Snowflake",
      "DoorDash",
      "ByteDance",
      "TikTok",
      "Intuit",
      "Nutanix",
      "Cloudflare",
      "MongoDB",
      "Shopify",
      "Expedia",
      "Booking.com",
      "Snap",
      "Yahoo",
      "Goldman Sachs",
      "PayPal",
      "Morgan Stanley",
      "Visa",
      "DE Shaw",
      "Citadel",
      "Jane Street",
      "Flipkart",
      "Walmart Labs",
      "Zomato",
      "PhonePe",
      "Razorpay",
      "Paytm",
      "Zoho"
    ],
    "description": "Design a Least Recently Used (LRU) cache with a fixed capacity that supports two operations:\n\nPUT key value: If the key already exists in the cache, update its value (an update never causes an eviction). Otherwise insert the key with the given value; if the cache is already at capacity, first evict the least recently used key. In both cases the key becomes the most recently used.\nGET key: If the key exists, return its value and mark it as the most recently used. If the key does not exist, return -1; a failed GET does not change the recency order.\n\nRecency rules: both PUT (insert or update) and a successful GET refresh the recency of the involved key. The least recently used key is the one whose last access happened furthest in the past.\n\nSTDIN format:\nLine 1: an integer C, the capacity of the cache.\nLine 2: an integer Q, the number of operations.\nEach of the next Q lines contains one operation, either \"PUT key value\" or \"GET key\".\n\nSTDOUT format:\nFor each GET operation, print one line with the cached value, or -1 if the key is not present. Outputs appear in the order of the GET operations. PUT produces no output.\n\nConstraints:\n- 1 <= C <= 100000\n- 1 <= Q <= 200000\n- 0 <= key, value <= 1000000000 (integers)\n- The same key may appear in many operations.\n- Expected total complexity: O(Q) time and O(C) memory.",
    "examples": [
      {
        "input": "2\n8\nPUT 1 1\nPUT 2 2\nGET 1\nPUT 3 3\nGET 2\nPUT 4 4\nGET 1\nGET 3\n",
        "output": "1\n-1\n-1\n3\n",
        "explanation": "Capacity is 2. After PUT 1 1 and PUT 2 2 the cache is {1:1, 2:2} with key 2 most recent. GET 1 returns 1 and makes key 1 most recent. PUT 3 3 exceeds capacity, so the LRU key 2 is evicted, leaving {1:1, 3:3}. GET 2 returns -1. PUT 4 4 evicts key 1, leaving {3:3, 4:4}. GET 1 returns -1 and GET 3 returns 3."
      },
      {
        "input": "1\n7\nPUT 10 100\nGET 10\nPUT 20 200\nGET 10\nGET 20\nPUT 20 201\nGET 20\n",
        "output": "100\n-1\n200\n201\n",
        "explanation": "With capacity 1, PUT 20 200 evicts key 10, so the following GET 10 returns -1. PUT 20 201 updates an existing key without evicting anything, so GET 20 returns the updated value 201."
      },
      {
        "input": "3\n7\nGET 5\nPUT 5 50\nPUT 6 60\nPUT 7 70\nGET 5\nGET 6\nGET 7\n",
        "output": "-1\n50\n60\n70\n",
        "explanation": "The first GET 5 hits an empty cache and prints -1. The three PUTs fill the cache exactly to capacity 3, so nothing is evicted and every later GET succeeds."
      }
    ],
    "testCases": [
      {
        "input": "2\n8\nPUT 1 1\nPUT 2 2\nGET 1\nPUT 3 3\nGET 2\nPUT 4 4\nGET 1\nGET 3\n",
        "expectedOutput": "1\n-1\n-1\n3\n",
        "isHidden": false
      },
      {
        "input": "1\n7\nPUT 10 100\nGET 10\nPUT 20 200\nGET 10\nGET 20\nPUT 20 201\nGET 20\n",
        "expectedOutput": "100\n-1\n200\n201\n",
        "isHidden": false
      },
      {
        "input": "3\n7\nGET 5\nPUT 5 50\nPUT 6 60\nPUT 7 70\nGET 5\nGET 6\nGET 7\n",
        "expectedOutput": "-1\n50\n60\n70\n",
        "isHidden": false
      },
      {
        "input": "2\n10\nPUT 1 10\nPUT 2 20\nPUT 1 11\nPUT 3 30\nGET 1\nGET 2\nPUT 4 40\nGET 2\nGET 3\nGET 4\n",
        "expectedOutput": "11\n-1\n-1\n-1\n40\n",
        "isHidden": true
      },
      {
        "input": "5\n12\nPUT 100 1\nPUT 200 2\nPUT 300 3\nPUT 400 4\nPUT 500 5\nGET 100\nPUT 600 6\nGET 200\nGET 300\nPUT 700 7\nGET 400\nGET 500\n",
        "expectedOutput": "1\n-1\n3\n-1\n5\n",
        "isHidden": true
      },
      {
        "input": "3\n9\nPUT 1 100\nPUT 2 200\nPUT 3 300\nGET 1\nPUT 2 999\nPUT 4 400\nGET 2\nGET 3\nGET 1\n",
        "expectedOutput": "100\n999\n-1\n100\n",
        "isHidden": true
      }
    ],
    "hints": [
      "A hash map alone gives O(1) lookup but does not remember usage order. Combine it with a structure that does.",
      "A doubly linked list with sentinel head and tail lets you move any node to the front and remove the tail in O(1) when you already hold a pointer to the node. Store key -> node pointers in the hash map; the head side is most recently used, the tail side is least recently used.",
      "In JavaScript you can skip the linked list: a Map preserves insertion order, so deleting and re-setting a key moves it to the most-recent end, and the first key returned by iteration is the LRU key."
    ],
    "solution": "Maintain a hash map from key to node of a doubly linked list that encodes recency order (most recently used next to the sentinel head, least recently used next to the sentinel tail). GET: if the key is present, unlink the node, reinsert it at the head, and return its value; otherwise return -1. PUT: if the key exists, update its value and move the node to the head; otherwise, if the size equals the capacity, unlink the tail node and erase its map entry, then push a new node at the head and add it to the map. Each operation is O(1) on average, giving O(Q) total time and O(C) memory. (In JavaScript a plain Map suffices because it preserves insertion order: delete-then-set marks a key as most recent, and the first key is the LRU one.)",
    "starterCode": {
      "javascript": "function solve(capacity, ops) {\n  // ops is an array of operations:\n  //   { op: 'PUT', key: <int>, value: <int> }\n  //   { op: 'GET', key: <int> }\n  // Return an array with one entry per GET operation:\n  //   the cached value, or -1 if the key is not present.\n  // Write your solution here\n}\n\n// --- input handling: you don't need to change anything below ---\nconst tokens = require('fs').readFileSync(0, 'utf8').split(/\\s+/).filter(t => t.length > 0);\nlet idx = 0;\nconst capacity = parseInt(tokens[idx++], 10);\nconst q = parseInt(tokens[idx++], 10);\nconst ops = [];\nfor (let i = 0; i < q; i++) {\n  const op = tokens[idx++];\n  if (op === 'PUT') {\n    ops.push({ op: 'PUT', key: parseInt(tokens[idx++], 10), value: parseInt(tokens[idx++], 10) });\n  } else {\n    ops.push({ op: 'GET', key: parseInt(tokens[idx++], 10) });\n  }\n}\nconst result = solve(capacity, ops);\nif (result && result.length > 0) console.log(result.join('\\n'));\n",
      "python": "import sys\n\ndef solve(capacity, ops):\n    # ops is a list of operations:\n    #   ('PUT', key, value)\n    #   ('GET', key, None)\n    # Return a list with one entry per GET operation:\n    #   the cached value, or -1 if the key is not present.\n    # Write your solution here\n    pass\n\n# --- input handling: you don't need to change anything below ---\ndef main():\n    tokens = sys.stdin.read().split()\n    idx = 0\n    capacity = int(tokens[idx]); idx += 1\n    q = int(tokens[idx]); idx += 1\n    ops = []\n    for _ in range(q):\n        op = tokens[idx]; idx += 1\n        if op == 'PUT':\n            key = int(tokens[idx]); idx += 1\n            value = int(tokens[idx]); idx += 1\n            ops.append(('PUT', key, value))\n        else:\n            key = int(tokens[idx]); idx += 1\n            ops.append(('GET', key, None))\n    result = solve(capacity, ops)\n    if result:\n        print('\\n'.join(map(str, result)))\n\nmain()\n",
      "java": "import java.util.*;\npublic class Main {\n    // ops: each element is int[]{type, key, value}\n    //   type 0 -> PUT (uses key and value)\n    //   type 1 -> GET (uses key; value is 0)\n    // Return a List<Integer> with one entry per GET operation:\n    //   the cached value, or -1 if the key is not present.\n    static List<Integer> solve(int capacity, List<int[]> ops) {\n        // Write your solution here\n        return new ArrayList<>();\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int capacity = sc.nextInt();\n        int q = sc.nextInt();\n        List<int[]> ops = new ArrayList<>();\n        for (int i = 0; i < q; i++) {\n            String op = sc.next();\n            if (op.equals(\"PUT\")) {\n                ops.add(new int[]{0, sc.nextInt(), sc.nextInt()});\n            } else {\n                ops.add(new int[]{1, sc.nextInt(), 0});\n            }\n        }\n        StringBuilder sb = new StringBuilder();\n        for (int r : solve(capacity, ops)) sb.append(r).append('\\n');\n        System.out.print(sb);\n    }\n}\n",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\n// ops[i] = {type, key, value}: type 0 -> PUT, type 1 -> GET\n// Return a vector<long long> with one entry per GET operation:\n//   the cached value, or -1 if the key is not present.\nvector<long long> solve(int capacity, const vector<array<int, 3>>& ops) {\n    // Write your solution here\n    return vector<long long>();\n}\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    int capacity, q;\n    cin >> capacity >> q;\n    vector<array<int, 3>> ops;\n    for (int i = 0; i < q; i++) {\n        string op;\n        cin >> op;\n        if (op == \"PUT\") {\n            int k, v;\n            cin >> k >> v;\n            ops.push_back({0, k, v});\n        } else {\n            int k;\n            cin >> k;\n            ops.push_back({1, k, 0});\n        }\n    }\n    vector<long long> res = solve(capacity, ops);\n    for (size_t i = 0; i < res.size(); i++) {\n        cout << res[i] << \"\\n\";\n    }\n    return 0;\n}\n"
    }
  },
  {
    "title": "Course Schedule",
    "slug": "course-schedule",
    "difficulty": "medium",
    "tags": [
      "graph"
    ],
    "companies": [
      "Google",
      "Meta",
      "Amazon",
      "Apple",
      "Microsoft",
      "Infosys",
      "Uber",
      "Oracle",
      "Salesforce",
      "Nvidia",
      "LinkedIn",
      "Bloomberg",
      "Cisco",
      "Snowflake",
      "DoorDash",
      "ByteDance",
      "TikTok",
      "Intuit",
      "Cloudflare",
      "MongoDB",
      "Booking.com",
      "Snap",
      "Roblox",
      "Goldman Sachs",
      "PayPal",
      "Flipkart",
      "Walmart Labs",
      "Swiggy",
      "Zoho"
    ],
    "description": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [a_i, b_i] indicates that you must take course b_i first if you want to take course a_i. Return true if you can finish all courses. Otherwise, return false.\n\nConstraints:\n- 1 <= numCourses <= 2000\n- 0 <= prerequisites.length <= 5000\n- prerequisites[i].length == 2\n- 0 <= a_i, b_i < numCourses\n- All the pairs [a_i, b_i] are distinct.\n\nInput Format:\nThe first line contains an integer numCourses.\nThe second line contains an integer n, the number of prerequisites.\nThe next n lines each contain two integers a_i and b_i separated by a space.\n\nOutput Format:\nPrint \"true\" if you can finish all courses, otherwise print \"false\".",
    "examples": [
      {
        "input": "2\n1\n1 0\n",
        "output": "true\n",
        "explanation": "There are 2 courses. To take course 1 you must have finished course 0. So it is possible."
      },
      {
        "input": "2\n2\n1 0\n0 1\n",
        "output": "false\n",
        "explanation": "There are 2 courses. To take course 1 you must have finished course 0, and to take course 0 you must have finished course 1. So it is impossible."
      }
    ],
    "testCases": [
      {
        "input": "2\n1\n1 0\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "2\n2\n1 0\n0 1\n",
        "expectedOutput": "false\n",
        "isHidden": false
      },
      {
        "input": "3\n2\n1 0\n2 1\n",
        "expectedOutput": "true\n",
        "isHidden": false
      },
      {
        "input": "5\n5\n1 0\n2 0\n3 1\n3 2\n4 3\n",
        "expectedOutput": "true\n",
        "isHidden": true
      },
      {
        "input": "4\n4\n1 0\n2 1\n3 2\n1 3\n",
        "expectedOutput": "false\n",
        "isHidden": true
      },
      {
        "input": "1\n0\n",
        "expectedOutput": "true\n",
        "isHidden": true
      }
    ],
    "hints": [
      "Model the courses and prerequisites as a directed graph. The problem is equivalent to detecting a cycle in this graph.",
      "Use topological sorting (Kahn's algorithm) with indegree counting, or DFS with three-color visited states."
    ],
    "solution": "We can model the courses as nodes and prerequisites as directed edges (b -> a). The problem reduces to checking if the directed graph has a cycle. Using Kahn's algorithm for topological sorting: compute indegree of each node, repeatedly remove nodes with indegree 0, and decrement indegree of their neighbors. If we can remove all nodes, there is no cycle and we can finish all courses. Time complexity: O(V + E) where V = numCourses, E = prerequisites.length. Space complexity: O(V + E) for adjacency list and indegree array.",
    "starterCode": {
      "javascript": "function solve(numCourses, prerequisites) {\n  // Write your solution here\n}\n\n// --- input handling: you don't need to change anything below ---\nconst fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\nif (input.length === 0) process.exit(0);\nconst numCourses = parseInt(input[0]);\nconst n = parseInt(input[1]);\nconst prerequisites = [];\nfor (let i = 0; i < n; i++) {\n    const a = parseInt(input[2 + 2*i]);\n    const b = parseInt(input[2 + 2*i + 1]);\n    prerequisites.push([a, b]);\n}\nconst result = solve(numCourses, prerequisites);\nconsole.log(result ? 'true' : 'false');",
      "python": "import sys\nfrom collections import deque\n\ndef solve(numCourses, prerequisites):\n    # Write your solution here\n    pass\n\n# --- input handling: you don't need to change anything below ---\ndef main():\n    data = sys.stdin.read().strip().split()\n    if not data:\n        return\n    numCourses = int(data[0])\n    n = int(data[1])\n    prerequisites = []\n    idx = 2\n    for _ in range(n):\n        a = int(data[idx])\n        b = int(data[idx + 1])\n        prerequisites.append([a, b])\n        idx += 2\n    result = solve(numCourses, prerequisites)\n    print('true' if result else 'false')\n\nif __name__ == '__main__':\n    main()",
      "java": "import java.util.*;\n\npublic class Main {\n    static boolean solve(int numCourses, int[][] prerequisites) {\n        // Write your solution here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextInt()) return;\n        int numCourses = scanner.nextInt();\n        int n = scanner.nextInt();\n        int[][] prerequisites = new int[n][2];\n        for (int i = 0; i < n; i++) {\n            prerequisites[i][0] = scanner.nextInt();\n            prerequisites[i][1] = scanner.nextInt();\n        }\n        boolean result = solve(numCourses, prerequisites);\n        System.out.println(result ? \"true\" : \"false\");\n    }\n}",
      "cpp": "#include <bits/stdc++.h>\nusing namespace std;\n\nbool solve(int numCourses, vector<vector<int>>& prerequisites) {\n    // Write your solution here\n    return false;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int numCourses, n;\n    if (!(cin >> numCourses)) return 0;\n    cin >> n;\n    vector<vector<int>> prerequisites(n, vector<int>(2));\n    for (int i = 0; i < n; i++) {\n        cin >> prerequisites[i][0] >> prerequisites[i][1];\n    }\n    bool result = solve(numCourses, prerequisites);\n    cout << (result ? \"true\" : \"false\") << '\\n';\n    return 0;\n}"
    }
  }
]
