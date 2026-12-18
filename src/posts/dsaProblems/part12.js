// Descriptions and examples for the DSA Patterns Part 12 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    70: {
        text: "You climb 1 or 2 steps at a time. Count the different ways to reach step n.",
        input: "n = 5",
        output: "8",
    },
    746: {
        text: "Each step has a cost you pay to climb 1 or 2 steps from it. Start on step 0 or 1 and find the lowest cost to get past the last step.",
        input: "cost = [10, 3, 5, 20, 4]",
        output: "12",
    },
    198: {
        text: "Houses in a row hold different amounts of money. Find the most you can take without robbing two neighbours.",
        input: "nums = [3, 8, 4, 2, 7]",
        output: "15",
    },
    213: {
        text: "Same as House Robber, but the houses form a circle, so the first and last are neighbours too.",
        input: "nums = [5, 1, 2, 6]",
        output: "7",
    },
    91: {
        text: "Letters are encoded as numbers, from A = 1 to Z = 26. Count the ways a string of digits can be decoded.",
        input: "s = \"1226\"",
        output: "5",
    },
    152: {
        text: "Find the largest product of any run of consecutive numbers.",
        input: "nums = [2, -3, 4, -1]",
        output: "24",
    },
    322: {
        text: "Find the fewest coins that add up to an amount, or -1 if it can't be done. Each coin can be used any number of times.",
        input: "coins = [1, 4, 5], amount = 13",
        output: "3",
    },
    518: {
        text: "Count the different combinations of coins that add up to an amount. Each coin can be used any number of times.",
        input: "amount = 6, coins = [1, 2, 5]",
        output: "5",
    },
    416: {
        text: "Decide whether an array can be split into two groups with equal sums.",
        input: "nums = [3, 1, 4, 2, 2]",
        output: "true",
    },
    300: {
        text: "Find the length of the longest increasing sequence you can get by deleting numbers without reordering the rest.",
        input: "nums = [4, 10, 3, 5, 8, 6]",
        output: "3",
    },
    139: {
        text: "Decide whether a string can be split completely into words from a list. Words can be reused.",
        input: "s = \"codecamp\", words = [\"code\", \"camp\", \"co\"]",
        output: "true",
    },
    62: {
        text: "A robot moves only right or down on an m by n grid. Count the paths from the top left to the bottom right.",
        input: "m = 3, n = 4",
        output: "10",
    },
    1143: {
        text: "Find the length of the longest sequence of characters that appears in both strings in the same order, not necessarily side by side.",
        input: "a = \"planet\", b = \"plate\"",
        output: "4",
    },
    309: {
        text: "Buy and sell a stock as often as you like, holding one share at a time. After each sale you must wait a day before buying again. Find the largest profit.",
        input: "prices = [2, 5, 1, 3, 6]",
        output: "6",
    },
    72: {
        text: "Find the fewest single-letter inserts, deletes and replacements that turn one word into another.",
        input: "a = \"kitten\", b = \"sitting\"",
        output: "3",
    },
    312: {
        text: "Bursting a balloon earns its number times its current left and right neighbours, with a missing neighbour counting as 1. Find the most coins from bursting them all.",
        input: "nums = [2, 4, 3]",
        output: "33",
    },
};
