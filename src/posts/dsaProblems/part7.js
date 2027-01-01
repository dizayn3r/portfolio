// Descriptions and examples for the DSA Patterns Part 7 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    206: {
        text: "Reverse a linked list and return its new head.",
        input: "head = [1, 2, 3, 4]",
        output: "[4, 3, 2, 1]",
    },
    21: {
        text: "Merge two sorted linked lists into one sorted list by relinking their nodes.",
        input: "a = [1, 4, 6], b = [2, 4]",
        output: "[1, 2, 4, 4, 6]",
    },
    143: {
        text: "Reorder a linked list to run first, last, second, second to last, and so on, by moving nodes rather than changing values.",
        input: "head = [1, 2, 3, 4, 5]",
        output: "[1, 5, 2, 4, 3]",
    },
    2: {
        text: "Two linked lists hold the digits of two numbers, last digit first. Return their sum in the same form.",
        input: "a = [7, 5], b = [5, 6]",
        output: "[2, 2, 1]",
    },
    138: {
        text: "Each node of a linked list also has a random pointer to any node or to null. Make a completely separate copy. Each pair below is a node's value and the index its random pointer goes to.",
        input: "head = [[7, null], [3, 0], [9, 1]]",
        output: "[[7, null], [3, 0], [9, 1]]",
    },
    92: {
        text: "Reverse only the nodes from position left to position right, counting from 1.",
        input: "head = [1, 2, 3, 4, 5], left = 2, right = 4",
        output: "[1, 4, 3, 2, 5]",
    },
    25: {
        text: "Reverse a linked list k nodes at a time. If fewer than k are left at the end, leave them as they are.",
        input: "head = [1, 2, 3, 4, 5], k = 2",
        output: "[2, 1, 4, 3, 5]",
    },
    215: {
        text: "Find the kth largest number in an unsorted array, counting repeats.",
        input: "nums = [7, 2, 9, 4, 9], k = 3",
        output: "7",
    },
    347: {
        text: "Return the k numbers that appear most often, in any order.",
        input: "nums = [4, 4, 4, 7, 7, 9], k = 2",
        output: "[4, 7]",
    },
    973: {
        text: "Return the k points closest to (0, 0), in any order.",
        input: "points = [[3, 3], [1, -2], [0, 4]], k = 1",
        output: "[[1, -2]]",
    },
    621: {
        text: "Each task takes one slot, and two tasks with the same letter need at least n slots between them. Find the fewest slots that finish everything, counting idle ones.",
        input: "tasks = [\"A\", \"A\", \"A\", \"B\", \"B\"], n = 2",
        output: "7",
    },
    23: {
        text: "Merge k sorted linked lists into one sorted list.",
        input: "lists = [[1, 5], [2, 6], [3]]",
        output: "[1, 2, 3, 5, 6]",
    },
    295: {
        text: "Numbers arrive one at a time. Design a class that can return the median of everything so far at any point.",
        input: "MedianFinder(), add_num(4), add_num(9), find_median(), add_num(1), find_median()",
        output: "6.5, 4",
    },
};
