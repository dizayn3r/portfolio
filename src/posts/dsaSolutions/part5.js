// Solutions for the DSA Patterns Part 5 practice list that aren't already in the post, by LeetCode number.
export default {
    704: {
        time: "O(log n)",
        space: "O(1)",
        code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    },
    35: {
        time: "O(log n)",
        space: "O(1)",
        code: `def search_insert(nums, target):
    lo, hi = 0, len(nums)          # the answer can be len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
    34: {
        time: "O(log n)",
        space: "O(1)",
        code: `def search_range(nums, target):
    def first_at_least(x):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] >= x:
                hi = mid
            else:
                lo = mid + 1
        return lo

    start = first_at_least(target)
    if start == len(nums) or nums[start] != target:
        return [-1, -1]
    return [start, first_at_least(target + 1) - 1]`,
    },
    162: {
        time: "O(log n)",
        space: "O(1)",
        code: `def find_peak_element(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1           # uphill to the right: a peak must be there
        else:
            hi = mid               # mid is a peak, or one is to its left
    return lo`,
    },
    1011: {
        time: "O(n log(sum))",
        space: "O(1)",
        code: `def ship_within_days(weights, days):
    def can_ship(capacity):
        used, load = 1, 0
        for w in weights:
            if load + w > capacity:
                used, load = used + 1, 0
            load += w
        return used <= days

    lo, hi = max(weights), sum(weights)   # must at least carry the heaviest item
    while lo < hi:
        mid = (lo + hi) // 2
        if can_ship(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
    981: {
        time: "O(1) set, O(log n) get",
        space: "O(n)",
        code: `from bisect import bisect_right
from collections import defaultdict

class TimeMap:
    def __init__(self):
        self.times = defaultdict(list)     # timestamps arrive in increasing order
        self.values = defaultdict(list)

    def set(self, key, value, timestamp):
        self.times[key].append(timestamp)
        self.values[key].append(value)

    def get(self, key, timestamp):
        i = bisect_right(self.times[key], timestamp)   # first time after timestamp
        return self.values[key][i - 1] if i else ""`,
    },
    410: {
        time: "O(n log(sum))",
        space: "O(1)",
        code: `def split_array(nums, k):
    def parts_needed(limit):
        parts, total = 1, 0
        for x in nums:
            if total + x > limit:
                parts, total = parts + 1, 0
            total += x
        return parts

    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if parts_needed(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
};
