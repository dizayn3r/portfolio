// DSA Patterns series, Part 12. Content only: the title, date and other details are in ./index.js.
import { DpTableDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part12";
import moreSolutions from "./dsaSolutions/part12";

const climb = `# 70. Climbing Stairs: from recursion to DP in three steps.
from functools import cache

# 1. Plain recursion: O(2^n), recomputes the same n again and again.
# 2. Memoization (top-down): remember each answer. O(n).
@cache
def climb(n):
    if n <= 2:
        return n
    return climb(n - 1) + climb(n - 2)

# 3. Tabulation (bottom-up), keeping only what's needed: O(n) time, O(1) space.
def climb_stairs(n):
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b`;

const robber = `# 198. House Robber: take this house (and skip the previous) or skip it.
def rob(nums):
    take_prev = skip_prev = 0
    for x in nums:
        take_prev, skip_prev = skip_prev + x, max(take_prev, skip_prev)
    return max(take_prev, skip_prev)`;

const coin = `# 322. Coin Change: unbounded knapsack, minimum coins.
def coin_change(coins, amount):
    dp = [0] + [float("inf")] * amount        # dp[a] = fewest coins to make a
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != float("inf") else -1

# 518. Coin Change II (count combinations): loop coins OUTSIDE amounts,
# so each combination is counted once regardless of order.
def change(amount, coins):
    dp = [1] + [0] * amount
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]`;

const knapsack = `# 416. Partition Equal Subset Sum: 0/1 knapsack.
def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    dp = [True] + [False] * target            # dp[s] = can some subset sum to s?
    for x in nums:
        for s in range(target, x - 1, -1):    # backwards: each number used once
            dp[s] = dp[s] or dp[s - x]
    return dp[target]`;

const lis = `# 300. Longest Increasing Subsequence
# O(n^2) DP: dp[i] = longest increasing subsequence ending at i
def length_of_lis(nums):
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)

# O(n log n): tails[k] = smallest tail of any increasing subsequence of length k + 1
from bisect import bisect_left

def length_of_lis_fast(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`;

const lcs = `# 1143. Longest Common Subsequence: the classic 2D string DP.
def longest_common_subsequence(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]

# 72. Edit Distance: same table, three operations.
def min_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i       # delete everything
    for j in range(n + 1): dp[0][j] = j       # insert everything
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j],      # delete
                                   dp[i][j - 1],      # insert
                                   dp[i - 1][j - 1])  # replace
    return dp[m][n]`;

const grid = `# 62. Unique Paths: grid DP, one row at a time.
def unique_paths(m, n):
    row = [1] * n
    for _ in range(1, m):
        for j in range(1, n):
            row[j] += row[j - 1]      # from above (old row[j]) + from the left
    return row[-1]`;

const wordBreak = `# 139. Word Break
def word_break(s, words):
    words = set(words)
    dp = [True] + [False] * len(s)            # dp[i] = s[:i] can be segmented
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]`;

const solutions = {
    ...moreSolutions,
    70: { time: "O(n)", space: "O(1)", code: climb },
    198: { time: "O(n)", space: "O(1)", code: robber },
    322: { time: "O(amount * coins)", space: "O(amount)", code: coin },
    518: { time: "O(amount * coins)", space: "O(amount)", code: coin },
    416: { time: "O(n * sum)", space: "O(sum)", code: knapsack },
    300: { time: "O(n log n)", space: "O(n)", code: lis },
    139: { time: "O(n^3)", space: "O(n)", code: wordBreak },
    62: { time: "O(m * n)", space: "O(n)", code: grid },
    1143: { time: "O(m * n)", space: "O(m * n)", code: lcs },
    72: { time: "O(m * n)", space: "O(m * n)", code: lcs },
};

const post = {
    blocks: [
        { type: "p", text: "Dynamic programming has a reputation for being the hardest topic, but it's backtracking plus memory. If a recursive solution solves the same subproblem many times, store each answer once. The hard part is defining the state; this post groups the famous problems by the shape of that state." },

        { type: "h2", text: "The recipe" },
        { type: "ol", items: [
            ["State", "what does dp[i] (or dp[i][j]) mean, in one sentence? Write it down."],
            ["Transition", "how is dp[i] built from smaller states? This comes from the last choice made."],
            ["Base cases", "the smallest states you know directly."],
            ["Order", "compute states so that everything a state needs is already done."],
            ["Answer", "which state (or max over states) is the final answer?"],
        ] },
        { type: "code", lang: "python", code: climb },
        { type: "p", text: "Start top-down with memoization if bottom-up feels hard; it's just the recursive solution with a cache, and interviewers accept it. Convert to a table afterwards if you need to save space." },

        { type: "h2", text: "1D: decisions along a line" },
        { type: "code", lang: "python", code: robber },
        { type: "p", text: "House Robber II (houses in a circle) runs this twice: once without the first house, once without the last. Decode Ways, Min Cost Climbing Stairs and Maximum Product Subarray are the same shape." },

        { type: "h2", text: "Knapsack: unbounded and 0/1" },
        { type: "code", lang: "python", code: coin },
        { type: "code", lang: "python", code: knapsack },
        { type: "p", text: "The only difference between the two kinds is loop direction. Going backwards over sums means each item is used at most once; going forwards allows reuse. Target Sum (494) is 0/1 knapsack in disguise." },

        { type: "h2", text: "Subsequences" },
        { type: "code", lang: "python", code: lis },
        { type: "code", lang: "python", code: wordBreak },

        { type: "h2", text: "2D: two strings" },
        { type: "figure", Diagram: DpTableDiagram, caption: "Longest Common Subsequence of \"ACE\" and \"ABCDE\". Matching letters extend the diagonal; otherwise take the best of the cell above or to the left." },
        { type: "code", lang: "python", code: lcs },
        { type: "p", text: "Longest Palindromic Subsequence is LCS of a string and its reverse. Distinct Subsequences and Interleaving String use the same table." },

        { type: "h2", text: "Grids" },
        { type: "code", lang: "python", code: grid },
        { type: "p", text: "Minimum Path Sum and Unique Paths II (with obstacles) change only the transition." },

        { type: "h2", text: "Other DP shapes" },
        { type: "ul", items: [
            ["Interval DP", "dp[i][j] over a range, built from smaller ranges: Burst Balloons, Palindromic Substrings."],
            ["State machine", "a few states per day: Best Time to Buy and Sell Stock with Cooldown (holding, sold, resting)."],
            ["Bitmask DP", "the set of used items as bits, for n ≤ 20: Travelling Salesman, Partition to K Equal Sum Subsets."],
            ["Tree DP", "each node returns a small tuple: House Robber III returns (rob this, skip this)."],
        ] },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["70. Climbing Stairs", "Easy", "Fibonacci"],
            ["746. Min Cost Climbing Stairs", "Easy", "Min of the two previous"],
            ["198. House Robber", "Medium", "Take or skip"],
            ["213. House Robber II", "Medium", "Run twice, excluding an end"],
            ["91. Decode Ways", "Medium", "One or two digits"],
            ["152. Maximum Product Subarray", "Medium", "Track max and min"],
            ["322. Coin Change", "Medium", "Unbounded knapsack, min"],
            ["518. Coin Change II", "Medium", "Coins outer loop"],
            ["416. Partition Equal Subset Sum", "Medium", "0/1 knapsack, backwards"],
            ["300. Longest Increasing Subsequence", "Medium", "Patience sorting"],
            ["139. Word Break", "Medium", "dp[i] = prefix segmentable"],
            ["62. Unique Paths", "Medium", "Above + left"],
            ["1143. Longest Common Subsequence", "Medium", "Diagonal on match"],
            ["309. Stock with Cooldown", "Medium", "State machine", "best-time-to-buy-and-sell-stock-with-cooldown"],
            ["72. Edit Distance", "Medium", "Insert, delete, replace"],
            ["312. Burst Balloons", "Hard", "Interval DP, last balloon"],
        ] },
        { type: "p", text: "Next and last: greedy algorithms, intervals and bit manipulation." },
    ],
};

export default post;
