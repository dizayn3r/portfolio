// Descriptions and examples for the DSA Patterns Part 4 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    1: {
        text: "Find the two numbers that add up to the target and return their indexes. Exactly one pair works.",
        input: "nums = [4, 9, 2, 6], target = 8",
        output: "[2, 3]",
    },
    217: {
        text: "Decide whether any number appears more than once.",
        input: "nums = [3, 8, 5, 3]",
        output: "true",
    },
    242: {
        text: "Decide whether two strings use exactly the same letters the same number of times.",
        input: "s = \"listen\", t = \"silent\"",
        output: "true",
    },
    49: {
        text: "Group together the words that are rearrangements of each other.",
        input: "words = [\"arc\", \"car\", \"dog\", \"god\", \"sun\"]",
        output: "[[\"arc\", \"car\"], [\"dog\", \"god\"], [\"sun\"]]",
    },
    347: {
        text: "Return the k numbers that appear most often, in any order.",
        input: "nums = [4, 4, 4, 7, 7, 9], k = 2",
        output: "[4, 7]",
    },
    128: {
        text: "Find the length of the longest run of consecutive values (such as 4, 5, 6), wherever they sit in the array, in O(n) time.",
        input: "nums = [10, 5, 3, 4, 20, 6]",
        output: "4",
    },
    238: {
        text: "For each position, return the product of all the other numbers, without using division.",
        input: "nums = [2, 3, 4, 5]",
        output: "[60, 40, 30, 24]",
    },
    303: {
        text: "Design a class that returns the sum of any range of an unchanging array, with both ends included. It will be queried many times.",
        input: "NumArray([3, 1, 4, 2]), sum_range(0, 2), sum_range(1, 3)",
        output: "8, 7",
    },
    560: {
        text: "Count the runs of consecutive numbers that add up to exactly k. Numbers can be negative.",
        input: "nums = [1, 2, -1, 3], k = 3",
        output: "2",
    },
    974: {
        text: "Count the runs of consecutive numbers whose sum is divisible by k.",
        input: "nums = [3, 1, 2, 6], k = 3",
        output: "6",
    },
    525: {
        text: "In an array of 0s and 1s, find the length of the longest run with as many 0s as 1s.",
        input: "nums = [1, 1, 0, 1, 0, 0, 0]",
        output: "6",
    },
    146: {
        text: "Design a cache that holds a fixed number of entries. When it is full, adding one throws out the entry used least recently. Both get and put take O(1) time, and get returns -1 for a missing key.",
        input: "LRUCache(2), put(1, 10), put(2, 20), get(1), put(3, 30), get(2)",
        output: "10, -1",
    },
};
