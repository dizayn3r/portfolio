// Descriptions and examples for the DSA Patterns Part 13 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    53: {
        text: "Find the largest sum of any run of consecutive numbers. The run needs at least one number.",
        input: "nums = [3, -5, 4, 2, -1, 3]",
        output: "8",
    },
    55: {
        text: "Each number is the longest jump you can make from that position. Decide whether you can get from the first position to the last.",
        input: "nums = [2, 1, 0, 3]",
        output: "false",
    },
    45: {
        text: "Each number is the longest jump you can make from that position. Find the fewest jumps to the last position, which can always be reached.",
        input: "nums = [2, 4, 1, 1, 2, 1]",
        output: "2",
    },
    134: {
        text: "Stations form a circle. Each gives some gas, and driving to the next one costs some. Return the station from which you can drive the whole loop, starting with an empty tank, or -1 if there is none.",
        input: "gas = [2, 1, 5], cost = [3, 2, 1]",
        output: "2",
    },
    846: {
        text: "Decide whether a hand of cards can be split completely into groups of group_size consecutive values.",
        input: "hand = [3, 1, 2, 4, 3, 2], group_size = 3",
        output: "true",
    },
    763: {
        text: "Cut a string into as many pieces as possible so that no letter appears in more than one piece. Return the length of each piece.",
        input: "s = \"abacddce\"",
        output: "[3, 4, 1]",
    },
    678: {
        text: "A string contains brackets and stars, where each star can be an opening bracket, a closing bracket or nothing. Decide whether it can be balanced.",
        input: "s = \"(*))\"",
        output: "true",
    },
    56: {
        text: "Merge all the intervals that overlap.",
        input: "intervals = [[1, 4], [3, 6], [8, 10]]",
        output: "[[1, 6], [8, 10]]",
    },
    57: {
        text: "Intervals are sorted and don't overlap. Insert a new one, merging where needed.",
        input: "intervals = [[1, 2], [4, 6], [9, 11]], new = [5, 9]",
        output: "[[1, 2], [4, 11]]",
    },
    435: {
        text: "Find the fewest intervals to remove so that none of the rest overlap. Intervals that only touch are fine.",
        input: "intervals = [[1, 3], [2, 4], [3, 5]]",
        output: "1",
    },
    253: {
        text: "Given the start and end times of meetings, find how many rooms are needed to hold them all.",
        input: "intervals = [[9, 11], [10, 12], [11, 13]]",
        output: "2",
    },
    136: {
        text: "Every number appears twice except one. Find it in O(n) time with no extra memory.",
        input: "nums = [6, 3, 6, 8, 3]",
        output: "8",
    },
    191: {
        text: "Count the 1 bits in a number's binary form.",
        input: "n = 13",
        output: "3",
    },
    338: {
        text: "For every number from 0 to n, return how many 1 bits it has.",
        input: "n = 6",
        output: "[0, 1, 1, 2, 1, 2, 2]",
    },
    268: {
        text: "An array holds the numbers from 0 to n with one left out. Find the missing one.",
        input: "nums = [4, 0, 1, 3]",
        output: "2",
    },
    371: {
        text: "Add two integers without using + or -.",
        input: "a = 9, b = -4",
        output: "5",
    },
};
