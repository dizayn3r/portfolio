// Solutions for the DSA Patterns Part 8 practice list that aren't already in the post, by LeetCode number.
export default {
    226: {
        time: "O(n)",
        space: "O(h)",
        code: `def invert_tree(root):
    if root:
        root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root`,
    },
    100: {
        time: "O(n)",
        space: "O(h)",
        code: `def is_same_tree(p, q):
    if not p or not q:
        return p is q              # equal only if both are None
    return (p.val == q.val and
            is_same_tree(p.left, q.left) and
            is_same_tree(p.right, q.right))`,
    },
    572: {
        time: "O(m * n)",
        space: "O(h)",
        code: `def is_subtree(root, sub_root):
    def same(p, q):
        if not p or not q:
            return p is q
        return p.val == q.val and same(p.left, q.left) and same(p.right, q.right)

    if not root:
        return False
    return (same(root, sub_root) or
            is_subtree(root.left, sub_root) or
            is_subtree(root.right, sub_root))`,
    },
    110: {
        time: "O(n)",
        space: "O(h)",
        code: `def is_balanced(root):
    def height(node):              # -1 means "already unbalanced"
        if not node:
            return 0
        left = height(node.left)
        if left == -1:
            return -1
        right = height(node.right)
        if right == -1 or abs(left - right) > 1:
            return -1
        return 1 + max(left, right)
    return height(root) != -1`,
    },
    199: {
        time: "O(n)",
        space: "O(n)",
        code: `from collections import deque

def right_side_view(root):
    result, queue = [], deque([root] if root else [])
    while queue:
        result.append(queue[-1].val)       # last node on this level
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
    return result`,
    },
    105: {
        time: "O(n)",
        space: "O(n)",
        code: `def build_tree(preorder, inorder):
    index = {v: i for i, v in enumerate(inorder)}
    values = iter(preorder)                # roots come out in preorder
    def build(lo, hi):
        if lo > hi:
            return None
        root = TreeNode(next(values))
        mid = index[root.val]
        root.left = build(lo, mid - 1)     # left first, to match preorder
        root.right = build(mid + 1, hi)
        return root
    return build(0, len(inorder) - 1)`,
    },
};
