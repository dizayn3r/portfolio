// Solutions for the DSA Patterns Part 3 practice list that aren't already in the post, by LeetCode number.
export default {
    121: {
        time: "O(n)",
        space: "O(1)",
        code: `def max_profit(prices):
    lowest, best = float("inf"), 0
    for price in prices:
        lowest = min(lowest, price)
        best = max(best, price - lowest)
    return best`,
    },
    567: {
        time: "O(n)",
        space: "O(1)",
        code: `from collections import Counter

def check_inclusion(p, s):
    need, window = Counter(p), Counter()
    for i, ch in enumerate(s):
        window[ch] += 1
        if i >= len(p):                   # keep the window at len(p)
            window[s[i - len(p)]] -= 1
        if window == need:                # missing keys count as 0 (Python 3.10+)
            return True
    return False`,
    },
    438: {
        time: "O(n)",
        space: "O(1)",
        code: `from collections import Counter

def find_anagrams(s, p):
    need, window = Counter(p), Counter()
    result = []
    for i, ch in enumerate(s):
        window[ch] += 1
        if i >= len(p):
            window[s[i - len(p)]] -= 1
        if window == need:                # missing keys count as 0 (Python 3.10+)
            result.append(i - len(p) + 1)
    return result`,
    },
    209: {
        time: "O(n)",
        space: "O(1)",
        code: `def min_sub_array_len(target, nums):
    left = total = 0
    best = float("inf")
    for right, x in enumerate(nums):
        total += x
        while total >= target:            # valid: record it, then try shorter
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best == float("inf") else best`,
    },
    1004: {
        time: "O(n)",
        space: "O(1)",
        code: `def longest_ones(nums, k):
    left = zeros = best = 0
    for right, x in enumerate(nums):
        zeros += x == 0
        while zeros > k:
            zeros -= nums[left] == 0
            left += 1
        best = max(best, right - left + 1)
    return best`,
    },
    239: {
        time: "O(n)",
        space: "O(k)",
        code: `from collections import deque

def max_sliding_window(nums, k):
    window = deque()                  # indexes, with decreasing values
    result = []
    for i, x in enumerate(nums):
        while window and nums[window[-1]] <= x:
            window.pop()              # can never be the max again
        window.append(i)
        if window[0] <= i - k:
            window.popleft()          # slid out of the window
        if i >= k - 1:
            result.append(nums[window[0]])
    return result`,
    },
};
