// DSA Patterns series, Part 5. Content only: the title, date and other details are in ./index.js.
import { BinarySearchDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part5";
import moreSolutions from "./dsaSolutions/part5";

const template = `# The one template: find the first index where condition(i) is True.
# Works whenever the condition is False, False, ..., True, True (monotonic).
def first_true(lo, hi, condition):
    while lo < hi:
        mid = (lo + hi) // 2
        if condition(mid):
            hi = mid          # mid might be the answer: keep it
        else:
            lo = mid + 1      # mid is definitely not the answer
    return lo                 # lo == hi: the first True (or hi if none)

# Classic search: first index with nums[i] >= target
i = first_true(0, len(nums), lambda i: nums[i] >= target)
found = i < len(nums) and nums[i] == target`;

const rotated = `# 33. Search in Rotated Sorted Array
def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:                 # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                                     # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`;

const findMin = `# 153. Find Minimum in Rotated Sorted Array
def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1      # the drop is to the right of mid
        else:
            hi = mid          # mid could be the minimum
    return nums[lo]`;

const koko = `# 875. Koko Eating Bananas: binary search on the answer.
import math

def min_eating_speed(piles, h):
    def can_finish(speed):
        return sum(math.ceil(p / speed) for p in piles) <= h

    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_finish(mid):
            hi = mid          # works: try slower
        else:
            lo = mid + 1      # too slow
    return lo
# Time O(n log max(piles))`;

const matrix = `# 74. Search a 2D Matrix: treat it as one sorted array.
def search_matrix(matrix, target):
    rows, cols = len(matrix), len(matrix[0])
    lo, hi = 0, rows * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // cols][mid % cols]
        if value == target:
            return True
        if value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`;

const median = `# 4. Median of Two Sorted Arrays, O(log(min(m, n))).
def find_median_sorted_arrays(a, b):
    if len(a) > len(b):
        a, b = b, a                               # binary search the shorter one
    m, n = len(a), len(b)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    while lo <= hi:
        i = (lo + hi) // 2                        # take i from a
        j = half - i                              # and the rest from b
        a_left = a[i - 1] if i > 0 else float("-inf")
        a_right = a[i] if i < m else float("inf")
        b_left = b[j - 1] if j > 0 else float("-inf")
        b_right = b[j] if j < n else float("inf")
        if a_left <= b_right and b_left <= a_right:   # correct partition
            if (m + n) % 2:
                return max(a_left, b_left)
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1`;

const solutions = {
    ...moreSolutions,
    74: { time: "O(log(m * n))", space: "O(1)", code: matrix },
    153: { time: "O(log n)", space: "O(1)", code: findMin },
    33: { time: "O(log n)", space: "O(1)", code: rotated },
    875: { time: "O(n log(max))", space: "O(1)", code: koko },
    4: { time: "O(log(min(m, n)))", space: "O(1)", code: median },
};

const post = {
    blocks: [
        { type: "p", text: "Binary search halves the search space each step, so a million items need only twenty checks. It's famous for off-by-one bugs, but with one template and one question (\"is the condition monotonic?\") it becomes routine. The bigger idea is that you can binary search over answers, not just arrays." },

        { type: "h2", text: "Think in terms of a condition" },
        { type: "figure", Diagram: BinarySearchDiagram, caption: "Turn the problem into a yes/no condition that is false and then true. Binary search finds the boundary, keeping the answer inside [lo, hi] at every step." },
        { type: "code", lang: "python", code: template },
        { type: "ul", items: [
            ["Invariant", "the answer is always in [lo, hi]. hi = mid keeps mid; lo = mid + 1 discards it."],
            ["Termination", "the range shrinks every step, so the loop always ends."],
            ["Overflow", "in Java or C++, use lo + (hi - lo) / 2."],
        ] },

        { type: "h2", text: "Rotated sorted arrays" },
        { type: "p", text: "After a rotation, at least one half around mid is always sorted. Check whether the target lies in that half:" },
        { type: "code", lang: "python", code: rotated },
        { type: "code", lang: "python", code: findMin },

        { type: "h2", text: "Binary search on the answer" },
        { type: "p", text: "When a problem asks for the minimum (or maximum) value that satisfies a condition, and if x works then anything larger also works, search over the possible answers:" },
        { type: "code", lang: "python", code: koko },
        { type: "p", text: "Capacity To Ship Packages, Split Array Largest Sum, Minimum Days to Make Bouquets and Magnetic Force Between Balls are all this exact shape: write can_do(x), then binary search x." },

        { type: "h2", text: "2D matrices" },
        { type: "code", lang: "python", code: matrix },
        { type: "p", text: "If rows and columns are sorted separately (240. Search a 2D Matrix II), start at the top-right corner instead: move left if too big, down if too small. That's O(m + n)." },

        { type: "h2", text: "The hard one: Median of Two Sorted Arrays" },
        { type: "p", text: "Binary search for how many elements to take from the shorter array so that everything on the left of the split is smaller than everything on the right:" },
        { type: "code", lang: "python", code: median },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["704. Binary Search", "Easy", "The template"],
            ["35. Search Insert Position", "Easy", "First index ≥ target"],
            ["34. First and Last Position", "Medium", "Two boundary searches", "find-first-and-last-position-of-element-in-sorted-array"],
            ["74. Search a 2D Matrix", "Medium", "Flatten the index"],
            ["153. Find Minimum in Rotated Sorted Array", "Medium", "Compare mid with hi"],
            ["33. Search in Rotated Sorted Array", "Medium", "One half is always sorted"],
            ["162. Find Peak Element", "Medium", "Climb towards the larger neighbour"],
            ["875. Koko Eating Bananas", "Medium", "Search the speed"],
            ["1011. Capacity To Ship Packages", "Medium", "Search the capacity", "capacity-to-ship-packages-within-d-days"],
            ["981. Time Based Key-Value Store", "Medium", "Search timestamps"],
            ["410. Split Array Largest Sum", "Hard", "Search the largest sum"],
            ["4. Median of Two Sorted Arrays", "Hard", "Search the partition"],
        ] },
        { type: "p", text: "Next: stacks and monotonic stacks, for brackets, next greater elements and histograms." },
    ],
};

export default post;
