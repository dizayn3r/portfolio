// Descriptions and examples for the DSA Patterns Part 9 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    200: {
        text: "Count the islands in a grid where \"1\" is land and \"0\" is water. Land cells connect up, down, left and right.",
        input: "grid = [[\"1\", \"1\", \"0\"], [\"0\", \"0\", \"0\"], [\"1\", \"0\", \"1\"]]",
        output: "3",
    },
    695: {
        text: "Return the number of cells in the largest island in a grid of 1s (land) and 0s (water), or 0 if there is no land.",
        input: "grid = [[1, 1, 0], [0, 1, 0], [1, 0, 1]]",
        output: "3",
    },
    133: {
        text: "Make a completely separate copy of a connected graph, starting from one node. Below, the list at index i holds the neighbours of node i + 1.",
        input: "adjacency = [[2, 3], [1], [1]]",
        output: "[[2, 3], [1], [1]]",
    },
    417: {
        text: "Water flows to neighbouring cells of equal or lower height. The Pacific touches the top and left edges, the Atlantic the bottom and right. Return every cell that can reach both oceans.",
        input: "heights = [[1, 2, 3], [8, 9, 4], [7, 6, 5]]",
        output: "[[0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]]",
    },
    130: {
        text: "Turn every O that is completely surrounded by X into an X. An O on the border, or connected to one that is, stays.",
        input: "board = [[\"X\", \"X\", \"X\", \"O\"], [\"X\", \"O\", \"X\", \"X\"], [\"X\", \"X\", \"O\", \"O\"]]",
        output: "[[\"X\", \"X\", \"X\", \"O\"], [\"X\", \"X\", \"X\", \"X\"], [\"X\", \"X\", \"O\", \"O\"]]",
    },
    994: {
        text: "Each minute, rotten oranges (2) spoil the fresh ones (1) next to them. Return how many minutes pass until none are fresh, or -1 if some never spoil. 0 is an empty cell.",
        input: "grid = [[2, 1, 0], [1, 1, 1]]",
        output: "3",
    },
    286: {
        text: "In a grid, -1 is a wall, 0 is a gate and 2147483647 is an empty room. Fill each empty room with its distance to the nearest gate.",
        input: "rooms = [[2147483647, -1, 0], [2147483647, 2147483647, 2147483647]]",
        output: "[[4, -1, 0], [3, 2, 1]]",
    },
    207: {
        text: "Each pair [a, b] means course b must be taken before course a. Decide whether every course can be finished.",
        input: "num_courses = 2, prerequisites = [[1, 0], [0, 1]]",
        output: "false",
    },
    210: {
        text: "Each pair [a, b] means course b must be taken before course a. Return an order that finishes every course, or an empty list if there is none.",
        input: "num_courses = 4, prerequisites = [[1, 0], [2, 1], [3, 2]]",
        output: "[0, 1, 2, 3]",
    },
    547: {
        text: "A grid shows which cities are directly connected. Cities linked directly or through others form a province. Count the provinces.",
        input: "is_connected = [[1, 1, 0], [1, 1, 0], [0, 0, 1]]",
        output: "2",
    },
    684: {
        text: "A tree had one extra edge added to it. Return an edge that can be removed to make it a tree again, choosing the last one in the input if several work.",
        input: "edges = [[1, 2], [2, 3], [1, 3], [3, 4]]",
        output: "[1, 3]",
    },
    721: {
        text: "Each account is a name followed by emails. Accounts that share an email belong to the same person. Merge them, with each person's emails sorted.",
        input: "accounts = [[\"Asha\", \"a@x.com\", \"b@x.com\"], [\"Asha\", \"b@x.com\", \"c@x.com\"], [\"Ravi\", \"r@x.com\"]]",
        output: "[[\"Asha\", \"a@x.com\", \"b@x.com\", \"c@x.com\"], [\"Ravi\", \"r@x.com\"]]",
    },
    127: {
        text: "Change one word into another, one letter at a time, with every step in the word list. Return how many words the shortest chain has, including both ends, or 0 if there is none.",
        input: "begin = \"cat\", end = \"dog\", words = [\"cot\", \"cog\", \"dog\", \"car\"]",
        output: "4",
    },
    269: {
        text: "Words are sorted by the rules of an unknown alphabet. Return its letters in a valid order, or an empty string if the words contradict each other.",
        input: "words = [\"ba\", \"bc\", \"ac\", \"cab\"]",
        output: "\"bac\"",
    },
};
