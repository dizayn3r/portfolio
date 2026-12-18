// Descriptions and examples for the DSA Patterns Part 8 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    226: {
        text: "Mirror a binary tree by swapping the left and right child of every node.",
        input: "root = [4, 2, 7, 1, 3]",
        output: "[4, 7, 2, null, null, 3, 1]",
    },
    104: {
        text: "Count the nodes on the longest path from the root down to a leaf.",
        input: "root = [5, 3, 8, null, 4]",
        output: "3",
    },
    100: {
        text: "Decide whether two binary trees have the same shape and the same values.",
        input: "p = [1, 2, 3], q = [1, 2, null, 3]",
        output: "false",
    },
    572: {
        text: "Decide whether one tree appears inside another as a node together with everything below it.",
        input: "root = [5, 4, 8, 1, 2], sub_root = [4, 1, 2]",
        output: "true",
    },
    543: {
        text: "Find the longest path between any two nodes, counted in edges. It doesn't have to pass through the root.",
        input: "root = [1, 2, 3, 4, 5]",
        output: "3",
    },
    110: {
        text: "Decide whether, at every node, the heights of the left and right sides differ by at most 1.",
        input: "root = [1, 2, null, 3]",
        output: "false",
    },
    102: {
        text: "Return a tree's values level by level, left to right.",
        input: "root = [6, 2, 9, null, 4, 7]",
        output: "[[6], [2, 9], [4, 7]]",
    },
    199: {
        text: "Return the values you would see looking at a tree from its right side, top to bottom.",
        input: "root = [1, 2, 3, null, 5]",
        output: "[1, 3, 5]",
    },
    98: {
        text: "Decide whether a tree is a valid binary search tree: everything to the left of a node is smaller, and everything to the right is larger.",
        input: "root = [5, 2, 8, null, null, 4, 9]",
        output: "false",
    },
    230: {
        text: "Find the kth smallest value in a binary search tree.",
        input: "root = [5, 3, 8, 2, 4], k = 3",
        output: "4",
    },
    236: {
        text: "Find the deepest node that has both given nodes below it. A node counts as being below itself.",
        input: "root = [3, 5, 1, 6, 2], p = 6, q = 2",
        output: "5",
    },
    105: {
        text: "Rebuild a binary tree of unique values from its preorder and inorder traversals.",
        input: "preorder = [4, 2, 1, 3, 6], inorder = [1, 2, 3, 4, 6]",
        output: "[4, 2, 6, 1, 3]",
    },
    124: {
        text: "Find the largest sum along any connected path in a tree. The path needs at least one node and doesn't have to pass through the root.",
        input: "root = [-5, 4, 10, null, null, 6, 3]",
        output: "19",
    },
    297: {
        text: "Turn a binary tree into a string, and turn that string back into the same tree.",
        input: "root = [1, 2, 3, null, 4]",
        output: "[1, 2, 3, null, 4]",
    },
};
