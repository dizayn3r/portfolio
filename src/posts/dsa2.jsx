// DSA Patterns series, Part 2. Content only: the title, date and other details are in ./index.js.
import { TwoPointersDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part2";
import moreSolutions from "./dsaSolutions/part2";

const twoSum2 = `# 167. Two Sum II: sorted input, find two numbers that add to target.
def two_sum(numbers, target):
    lo, hi = 0, len(numbers) - 1
    while lo < hi:
        s = numbers[lo] + numbers[hi]
        if s == target:
            return [lo + 1, hi + 1]
        if s < target:
            lo += 1   # need a bigger sum: only moving lo can help
        else:
            hi -= 1   # need a smaller sum
    return []
# Time O(n), space O(1)`;

const threeSum = `# 15. 3Sum: all unique triplets that sum to zero.
def three_sum(nums):
    nums.sort()
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue                      # skip duplicate first numbers
        lo, hi = i + 1, len(nums) - 1
        while lo < hi:
            s = nums[i] + nums[lo] + nums[hi]
            if s < 0:
                lo += 1
            elif s > 0:
                hi -= 1
            else:
                result.append([nums[i], nums[lo], nums[hi]])
                lo += 1
                while lo < hi and nums[lo] == nums[lo - 1]:
                    lo += 1               # skip duplicate second numbers
    return result
# Time O(n^2), space O(1) beyond the output`;

const container = `# 11. Container With Most Water
def max_area(height):
    lo, hi, best = 0, len(height) - 1, 0
    while lo < hi:
        best = max(best, (hi - lo) * min(height[lo], height[hi]))
        # The shorter wall limits the area. Moving the taller one can only
        # shrink the width without raising the limit, so move the shorter one.
        if height[lo] < height[hi]:
            lo += 1
        else:
            hi -= 1
    return best`;

const trap = `# 42. Trapping Rain Water
def trap(height):
    lo, hi = 0, len(height) - 1
    left_max = right_max = water = 0
    while lo < hi:
        if height[lo] < height[hi]:
            left_max = max(left_max, height[lo])
            water += left_max - height[lo]    # bounded by the left side
            lo += 1
        else:
            right_max = max(right_max, height[hi])
            water += right_max - height[hi]
            hi -= 1
    return water`;

const cycle = `# 141 / 142. Linked List Cycle (and where it starts)
def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:                  # they met inside the cycle
            slow = head
            while slow is not fast:       # move both one step: they meet at the entry
                slow, fast = slow.next, fast.next
            return slow
    return None

# 876. Middle of the Linked List: when fast reaches the end, slow is in the middle.
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow`;

const removeDup = `# 26. Remove Duplicates from Sorted Array: read and write pointers.
def remove_duplicates(nums):
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[read - 1]:
            nums[write] = nums[read]
            write += 1
    return write`;

const solutions = {
    ...moreSolutions,
    167: { time: "O(n)", space: "O(1)", code: twoSum2 },
    15: { time: "O(n^2)", space: "O(1)", code: threeSum },
    11: { time: "O(n)", space: "O(1)", code: container },
    42: { time: "O(n)", space: "O(1)", code: trap },
    141: { time: "O(n)", space: "O(1)", code: `${cycle}

# 141 only asks whether there is a cycle:
def has_cycle(head):
    return detect_cycle(head) is not None` },
    142: { time: "O(n)", space: "O(1)", code: cycle },
};

const post = {
    blocks: [
        { type: "p", text: "Two pointers is usually the first pattern people learn, and it shows up everywhere: pair sums, palindromes, partitioning, merging, and cycle detection in linked lists. The idea is to replace a nested loop with two indexes that each move in one direction, so the total work is O(n)." },

        { type: "h2", text: "Three shapes of two pointers" },
        { type: "figure", Diagram: TwoPointersDiagram, caption: "Opposite ends moving inward, a read and a write pointer moving the same way, and fast and slow pointers on a linked list." },
        { type: "ul", items: [
            ["Opposite ends", "on sorted data or symmetric problems: pair sums, palindromes, containers."],
            ["Same direction", "a read pointer scans, a write pointer marks where to put the next kept element. For in-place filtering."],
            ["Fast and slow", "one pointer moves twice as fast. For cycles, middles and \"kth from the end\"."],
        ] },
        { type: "p", text: "Why does moving one pointer never skip the answer? In each step, one of the two current elements can be ruled out completely: no pair using it can be better. That's the argument to give in an interview." },

        { type: "h2", text: "Two Sum II" },
        { type: "code", lang: "python", code: twoSum2 },

        { type: "h2", text: "3Sum" },
        { type: "p", text: "Fix one number, then run Two Sum II on the rest. Sorting first makes both the two-pointer step and duplicate-skipping easy:" },
        { type: "code", lang: "python", code: threeSum },
        { type: "p", text: "The same idea extends to 4Sum: two nested fixed numbers plus two pointers, O(n^3)." },

        { type: "h2", text: "Container With Most Water" },
        { type: "code", lang: "python", code: container },

        { type: "h2", text: "Trapping Rain Water" },
        { type: "p", text: "Water above a bar is limited by the smaller of the tallest bars on each side. Process whichever side is lower, because its maximum is the one that limits the water:" },
        { type: "code", lang: "python", code: trap },

        { type: "h2", text: "Read and write pointers" },
        { type: "code", lang: "python", code: removeDup },
        { type: "p", text: "Move Zeroes, Remove Element and Sort Colors (the Dutch national flag problem, with three pointers) all use this shape." },

        { type: "h2", text: "Fast and slow pointers" },
        { type: "code", lang: "python", code: cycle },
        { type: "p", text: "Find the Duplicate Number (287) is the same algorithm in disguise: treat each value as a pointer to the next index, and the duplicate is where the cycle starts." },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["125. Valid Palindrome", "Easy", "Opposite ends, skip non-alphanumeric"],
            ["167. Two Sum II", "Medium", "Move the pointer that fixes the sum", "two-sum-ii-input-array-is-sorted"],
            ["15. 3Sum", "Medium", "Sort, fix one, two-pointer the rest"],
            ["11. Container With Most Water", "Medium", "Move the shorter wall"],
            ["42. Trapping Rain Water", "Hard", "Process the lower side"],
            ["75. Sort Colors", "Medium", "Three pointers: low, mid, high"],
            ["283. Move Zeroes", "Easy", "Read and write pointers"],
            ["141. Linked List Cycle", "Easy", "Fast and slow meet"],
            ["142. Linked List Cycle II", "Medium", "Reset one pointer to head"],
            ["287. Find the Duplicate Number", "Medium", "Values as next pointers"],
            ["19. Remove Nth Node From End", "Medium", "Give fast an n-step head start", "remove-nth-node-from-end-of-list"],
        ] },
        { type: "p", text: "Next: sliding window, two pointers' close relative for contiguous subarrays and substrings." },
    ],
};

export default post;
