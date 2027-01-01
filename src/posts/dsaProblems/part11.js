// Descriptions and examples for the DSA Patterns Part 11 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    78: {
        text: "Return every subset of an array of unique numbers, including the empty one.",
        input: "nums = [1, 2, 3]",
        output: "[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]",
    },
    90: {
        text: "Return every different subset of an array that may contain repeats.",
        input: "nums = [2, 1, 2]",
        output: "[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]",
    },
    46: {
        text: "Return every possible order of an array of unique numbers.",
        input: "nums = [1, 2, 3]",
        output: "[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]",
    },
    77: {
        text: "Return every way to choose k numbers from 1 to n.",
        input: "n = 4, k = 2",
        output: "[[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]",
    },
    39: {
        text: "Find every combination of the given unique numbers that adds up to the target. A number can be used more than once.",
        input: "candidates = [2, 3, 5], target = 8",
        output: "[[2, 2, 2, 2], [2, 3, 3], [3, 5]]",
    },
    40: {
        text: "Find every different combination that adds up to the target, using each number in the list at most once. The list may contain repeats.",
        input: "candidates = [2, 1, 3, 2, 4], target = 5",
        output: "[[1, 2, 2], [1, 4], [2, 3]]",
    },
    17: {
        text: "On a phone keypad, 2 stands for abc, 3 for def, and so on. Return every letter string the digits could stand for.",
        input: "digits = \"29\"",
        output: "[\"aw\", \"ax\", \"ay\", \"az\", \"bw\", \"bx\", \"by\", \"bz\", \"cw\", \"cx\", \"cy\", \"cz\"]",
    },
    131: {
        text: "Find every way to cut a string into pieces that are all palindromes.",
        input: "s = \"noon\"",
        output: "[[\"n\", \"o\", \"o\", \"n\"], [\"n\", \"oo\", \"n\"], [\"noon\"]]",
    },
    79: {
        text: "Decide whether a word can be spelled by moving between neighbouring cells of a letter grid, using each cell at most once.",
        input: "board = [[\"C\", \"A\", \"R\"], [\"O\", \"T\", \"S\"]], word = \"CATS\"",
        output: "true",
    },
    208: {
        text: "Design a trie: a structure that stores words and can check for a whole word or for a prefix.",
        input: "Trie(), insert(\"card\"), search(\"car\"), starts_with(\"car\"), search(\"card\")",
        output: "false, true, true",
    },
    211: {
        text: "Design a structure that stores words and supports searches in which a dot matches any single letter.",
        input: "WordDictionary(), add_word(\"map\"), add_word(\"cap\"), search(\".ap\"), search(\"m.n\")",
        output: "true, false",
    },
    51: {
        text: "Place n queens on an n by n board so that none attacks another. Return every arrangement.",
        input: "n = 4",
        output: "[[\".Q..\", \"...Q\", \"Q...\", \"..Q.\"], [\"..Q.\", \"Q...\", \"...Q\", \".Q..\"]]",
    },
    37: {
        text: "Fill in a 9 by 9 Sudoku so every row, column and 3 by 3 box contains 1 to 9. A dot is an empty cell. The example shows each row as one string, but the function takes a list of single characters per row.",
        input: "board = [\"53..7....\", \"6..195...\", \".98....6.\", \"8...6...3\", \"4..8.3..1\", \"7...2...6\", \".6....28.\", \"...419..5\", \"....8..79\"]",
        output: "[\"534678912\", \"672195348\", \"198342567\", \"859761423\", \"426853791\", \"713924856\", \"961537284\", \"287419635\", \"345286179\"]",
    },
    212: {
        text: "Return every word from a list that can be spelled by moving between neighbouring cells of a letter grid, using each cell at most once per word.",
        input: "board = [[\"c\", \"a\", \"t\"], [\"o\", \"r\", \"s\"]], words = [\"cat\", \"car\", \"star\", \"rat\"]",
        output: "[\"car\", \"cat\", \"rat\", \"star\"]",
    },
};
