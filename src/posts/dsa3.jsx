// DSA Patterns series, Part 3. Content only: the title, date and other details are in ./index.js.
import { SlidingWindowDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part3";
import moreSolutions from "./dsaSolutions/part3";

const template = `# Variable-size window template
def longest_valid_window(s):
    state = {}            # whatever describes the window: counts, sum, etc.
    left = best = 0
    for right, ch in enumerate(s):
        add(state, ch)                    # 1. grow: include s[right]
        while not valid(state):           # 2. shrink until valid again
            remove(state, s[left])
            left += 1
        best = max(best, right - left + 1)  # 3. record the answer
    return best`;

const fixed = `# 643. Maximum Average Subarray I: fixed window of size k.
def find_max_average(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]   # slide: add one, drop one
        best = max(best, window)
    return best / k`;

const noRepeat = `# 3. Longest Substring Without Repeating Characters
def length_of_longest_substring(s):
    last_seen = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1      # jump past the previous copy
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best
# Time O(n), space O(size of alphabet)`;

const replacement = `# 424. Longest Repeating Character Replacement
def character_replacement(s, k):
    count = {}
    left = max_freq = best = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        max_freq = max(max_freq, count[ch])
        # Characters to change = window length - most common character count.
        while (right - left + 1) - max_freq > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`;

const minWindow = `# 76. Minimum Window Substring
from collections import Counter

def min_window(s, t):
    need = Counter(t)
    missing = len(t)                  # characters of t still not covered
    left = 0
    best = (0, float("inf"))
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:           # window is valid: try to shrink it
            if right - left < best[1] - best[0]:
                best = (left, right)
            need[s[left]] += 1
            if need[s[left]] > 0:
                missing += 1          # we just dropped a needed character
            left += 1
    return "" if best[1] == float("inf") else s[best[0]:best[1] + 1]`;

const atMost = `# 992. Subarrays with K Different Integers
# Trick: exactly(k) = at_most(k) - at_most(k - 1)
def subarrays_with_k_distinct(nums, k):
    def at_most(k):
        count, left, total = {}, 0, 0
        for right, x in enumerate(nums):
            count[x] = count.get(x, 0) + 1
            while len(count) > k:
                count[nums[left]] -= 1
                if count[nums[left]] == 0:
                    del count[nums[left]]
                left += 1
            total += right - left + 1   # every window ending at right
        return total
    return at_most(k) - at_most(k - 1)`;

const solutions = {
    ...moreSolutions,
    643: { time: "O(n)", space: "O(1)", code: fixed },
    3: { time: "O(n)", space: "O(alphabet)", code: noRepeat },
    424: { time: "O(n)", space: "O(alphabet)", code: replacement },
    76: { time: "O(m + n)", space: "O(alphabet)", code: minWindow },
    992: { time: "O(n)", space: "O(k)", code: atMost },
};

const post = {
    blocks: [
        { type: "p", text: "Whenever a problem asks for the longest, shortest or count of contiguous subarrays or substrings that satisfy a condition, think sliding window. Instead of checking every one of the O(n^2) windows, you grow the window on the right and shrink it on the left, touching each element at most twice." },

        { type: "h2", text: "How the window moves" },
        { type: "figure", Diagram: SlidingWindowDiagram, caption: "The right edge always moves forward. The left edge moves forward only when the window breaks the rule. Each index enters and leaves once, so the whole scan is O(n)." },
        { type: "p", text: "It works when shrinking a valid window keeps it valid (or growing an invalid one keeps it invalid). If negative numbers break that, as in subarray sums with negatives, use prefix sums instead (Part 4)." },

        { type: "h2", text: "The template" },
        { type: "code", lang: "python", code: template },

        { type: "h2", text: "Fixed-size windows" },
        { type: "code", lang: "python", code: fixed },

        { type: "h2", text: "Longest Substring Without Repeating Characters" },
        { type: "code", lang: "python", code: noRepeat },

        { type: "h2", text: "Longest Repeating Character Replacement" },
        { type: "code", lang: "python", code: replacement },
        { type: "p", text: "A subtle point: max_freq never decreases when the window shrinks. That's fine, because the answer only improves when a larger max_freq appears." },

        { type: "h2", text: "Minimum Window Substring" },
        { type: "p", text: "For \"shortest\" problems, flip the template: grow until the window is valid, then shrink while it stays valid, recording the answer each time:" },
        { type: "code", lang: "python", code: minWindow },

        { type: "h2", text: "Counting windows: exactly K" },
        { type: "p", text: "\"Exactly K\" is hard to maintain directly. \"At most K\" is easy, and the difference of two at-most counts gives exactly K:" },
        { type: "code", lang: "python", code: atMost },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["121. Best Time to Buy and Sell Stock", "Easy", "Track the lowest price so far"],
            ["643. Maximum Average Subarray I", "Easy", "Fixed window"],
            ["3. Longest Substring Without Repeating Characters", "Medium", "Jump left past the duplicate"],
            ["424. Longest Repeating Character Replacement", "Medium", "Length minus most frequent ≤ k"],
            ["567. Permutation in String", "Medium", "Fixed window of counts"],
            ["438. Find All Anagrams in a String", "Medium", "Same as 567, collect all starts"],
            ["209. Minimum Size Subarray Sum", "Medium", "Shrink while sum ≥ target"],
            ["1004. Max Consecutive Ones III", "Medium", "At most k zeros in the window"],
            ["76. Minimum Window Substring", "Hard", "Grow until valid, shrink while valid"],
            ["239. Sliding Window Maximum", "Hard", "Monotonic deque (Part 6)"],
            ["992. Subarrays with K Different Integers", "Hard", "at_most(k) − at_most(k − 1)"],
        ] },
        { type: "p", text: "Next: hashing and prefix sums, for lookups in O(1) and subarray sums with negative numbers." },
    ],
};

export default post;
