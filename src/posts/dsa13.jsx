// DSA Patterns series, Part 13. Content only: the title, date and other details are in ./index.js.
import { IntervalsDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part13";
import moreSolutions from "./dsaSolutions/part13";

const jump = `# 55. Jump Game: track the farthest reachable index.
def can_jump(nums):
    farthest = 0
    for i, step in enumerate(nums):
        if i > farthest:
            return False              # stuck before reaching i
        farthest = max(farthest, i + step)
    return True

# 45. Jump Game II: BFS by "levels" of reach, in O(n).
def jump(nums):
    jumps = end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == end:                  # used up this jump's range
            jumps += 1
            end = farthest
    return jumps`;

const gas = `# 134. Gas Station
def can_complete_circuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1                     # not enough fuel overall
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:                  # can't reach i + 1 from start, or from anything between
            start, tank = i + 1, 0
    return start`;

const kadane = `# 53. Maximum Subarray (Kadane's algorithm)
def max_sub_array(nums):
    best = current = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)   # extend, or start fresh if the past only hurts
        best = max(best, current)
    return best`;

const merge = `# 56. Merge Intervals
def merge(intervals):
    intervals.sort(key=lambda iv: iv[0])     # by start
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:           # overlaps the last one
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged

# 435. Non-overlapping Intervals: sort by END, keep the one that finishes first.
def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda iv: iv[1])
    removed, last_end = 0, float("-inf")
    for start, end in intervals:
        if start >= last_end:
            last_end = end
        else:
            removed += 1
    return removed`;

const rooms = `# 253. Meeting Rooms II: how many rooms at the busiest moment?
import heapq

def min_meeting_rooms(intervals):
    intervals.sort(key=lambda iv: iv[0])
    ends = []                                # end times of meetings in progress
    for start, end in intervals:
        if ends and ends[0] <= start:
            heapq.heappop(ends)              # a room freed up: reuse it
        heapq.heappush(ends, end)
    return len(ends)

# Sweep line alternative: +1 at each start, -1 at each end, take the max running sum.`;

const bits = `# Bit tricks worth knowing
x & 1             # is x odd?
x & (x - 1)       # clears the lowest set bit; 0 means x is a power of two
x & -x            # isolates the lowest set bit
x ^ x == 0        # XOR cancels pairs
x ^ 0 == x`;

const xorProblems = `# 136. Single Number: every number appears twice except one.
def single_number(nums):
    result = 0
    for x in nums:
        result ^= x                # pairs cancel, the single one remains
    return result

# 268. Missing Number: XOR indexes and values together.
def missing_number(nums):
    result = len(nums)
    for i, x in enumerate(nums):
        result ^= i ^ x
    return result

# 338. Counting Bits: bits(i) = bits(i >> 1) + (i & 1)
def count_bits(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i >> 1] + (i & 1)
    return dp`;

const solutions = {
    ...moreSolutions,
    53: { time: "O(n)", space: "O(1)", code: kadane },
    55: { time: "O(n)", space: "O(1)", code: jump },
    45: { time: "O(n)", space: "O(1)", code: jump },
    134: { time: "O(n)", space: "O(1)", code: gas },
    56: { time: "O(n log n)", space: "O(n)", code: merge },
    435: { time: "O(n log n)", space: "O(1)", code: merge },
    253: { time: "O(n log n)", space: "O(n)", code: rooms },
    136: { time: "O(n)", space: "O(1)", code: xorProblems },
    338: { time: "O(n)", space: "O(n)", code: xorProblems },
    268: { time: "O(n)", space: "O(1)", code: xorProblems },
};

const post = {
    blocks: [
        { type: "p", text: "The last part covers three smaller patterns that appear constantly. Greedy algorithms make the best local choice and never look back. Interval problems are almost always \"sort, then sweep\". Bit manipulation turns some problems into a single pass with O(1) memory." },

        { type: "h2", text: "Greedy: when the local best is globally best" },
        { type: "p", text: "Greedy is fast and short, but only correct when you can argue that the local choice never hurts. Before coding, try to find a counterexample. Coin change with coins 1, 3 and 4 and amount 6 is the classic: greedy picks 4 + 1 + 1, but 3 + 3 is better, so that problem needs DP (Part 12)." },
        { type: "code", lang: "python", code: jump },
        { type: "code", lang: "python", code: gas },
        { type: "code", lang: "python", code: kadane },
        { type: "p", text: "Kadane's algorithm is greedy and DP at once: the best subarray ending here either extends the previous one or starts fresh." },

        { type: "h2", text: "Intervals: sort, then sweep" },
        { type: "figure", Diagram: IntervalsDiagram, caption: "After sorting by start time, overlapping intervals sit next to each other, so one pass can merge them. Counting how many overlap at once tells you how many meeting rooms you need." },
        { type: "code", lang: "python", code: merge },
        { type: "p", text: "Sort by start to merge; sort by end to keep as many non-overlapping intervals as possible (the classic activity selection proof). Minimum Number of Arrows to Burst Balloons (452) is the same as 435." },
        { type: "code", lang: "python", code: rooms },

        { type: "h2", text: "Bit manipulation" },
        { type: "code", lang: "python", code: bits },
        { type: "code", lang: "python", code: xorProblems },
        { type: "p", text: "Subsets can also be generated with bits: for mask in range(1 << n), element i is included when mask >> i & 1. That's the basis of bitmask DP." },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["53. Maximum Subarray", "Medium", "Kadane"],
            ["55. Jump Game", "Medium", "Farthest reach"],
            ["45. Jump Game II", "Medium", "Levels of reach"],
            ["134. Gas Station", "Medium", "Reset start when the tank goes negative"],
            ["846. Hand of Straights", "Medium", "Start groups from the smallest card"],
            ["763. Partition Labels", "Medium", "Extend to each letter's last index"],
            ["678. Valid Parenthesis String", "Medium", "Track min and max open count"],
            ["56. Merge Intervals", "Medium", "Sort by start"],
            ["57. Insert Interval", "Medium", "Before, overlapping, after"],
            ["435. Non-overlapping Intervals", "Medium", "Sort by end"],
            ["253. Meeting Rooms II", "Medium", "Min-heap of end times"],
            ["136. Single Number", "Easy", "XOR everything"],
            ["191. Number of 1 Bits", "Easy", "x & (x − 1)"],
            ["338. Counting Bits", "Easy", "bits(i >> 1) + (i & 1)"],
            ["268. Missing Number", "Easy", "XOR indexes and values"],
            ["371. Sum of Two Integers", "Medium", "XOR plus carry"],
        ] },

        { type: "h2", text: "Wrapping up the series" },
        { type: "p", text: "Across thirteen parts we've covered every common pattern: two pointers, sliding windows, hashing and prefix sums, binary search, stacks, linked lists and heaps, trees, graphs, weighted graphs, backtracking and tries, dynamic programming, and greedy, intervals and bits. Go back to the table in Part 1 whenever a new problem looks unfamiliar: the clue column is there to help you find its pattern. Good luck with your interviews." },
    ],
};

export default post;
