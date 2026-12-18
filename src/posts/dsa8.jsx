// DSA Patterns series, Part 8. Content only: the title, date and other details are in ./index.js.
import { TreeTraversalDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part8";
import moreSolutions from "./dsaSolutions/part8";

const bfs = `# 102. Binary Tree Level Order Traversal
from collections import deque

def level_order(root):
    if not root:
        return []
    result, queue = [], deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):     # exactly the nodes on this level
            node = queue.popleft()
            level.append(node.val)
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(level)
    return result`;

const depth = `# 104. Maximum Depth: the simplest bottom-up DFS.
def max_depth(root):
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))

# 543. Diameter of Binary Tree: return one thing, track another.
def diameter_of_binary_tree(root):
    best = 0
    def height(node):
        nonlocal best
        if not node:
            return 0
        left, right = height(node.left), height(node.right)
        best = max(best, left + right)      # longest path through this node
        return 1 + max(left, right)         # what the parent needs
    height(root)
    return best`;

const maxPath = `# 124. Binary Tree Maximum Path Sum
def max_path_sum(root):
    best = float("-inf")
    def gain(node):
        nonlocal best
        if not node:
            return 0
        left = max(gain(node.left), 0)      # ignore negative branches
        right = max(gain(node.right), 0)
        best = max(best, node.val + left + right)   # path bending at this node
        return node.val + max(left, right)          # path continuing upward
    gain(root)
    return best`;

const validBst = `# 98. Validate Binary Search Tree: pass the allowed range down.
def is_valid_bst(node, low=float("-inf"), high=float("inf")):
    if not node:
        return True
    if not (low < node.val < high):
        return False
    return (is_valid_bst(node.left, low, node.val) and
            is_valid_bst(node.right, node.val, high))

# 230. Kth Smallest in a BST: in-order traversal visits values in sorted order.
def kth_smallest(root, k):
    stack = []
    while True:
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        k -= 1
        if k == 0:
            return root.val
        root = root.right`;

const lca = `# 236. Lowest Common Ancestor of a Binary Tree
def lowest_common_ancestor(root, p, q):
    if not root or root is p or root is q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right:
        return root           # p and q are on different sides
    return left or right

# 235. In a BST it's simpler: walk down until p and q split.`;

const serialize = `# 297. Serialize and Deserialize Binary Tree (preorder with null markers)
def serialize(root):
    out = []
    def dfs(node):
        if not node:
            out.append("#")
            return
        out.append(str(node.val))
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return ",".join(out)

def deserialize(data):
    values = iter(data.split(","))
    def build():
        v = next(values)
        if v == "#":
            return None
        node = TreeNode(int(v))
        node.left = build()
        node.right = build()
        return node
    return build()`;

const solutions = {
    ...moreSolutions,
    104: { time: "O(n)", space: "O(h)", code: depth },
    543: { time: "O(n)", space: "O(h)", code: depth },
    102: { time: "O(n)", space: "O(n)", code: bfs },
    98: { time: "O(n)", space: "O(h)", code: validBst },
    230: { time: "O(h + k)", space: "O(h)", code: validBst },
    236: { time: "O(n)", space: "O(h)", code: lca },
    124: { time: "O(n)", space: "O(h)", code: maxPath },
    297: { time: "O(n)", space: "O(n)", code: serialize },
};

const post = {
    blocks: [
        { type: "p", text: "Tree problems look varied, but nearly all of them are one of two traversals: breadth-first (level by level, with a queue) or depth-first (down one branch, with recursion). The skill is deciding what each recursive call should return." },

        { type: "h2", text: "Traversal orders" },
        { type: "figure", Diagram: TreeTraversalDiagram, caption: "BFS visits level by level. DFS goes deep first: preorder visits a node before its children, in-order between them (sorted order in a BST), postorder after them." },
        { type: "ul", items: [
            ["BFS", "levels, minimum depth, right side view, nearest anything."],
            ["Preorder", "copying or serializing a tree, passing information down (like a path so far)."],
            ["In-order", "anything about sorted order in a BST."],
            ["Postorder", "when a node needs answers from its children first: heights, sums, diameters."],
        ] },

        { type: "h2", text: "BFS template" },
        { type: "code", lang: "python", code: bfs },
        { type: "p", text: "Right Side View (199), Zigzag Level Order (103) and Minimum Depth (111) are small edits to this loop." },

        { type: "h2", text: "DFS: decide what to return" },
        { type: "code", lang: "python", code: depth },
        { type: "p", text: "Diameter shows the most important trick in tree problems: the value you return to your parent (a height) is different from the value you're optimising (a path through this node). Keep the answer in an outer variable and return what the parent needs." },
        { type: "code", lang: "python", code: maxPath },

        { type: "h2", text: "Binary search trees" },
        { type: "code", lang: "python", code: validBst },
        { type: "p", text: "A common wrong answer for Validate BST compares each node only with its children. The range has to come from all ancestors, which is why it's passed down." },

        { type: "h2", text: "Lowest Common Ancestor" },
        { type: "code", lang: "python", code: lca },

        { type: "h2", text: "Building and serializing" },
        { type: "code", lang: "python", code: serialize },
        { type: "p", text: "Construct Binary Tree from Preorder and Inorder (105) uses the same recursive build: the first preorder value is the root, and its position in the inorder list splits left from right." },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["226. Invert Binary Tree", "Easy", "Swap children, recurse"],
            ["104. Maximum Depth", "Easy", "1 + max of children", "maximum-depth-of-binary-tree"],
            ["100. Same Tree", "Easy", "Compare in parallel"],
            ["572. Subtree of Another Tree", "Easy", "Same Tree at every node"],
            ["543. Diameter of Binary Tree", "Easy", "Return height, track path"],
            ["110. Balanced Binary Tree", "Easy", "Height or −1 for unbalanced"],
            ["102. Level Order Traversal", "Medium", "Queue, one level per loop", "binary-tree-level-order-traversal"],
            ["199. Right Side View", "Medium", "Last node of each level", "binary-tree-right-side-view"],
            ["98. Validate BST", "Medium", "Pass a range down", "validate-binary-search-tree"],
            ["230. Kth Smallest in a BST", "Medium", "In-order, stop at k", "kth-smallest-element-in-a-bst"],
            ["236. Lowest Common Ancestor", "Medium", "Found on both sides → this node", "lowest-common-ancestor-of-a-binary-tree"],
            ["105. Build Tree from Preorder and Inorder", "Medium", "Root splits inorder", "construct-binary-tree-from-preorder-and-inorder-traversal"],
            ["124. Binary Tree Maximum Path Sum", "Hard", "Drop negative gains"],
            ["297. Serialize and Deserialize", "Hard", "Preorder with null markers", "serialize-and-deserialize-binary-tree"],
        ] },
        { type: "p", text: "Next: graphs. Trees are graphs without cycles, so the same BFS and DFS carry over, plus topological sort and union find." },
    ],
};

export default post;
