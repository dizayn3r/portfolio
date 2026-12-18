// Descriptions and examples for the DSA Patterns Part 6 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    20: {
        text: "Decide whether every bracket in a string is closed by the same type of bracket and in the right order.",
        input: "s = \"{[()]}()\"",
        output: "true",
    },
    155: {
        text: "Design a stack that can also return its smallest value, with every operation in O(1) time.",
        input: "MinStack(), push(5), push(2), push(7), get_min(), pop(), pop(), top(), get_min()",
        output: "2, 5, 5",
    },
    150: {
        text: "Evaluate an arithmetic expression written with each operator after its two numbers. Division drops the fraction.",
        input: "tokens = [\"6\", \"2\", \"/\", \"4\", \"+\"]",
        output: "7",
    },
    394: {
        text: "Expand a string in which 3[ab] means \"ab\" three times. Brackets can be nested.",
        input: "s = \"2[x3[y]]z\"",
        output: "\"xyyyxyyyz\"",
    },
    22: {
        text: "List every valid way to arrange n pairs of round brackets.",
        input: "n = 3",
        output: "[\"((()))\", \"(()())\", \"(())()\", \"()(())\", \"()()()\"]",
    },
    496: {
        text: "For each number in nums1, find the first larger number to its right in nums2, or -1 if there is none. All of nums1 appears in nums2.",
        input: "nums1 = [2, 5], nums2 = [2, 1, 4, 5, 3]",
        output: "[4, -1]",
    },
    739: {
        text: "For each day, return how many days pass until a warmer one, or 0 if none comes.",
        input: "temps = [30, 28, 31, 29, 33]",
        output: "[2, 1, 2, 1, 0]",
    },
    853: {
        text: "Cars drive to the same target on a road with no overtaking, so a faster car that catches a slower one stays behind it as one fleet. Count the fleets that arrive.",
        input: "target = 10, position = [6, 2, 0], speed = [1, 3, 1]",
        output: "2",
    },
    901: {
        text: "Prices arrive one day at a time. For each, return how many days in a row, ending today, had a price no higher than today's.",
        input: "StockSpanner(), next(50), next(40), next(45), next(60)",
        output: "1, 1, 2, 4",
    },
    84: {
        text: "Each number is the height of a bar of width 1. Find the area of the largest rectangle that fits inside the bars.",
        input: "heights = [2, 4, 5, 3, 1]",
        output: "9",
    },
    239: {
        text: "A window of size k slides across an array one step at a time. Return the largest number in the window at each step.",
        input: "nums = [2, 5, 1, 4, 3, 6], k = 3",
        output: "[5, 5, 4, 6]",
    },
    42: {
        text: "Each number is the height of a bar of width 1. Work out how much rain water stays trapped between the bars.",
        input: "height = [3, 0, 1, 0, 2]",
        output: "5",
    },
};
