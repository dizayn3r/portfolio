// Descriptions and examples for the DSA Patterns Part 2 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    125: {
        text: "Decide whether a string reads the same forwards and backwards, ignoring case and anything that isn't a letter or digit.",
        input: "s = \"Was it a car, or a cat I saw?\"",
        output: "true",
    },
    167: {
        text: "Given a sorted array, find the two numbers that add up to the target and return their positions, counting from 1. Exactly one pair works.",
        input: "numbers = [1, 3, 4, 8, 11], target = 12",
        output: "[1, 5]",
    },
    15: {
        text: "Find every unique set of three numbers in the array that adds up to zero.",
        input: "nums = [-2, 0, 1, 1, 2, -1]",
        output: "[[-2, 0, 2], [-2, 1, 1], [-1, 0, 1]]",
    },
    11: {
        text: "Each number is the height of a vertical line. Pick two lines that, with the x-axis, hold the most water, and return that amount.",
        input: "height = [3, 1, 6, 4, 5, 2]",
        output: "12",
    },
    42: {
        text: "Each number is the height of a bar of width 1. Work out how much rain water stays trapped between the bars.",
        input: "height = [3, 0, 1, 0, 2]",
        output: "5",
    },
    75: {
        text: "An array holds only 0, 1 and 2. Sort it in place, in one pass, without a library sort.",
        input: "nums = [1, 2, 0, 2, 1, 0]",
        output: "[0, 0, 1, 1, 2, 2]",
    },
    283: {
        text: "Move every zero to the end of the array in place, keeping the other numbers in the same order.",
        input: "nums = [0, 4, 0, 7, 5]",
        output: "[4, 7, 5, 0, 0]",
    },
    141: {
        text: "Decide whether a linked list loops back on itself. In the example, pos is the index the last node points to.",
        input: "head = [5, 8, 2, 9], pos = 1",
        output: "true",
    },
    142: {
        text: "Return the node where a linked list's loop begins, or null if there is no loop. In the example, pos is the index the last node points to.",
        input: "head = [5, 8, 2, 9], pos = 1",
        output: "8",
    },
    287: {
        text: "An array of n + 1 numbers uses only values from 1 to n, and one value is repeated. Find it without changing the array or using extra memory.",
        input: "nums = [4, 1, 3, 2, 3]",
        output: "3",
    },
    19: {
        text: "Remove the nth node counting from the end of a linked list and return the head.",
        input: "head = [1, 2, 3, 4, 5], n = 2",
        output: "[1, 2, 3, 5]",
    },
};
