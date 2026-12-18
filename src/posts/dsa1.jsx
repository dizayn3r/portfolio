// DSA Patterns series, Part 1. Content only: the title, date and other details are in ./index.js.
import { PatternPickerDiagram } from "./diagrams/dsaDiagrams";

const bigO = `# O(1): constant. Same work whatever the input size.
first = nums[0]

# O(log n): halve the problem each step (binary search, balanced trees, heaps).
while lo <= hi:
    mid = (lo + hi) // 2

# O(n): touch each element once (one pass, two pointers, sliding window).
total = sum(nums)

# O(n log n): sort, then do linear work. The usual best for comparison sorting.
nums.sort()

# O(n^2): every pair (nested loops). Fine for n up to about 5,000.
for i in range(n):
    for j in range(i + 1, n):
        ...

# O(2^n): every subset (backtracking without pruning). Only for n up to about 20.`;

const approach = `def solve(problem):
    # 1. Restate the problem and the input sizes in your own words.
    # 2. Work two or three small examples by hand, including edge cases:
    #    empty input, one element, duplicates, negatives, already sorted.
    # 3. Say the brute force and its complexity out loud.
    # 4. Find the repeated work in the brute force; pick the pattern that removes it.
    # 5. Write clean code, then walk through one example line by line.
    # 6. State time and space complexity, and what you'd change at scale.
    ...`;

const post = {
    blocks: [
        { type: "p", text: "There are thousands of coding interview problems, but only about twenty ideas behind them. Once you can spot which pattern a problem needs, \"I've never seen this one\" turns into \"this is a sliding window with a hash map\". This series covers every common pattern, with a reusable template and the famous problems that use it. Every part ends with a practice list, and each of the 155 problems in those lists opens to a description, an example and a full solution." },
        { type: "p", text: "All code is in Python, because it's short and close to pseudocode. Each idea translates directly to Java, C++, Dart or JavaScript." },

        { type: "h2", text: "Big-O in one minute" },
        { type: "p", text: "Complexity tells you how work grows with input size. Input limits in a problem statement are a strong hint about the expected solution:" },
        { type: "code", lang: "python", code: bigO },
        { type: "table", head: ["Input size n", "Target complexity", "Typical patterns"], rows: [
            ["n ≤ 20", "O(2^n), O(n!)", "Backtracking, bitmask DP"],
            ["n ≤ 500", "O(n^3)", "Interval DP, Floyd–Warshall"],
            ["n ≤ 5,000", "O(n^2)", "2D DP, nested loops"],
            ["n ≤ 10^5 – 10^6", "O(n log n) or O(n)", "Sorting, heaps, two pointers, sliding window, hashing"],
            ["n ≥ 10^9", "O(log n) or O(1)", "Binary search on the answer, math"],
        ] },

        { type: "h2", text: "Choosing a pattern" },
        { type: "figure", Diagram: PatternPickerDiagram, caption: "Start from what the input looks like and what the question asks for. Most problems land on one or two patterns." },

        { type: "h2", text: "Every pattern in this series" },
        { type: "table", head: ["Part", "Pattern", "Clue in the problem", "Famous problems"], rows: [
            ["2", "Two pointers, fast and slow", "Sorted array, pairs, in-place, linked list cycle", "Two Sum II, 3Sum, Container With Most Water, Trapping Rain Water, Linked List Cycle"],
            ["3", "Sliding window", "Longest / shortest contiguous subarray or substring", "Longest Substring Without Repeating Characters, Minimum Window Substring"],
            ["4", "Hashing and prefix sums", "Counts, lookups, subarray sums", "Two Sum, Subarray Sum Equals K, Group Anagrams, Longest Consecutive Sequence"],
            ["5", "Binary search", "Sorted data, or \"minimum value that works\"", "Search in Rotated Sorted Array, Koko Eating Bananas, Median of Two Sorted Arrays"],
            ["6", "Stacks and monotonic stacks", "Matching brackets, next greater element", "Valid Parentheses, Daily Temperatures, Largest Rectangle in Histogram"],
            ["7", "Linked lists and heaps", "Reverse in place, top K, merge sorted lists, running median", "Reverse Nodes in k-Group, Merge k Sorted Lists, Top K Frequent, Find Median from Data Stream"],
            ["8", "Trees: BFS and DFS", "Levels, paths, subtrees, BST order", "Level Order Traversal, Validate BST, Lowest Common Ancestor, Max Path Sum"],
            ["9", "Graphs: BFS, DFS, topological sort, union find", "Grids, dependencies, connected components", "Number of Islands, Course Schedule, Rotting Oranges, Redundant Connection"],
            ["10", "Weighted graphs", "Cheapest / shortest path, connect everything", "Network Delay Time, Cheapest Flights Within K Stops, Min Cost to Connect Points"],
            ["11", "Backtracking and tries", "All combinations, permutations, word search", "Subsets, Permutations, Combination Sum, N-Queens, Word Search II"],
            ["12", "Dynamic programming", "Count ways, min/max, overlapping choices", "Coin Change, House Robber, LIS, LCS, Edit Distance, 0/1 Knapsack"],
            ["13", "Greedy, intervals and bits", "Local best choice, ranges, XOR tricks", "Jump Game, Merge Intervals, Meeting Rooms II, Single Number"],
        ] },

        { type: "h2", text: "How to approach any problem" },
        { type: "code", lang: "python", code: approach },
        { type: "p", text: "The brute force isn't wasted time. Almost every pattern in this series is a way of removing one specific kind of repeated work from it: re-scanning a window, re-searching a sorted array, re-solving the same subproblem." },

        { type: "h2", text: "How to practise" },
        { type: "ul", items: [
            ["By pattern first", "solve three to five problems per pattern in a row so the template sticks."],
            ["Then mixed", "random problems train the harder skill: recognising which pattern to use."],
            ["Time-box", "if you're stuck for 30 to 40 minutes, read the solution, then re-solve it from scratch two days later."],
            ["Say it aloud", "explaining your reasoning is half of a real interview."],
        ] },
        { type: "p", text: "Next: two pointers and fast-and-slow pointers, the simplest way to turn O(n^2) pair searches into O(n)." },
    ],
};

export default post;
