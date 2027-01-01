// DSA Patterns series, Part 4. Content only: the title, date and other details are in ./index.js.
import { PrefixSumDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part4";
import moreSolutions from "./dsaSolutions/part4";

const twoSum = `# 1. Two Sum: the most famous interview problem.
def two_sum(nums, target):
    seen = {}                         # value -> index
    for i, x in enumerate(nums):
        if target - x in seen:        # have we already met its partner?
            return [seen[target - x], i]
        seen[x] = i
# Time O(n), space O(n). Brute force is O(n^2).`;

const anagrams = `# 49. Group Anagrams
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        key = [0] * 26                 # letter counts: O(k) instead of sorting O(k log k)
        for ch in w:
            key[ord(ch) - ord("a")] += 1
        groups[tuple(key)].append(w)
    return list(groups.values())`;

const consecutive = `# 128. Longest Consecutive Sequence, in O(n) without sorting.
def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 not in values:        # only start counting at the start of a run
            length = 1
            while x + length in values:
                length += 1
            best = max(best, length)
    return best`;

const prefix = `# Prefix sums: prefix[i] = sum of nums[0..i-1]
prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)

# Sum of nums[i..j] in O(1):
range_sum = prefix[j + 1] - prefix[i]`;

const subarrayK = `# 560. Subarray Sum Equals K (works with negative numbers)
def subarray_sum(nums, k):
    count = 0
    running = 0
    seen = {0: 1}                     # prefix sum -> how many times we've seen it
    for x in nums:
        running += x
        # A subarray ending here sums to k if an earlier prefix equals running - k.
        count += seen.get(running - k, 0)
        seen[running] = seen.get(running, 0) + 1
    return count`;

const product = `# 238. Product of Array Except Self, without division.
def product_except_self(nums):
    n = len(nums)
    result = [1] * n
    left = 1
    for i in range(n):                # product of everything to the left
        result[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):    # times product of everything to the right
        result[i] *= right
        right *= nums[i]
    return result`;

const lru = `# 146. LRU Cache: hash map + ordering. OrderedDict gives both.
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)     # mark as most recently used
        return self.data[key]

    def put(self, key, value):
        self.data[key] = value
        self.data.move_to_end(key)
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)  # evict least recently used
# In an interview, be ready to build it from a dict + doubly linked list.`;

const solutions = {
    ...moreSolutions,
    1: { time: "O(n)", space: "O(n)", code: twoSum },
    49: { time: "O(n * k)", space: "O(n * k)", code: anagrams },
    128: { time: "O(n)", space: "O(n)", code: consecutive },
    238: { time: "O(n)", space: "O(1)", code: product },
    560: { time: "O(n)", space: "O(n)", code: subarrayK },
    146: { time: "O(1) per call", space: "O(capacity)", code: lru },
};

const post = {
    blocks: [
        { type: "p", text: "A hash map turns \"search the whole array again\" into an O(1) lookup. Prefix sums turn \"add up this range again\" into one subtraction. Between them, they remove the inner loop from a huge number of brute-force solutions." },

        { type: "h2", text: "Hashing: remember what you've seen" },
        { type: "code", lang: "python", code: twoSum },
        { type: "p", text: "The general move: as you scan, store something about each element, so that later elements can ask \"have I seen my partner?\" in O(1)." },

        { type: "h2", text: "Choosing a good key" },
        { type: "p", text: "Many problems come down to picking the right key, so that things that belong together hash to the same place:" },
        { type: "code", lang: "python", code: anagrams },

        { type: "h2", text: "Sets for O(1) membership" },
        { type: "code", lang: "python", code: consecutive },
        { type: "p", text: "The inner while loop looks like O(n^2), but each number is counted only once, as part of the run that starts at its smallest member. Total work is O(n)." },

        { type: "h2", text: "Prefix sums" },
        { type: "figure", Diagram: PrefixSumDiagram, caption: "Store running totals once. The sum of any range is then the difference of two prefix values." },
        { type: "code", lang: "python", code: prefix },

        { type: "h2", text: "Prefix sums plus a hash map" },
        { type: "p", text: "This combination is one of the most useful tricks in the whole series. It counts subarrays with a given sum, even with negative numbers where a sliding window fails:" },
        { type: "code", lang: "python", code: subarrayK },
        { type: "p", text: "Variations: replace the sum with a running count (equal 0s and 1s: treat 0 as −1), a remainder (subarrays divisible by k: store running % k), or XOR." },

        { type: "h2", text: "Prefix and suffix products" },
        { type: "code", lang: "python", code: product },

        { type: "h2", text: "Design: LRU Cache" },
        { type: "code", lang: "python", code: lru },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["1. Two Sum", "Easy", "Store value → index, look up the complement"],
            ["217. Contains Duplicate", "Easy", "Set"],
            ["242. Valid Anagram", "Easy", "Letter counts"],
            ["49. Group Anagrams", "Medium", "Counts tuple as key"],
            ["347. Top K Frequent Elements", "Medium", "Counts, then bucket sort or heap"],
            ["128. Longest Consecutive Sequence", "Medium", "Start only at run beginnings"],
            ["238. Product of Array Except Self", "Medium", "Prefix and suffix products"],
            ["303. Range Sum Query", "Easy", "Prefix sums", "range-sum-query-immutable"],
            ["560. Subarray Sum Equals K", "Medium", "Prefix sum counts in a map"],
            ["974. Subarray Sums Divisible by K", "Medium", "Store prefix % k"],
            ["525. Contiguous Array", "Medium", "0 → −1, longest zero-sum"],
            ["146. LRU Cache", "Medium", "Hash map + doubly linked list"],
        ] },
        { type: "p", text: "Next: binary search, including the version that searches over answers instead of arrays." },
    ],
};

export default post;
