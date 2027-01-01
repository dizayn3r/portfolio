// Solutions for the DSA Patterns Part 4 practice list that aren't already in the post, by LeetCode number.
export default {
    217: {
        time: "O(n)",
        space: "O(n)",
        code: `def contains_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    },
    242: {
        time: "O(n)",
        space: "O(1)",
        code: `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    for ch in t:
        if count.get(ch, 0) == 0:
            return False
        count[ch] -= 1
    return True`,
    },
    347: {
        time: "O(n)",
        space: "O(n)",
        code: `from collections import Counter

def top_k_frequent(nums, k):
    buckets = [[] for _ in range(len(nums) + 1)]   # index = frequency
    for value, freq in Counter(nums).items():
        buckets[freq].append(value)
    result = []
    for freq in range(len(nums), 0, -1):
        result.extend(buckets[freq])
        if len(result) >= k:
            return result[:k]`,
    },
    303: {
        time: "O(1) per query",
        space: "O(n)",
        code: `class NumArray:
    def __init__(self, nums):
        self.prefix = [0]
        for x in nums:
            self.prefix.append(self.prefix[-1] + x)

    def sum_range(self, left, right):
        return self.prefix[right + 1] - self.prefix[left]`,
    },
    974: {
        time: "O(n)",
        space: "O(k)",
        code: `def subarrays_div_by_k(nums, k):
    seen = {0: 1}                  # remainder -> how many prefixes had it
    running = count = 0
    for x in nums:
        running = (running + x) % k    # never negative in Python when k > 0
        count += seen.get(running, 0)  # equal remainders: the part between divides by k
        seen[running] = seen.get(running, 0) + 1
    return count`,
    },
    525: {
        time: "O(n)",
        space: "O(n)",
        code: `def find_max_length(nums):
    first = {0: -1}                # balance -> first index where it appeared
    balance = best = 0
    for i, x in enumerate(nums):
        balance += 1 if x == 1 else -1
        if balance in first:
            best = max(best, i - first[balance])   # zero-sum in between
        else:
            first[balance] = i
    return best`,
    },
};
