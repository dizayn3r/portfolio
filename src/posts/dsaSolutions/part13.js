// Solutions for the DSA Patterns Part 13 practice list that aren't already in the post, by LeetCode number.
export default {
    846: {
        time: "O(n log n)",
        space: "O(n)",
        code: `from collections import Counter

def is_n_straight_hand(hand, group_size):
    count = Counter(hand)
    for card in sorted(count):             # the smallest card must start a group
        groups = count[card]
        if groups:
            for x in range(card, card + group_size):
                if count[x] < groups:
                    return False
                count[x] -= groups
    return True`,
    },
    763: {
        time: "O(n)",
        space: "O(1)",
        code: `def partition_labels(s):
    last = {ch: i for i, ch in enumerate(s)}
    result = []
    start = end = 0
    for i, ch in enumerate(s):
        end = max(end, last[ch])           # must reach this letter's last copy
        if i == end:
            result.append(i - start + 1)
            start = i + 1
    return result`,
    },
    678: {
        time: "O(n)",
        space: "O(1)",
        code: `def check_valid_string(s):
    low = high = 0                 # fewest and most brackets that could be open
    for ch in s:
        low += 1 if ch == "(" else -1
        high += -1 if ch == ")" else 1
        if high < 0:
            return False           # too many ")" even with every * as "("
        low = max(low, 0)
    return low == 0`,
    },
    57: {
        time: "O(n)",
        space: "O(n)",
        code: `def insert(intervals, new):
    result = []
    start, end = new
    for i, (s, e) in enumerate(intervals):
        if e < start:                      # entirely before
            result.append([s, e])
        elif s > end:                      # entirely after: the rest is unchanged
            return result + [[start, end]] + intervals[i:]
        else:                              # overlapping: absorb it
            start, end = min(start, s), max(end, e)
    return result + [[start, end]]`,
    },
    191: {
        time: "O(number of 1 bits)",
        space: "O(1)",
        code: `def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1                         # clears the lowest 1 bit
        count += 1
    return count`,
    },
    371: {
        time: "O(1)",
        space: "O(1)",
        code: `def get_sum(a, b):
    MASK = 0xFFFFFFFF                      # keep 32 bits: Python ints never overflow
    while b:
        a, b = (a ^ b) & MASK, ((a & b) << 1) & MASK   # sum without carry, carry
    return a if a <= 0x7FFFFFFF else ~(a ^ MASK)       # back to a signed number`,
    },
};
