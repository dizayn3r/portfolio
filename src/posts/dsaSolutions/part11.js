// Solutions for the DSA Patterns Part 11 practice list that aren't already in the post, by LeetCode number.
export default {
    90: {
        time: "O(n * 2^n)",
        space: "O(n)",
        code: `def subsets_with_dup(nums):
    nums.sort()
    result = []
    def backtrack(start, path):
        result.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue                   # this value was already tried here
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop()
    backtrack(0, [])
    return result`,
    },
    77: {
        time: "O(k * C(n, k))",
        space: "O(k)",
        code: `def combine(n, k):
    result = []
    def backtrack(start, path):
        if len(path) == k:
            result.append(path[:])
            return
        still_needed = k - len(path)
        for x in range(start, n - still_needed + 2):   # leave enough numbers
            path.append(x)
            backtrack(x + 1, path)
            path.pop()
    backtrack(1, [])
    return result`,
    },
    40: {
        time: "O(n * 2^n)",
        space: "O(n)",
        code: `def combination_sum2(candidates, target):
    candidates.sort()
    result = []
    def backtrack(start, path, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining:
                break
            if i > start and candidates[i] == candidates[i - 1]:
                continue                   # skip equal siblings
            path.append(candidates[i])
            backtrack(i + 1, path, remaining - candidates[i])   # i + 1: no reuse
            path.pop()
    backtrack(0, [], target)
    return result`,
    },
    17: {
        time: "O(n * 4^n)",
        space: "O(n)",
        code: `def letter_combinations(digits):
    if not digits:
        return []
    letters = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl",
               "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    result = []
    def backtrack(i, path):
        if i == len(digits):
            result.append("".join(path))
            return
        for ch in letters[digits[i]]:
            path.append(ch)
            backtrack(i + 1, path)
            path.pop()
    backtrack(0, [])
    return result`,
    },
    131: {
        time: "O(n * 2^n)",
        space: "O(n)",
        code: `def partition(s):
    result = []
    def backtrack(start, path):
        if start == len(s):
            result.append(path[:])
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:       # only cut off palindromes
                path.append(piece)
                backtrack(end, path)
                path.pop()
    backtrack(0, [])
    return result`,
    },
    79: {
        time: "O(m * n * 3^L)",
        space: "O(L)",
        code: `def exist(board, word):
    rows, cols = len(board), len(board[0])
    def dfs(r, c, i):
        if i == len(word):
            return True
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[i]:
            return False
        board[r][c] = "#"                  # used on this path
        found = (dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or
                 dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1))
        board[r][c] = word[i]              # restore
        return found
    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))`,
    },
    211: {
        time: "O(L) add, O(26^L) worst search",
        space: "O(total letters)",
        code: `class WordDictionary:
    def __init__(self):
        self.root = {}                     # nested dicts; "$" marks a word's end

    def add_word(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True

    def search(self, word):
        def dfs(node, i):
            if i == len(word):
                return "$" in node
            if word[i] == ".":             # wildcard: try every child
                return any(dfs(child, i + 1)
                           for ch, child in node.items() if ch != "$")
            return word[i] in node and dfs(node[word[i]], i + 1)
        return dfs(self.root, 0)`,
    },
    37: {
        time: "O(9^empty cells) worst",
        space: "O(1)",
        code: `def solve_sudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empty = []
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == ".":
                empty.append((r, c))
            else:
                rows[r].add(d); cols[c].add(d); boxes[r // 3 * 3 + c // 3].add(d)

    def backtrack(i):
        if i == len(empty):
            return True
        r, c = empty[i]
        box = boxes[r // 3 * 3 + c // 3]
        for d in "123456789":
            if d in rows[r] or d in cols[c] or d in box:
                continue
            board[r][c] = d
            rows[r].add(d); cols[c].add(d); box.add(d)
            if backtrack(i + 1):
                return True
            rows[r].remove(d); cols[c].remove(d); box.remove(d)
        board[r][c] = "."
        return False
    backtrack(0)`,
    },
};
