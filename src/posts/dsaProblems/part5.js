// Descriptions and examples for the DSA Patterns Part 5 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    704: {
        text: "Find the index of a target in a sorted array, or -1 if it isn't there, in O(log n) time.",
        input: "nums = [2, 5, 7, 11, 16], target = 11",
        output: "3",
    },
    35: {
        text: "Return the index of a target in a sorted array or, if it is missing, the index where it would go.",
        input: "nums = [1, 4, 6, 9], target = 5",
        output: "2",
    },
    34: {
        text: "A sorted array can contain repeats. Return the first and last index of a target, or [-1, -1] if it is missing, in O(log n) time.",
        input: "nums = [2, 4, 4, 4, 9], target = 4",
        output: "[1, 3]",
    },
    74: {
        text: "Each row of a grid is sorted, and each row starts with a larger number than the previous row ended with. Decide whether a target is in the grid.",
        input: "matrix = [[1, 4, 7], [9, 12, 15]], target = 12",
        output: "true",
    },
    153: {
        text: "A sorted array of unique numbers was rotated, so some numbers moved from the front to the back. Find the smallest one in O(log n) time.",
        input: "nums = [6, 8, 9, 1, 3]",
        output: "1",
    },
    33: {
        text: "Find the index of a target in a sorted array that was rotated, or -1 if it is missing, in O(log n) time. All numbers are unique.",
        input: "nums = [6, 8, 9, 1, 3], target = 1",
        output: "3",
    },
    162: {
        text: "Find the index of any number that is larger than both of its neighbours, in O(log n) time. Positions outside the array count as minus infinity.",
        input: "nums = [1, 3, 7, 5, 2]",
        output: "2",
    },
    875: {
        text: "Koko eats up to a fixed number of bananas per hour, from one pile at a time. Find the slowest speed that finishes every pile within h hours.",
        input: "piles = [4, 9, 6], h = 5",
        output: "5",
    },
    1011: {
        text: "Packages must be shipped in order, some each day, without going over the ship's capacity. Find the smallest capacity that ships everything within the given days.",
        input: "weights = [3, 2, 4, 1, 5], days = 3",
        output: "5",
    },
    981: {
        text: "Design a store that saves values for a key at different times. A lookup returns the value saved at or most recently before the given time, or an empty string if there is none.",
        input: "TimeMap(), set(\"city\", \"Pune\", 1), set(\"city\", \"Delhi\", 5), get(\"city\", 3), get(\"city\", 8)",
        output: "\"Pune\", \"Delhi\"",
    },
    410: {
        text: "Split an array into k consecutive, non-empty parts so that the largest part's sum is as small as possible. Return that sum.",
        input: "nums = [4, 1, 7, 3, 5], k = 2",
        output: "12",
    },
    4: {
        text: "Find the median of two sorted arrays taken together, in logarithmic time.",
        input: "a = [1, 4, 9], b = [2, 6]",
        output: "4",
    },
};
