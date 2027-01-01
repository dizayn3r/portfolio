// DSA Patterns series, Part 11. Content only: the title, date and other details are in ./index.js.
import { BacktrackingDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part11";
import moreSolutions from "./dsaSolutions/part11";

const template = `def backtrack(path, choices):
    if is_complete(path):
        result.append(path[:])      # copy: path keeps changing
        return
    for choice in choices:
        if not allowed(choice, path):
            continue                # prune
        path.append(choice)         # choose
        backtrack(path, next_choices(choice))   # explore
        path.pop()                  # un-choose`;

const subsets = `# 78. Subsets
def subsets(nums):
    result = []
    def backtrack(start, path):
        result.append(path[:])              # every path is a subset
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)          # only look forward: no repeats
            path.pop()
    backtrack(0, [])
    return result

# 90. Subsets II (with duplicates): sort, then skip equal siblings.
#     if i > start and nums[i] == nums[i - 1]: continue`;

const perms = `# 46. Permutations
def permute(nums):
    result = []
    def backtrack(path, used):
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i, x in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(x)
            backtrack(path, used)
            path.pop()
            used[i] = False
    backtrack([], [False] * len(nums))
    return result`;

const combSum = `# 39. Combination Sum: numbers can be reused.
def combination_sum(candidates, target):
    candidates.sort()
    result = []
    def backtrack(start, path, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining:
                break                        # sorted: everything after is too big
            path.append(candidates[i])
            backtrack(i, path, remaining - candidates[i])   # i, not i + 1: reuse allowed
            path.pop()
    backtrack(0, [], target)
    return result`;

const queens = `# 51. N-Queens
def solve_n_queens(n):
    result, cols, diag, anti = [], set(), set(), set()
    board = [["."] * n for _ in range(n)]
    def backtrack(r):
        if r == n:
            result.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or r - c in diag or r + c in anti:
                continue                     # attacked
            cols.add(c); diag.add(r - c); anti.add(r + c)
            board[r][c] = "Q"
            backtrack(r + 1)
            board[r][c] = "."
            cols.remove(c); diag.remove(r - c); anti.remove(r + c)
    backtrack(0)
    return result`;

const trie = `# 208. Implement Trie
class TrieNode:
    def __init__(self):
        self.children = {}
        self.word = None               # the full word ends here, if any

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.word = word

    def _walk(self, s):
        node = self.root
        for ch in s:
            node = node.children.get(ch)
            if not node:
                return None
        return node

    def search(self, word):
        node = self._walk(word)
        return bool(node and node.word)

    def starts_with(self, prefix):
        return self._walk(prefix) is not None`;

const wordSearch2 = `# 212. Word Search II: backtracking on the board, guided by a trie.
def find_words(board, words):
    trie = Trie()
    for w in words:
        trie.insert(w)
    rows, cols, found = len(board), len(board[0]), []

    def dfs(r, c, node):
        ch = board[r][c]
        nxt = node.children.get(ch)
        if not nxt:
            return                         # no word continues this way: prune
        if nxt.word:
            found.append(nxt.word)
            nxt.word = None                # report each word once
        board[r][c] = "#"                  # mark as used on this path
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != "#":
                dfs(nr, nc, nxt)
        board[r][c] = ch                   # restore

    for r in range(rows):
        for c in range(cols):
            dfs(r, c, trie.root)
    return found`;

const solutions = {
    ...moreSolutions,
    78: { time: "O(n * 2^n)", space: "O(n)", code: subsets },
    46: { time: "O(n * n!)", space: "O(n)", code: perms },
    39: { time: "exponential", space: "O(target)", code: combSum },
    208: { time: "O(L) per call", space: "O(total letters)", code: trie },
    51: { time: "O(n!)", space: "O(n^2)", code: queens },
    212: { time: "O(m * n * 3^L)", space: "O(total letters)", code: `${trie}

${wordSearch2}` },
};

const post = {
    blocks: [
        { type: "p", text: "When a problem asks for all combinations, permutations, subsets or arrangements, there's no shortcut: you have to generate them. Backtracking does it systematically by building one choice at a time and undoing it. Tries are the data structure that makes word-based backtracking fast." },

        { type: "h2", text: "Choose, explore, un-choose" },
        { type: "figure", Diagram: BacktrackingDiagram, caption: "Backtracking walks a tree of decisions depth-first. Pruning cuts whole branches that can't lead to a valid answer." },
        { type: "code", lang: "python", code: template },
        { type: "p", text: "The three variations to know: whether order matters (permutations vs combinations), whether elements can be reused (pass i instead of i + 1), and whether the input has duplicates (sort and skip equal siblings)." },

        { type: "h2", text: "Subsets" },
        { type: "code", lang: "python", code: subsets },

        { type: "h2", text: "Permutations" },
        { type: "code", lang: "python", code: perms },

        { type: "h2", text: "Combination Sum" },
        { type: "code", lang: "python", code: combSum },
        { type: "p", text: "Sorting enables the break: once one candidate is too big, every later one is too. Good pruning is what turns a timeout into an accepted solution." },

        { type: "h2", text: "N-Queens" },
        { type: "code", lang: "python", code: queens },
        { type: "p", text: "Sets for columns and both diagonals make each check O(1). Sudoku Solver (37) uses the same idea with row, column and box sets." },

        { type: "h2", text: "Tries" },
        { type: "p", text: "A trie stores words letter by letter, so all words with a shared prefix share a path. Prefix lookups cost O(length of the prefix), whatever the number of words:" },
        { type: "code", lang: "python", code: trie },

        { type: "h2", text: "Word Search II" },
        { type: "p", text: "Searching for each word separately repeats work. With all words in a trie, one board search finds them all, and stops as soon as no word continues the current path:" },
        { type: "code", lang: "python", code: wordSearch2 },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["78. Subsets", "Medium", "Record every path"],
            ["90. Subsets II", "Medium", "Sort, skip equal siblings"],
            ["46. Permutations", "Medium", "used[] array"],
            ["77. Combinations", "Medium", "Stop at size k"],
            ["39. Combination Sum", "Medium", "Reuse: recurse with i"],
            ["40. Combination Sum II", "Medium", "No reuse, skip duplicates"],
            ["17. Letter Combinations of a Phone Number", "Medium", "One digit per level"],
            ["131. Palindrome Partitioning", "Medium", "Cut only at palindromes"],
            ["79. Word Search", "Medium", "Mark and restore cells"],
            ["208. Implement Trie", "Medium", "Children map per node", "implement-trie-prefix-tree"],
            ["211. Add and Search Words", "Medium", "Trie + DFS for wildcards", "design-add-and-search-words-data-structure"],
            ["51. N-Queens", "Hard", "Column and diagonal sets"],
            ["37. Sudoku Solver", "Hard", "Row, column and box sets"],
            ["212. Word Search II", "Hard", "Board DFS guided by a trie"],
        ] },
        { type: "p", text: "Next: dynamic programming, where backtracking meets memory." },
    ],
};

export default post;
