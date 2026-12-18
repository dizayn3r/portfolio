// Solutions for the DSA Patterns Part 9 practice list that aren't already in the post, by LeetCode number.
export default {
    695: {
        time: "O(m * n)",
        space: "O(m * n)",
        code: `def max_area_of_island(grid):
    rows, cols = len(grid), len(grid[0])
    def area(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != 1:
            return 0
        grid[r][c] = 0                     # mark visited
        return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1)
    return max(area(r, c) for r in range(rows) for c in range(cols))`,
    },
    417: {
        time: "O(m * n)",
        space: "O(m * n)",
        code: `def pacific_atlantic(heights):
    rows, cols = len(heights), len(heights[0])
    def reach(starts):                     # cells that can drain to these borders
        seen, stack = set(starts), list(starts)
        while stack:
            r, c = stack.pop()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if (0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen
                        and heights[nr][nc] >= heights[r][c]):   # walk uphill
                    seen.add((nr, nc))
                    stack.append((nr, nc))
        return seen

    pacific = reach([(0, c) for c in range(cols)] + [(r, 0) for r in range(rows)])
    atlantic = reach([(rows - 1, c) for c in range(cols)] +
                     [(r, cols - 1) for r in range(rows)])
    return [list(cell) for cell in pacific & atlantic]`,
    },
    130: {
        time: "O(m * n)",
        space: "O(m * n)",
        code: `def solve(board):
    rows, cols = len(board), len(board[0])
    stack = [(r, c) for r in range(rows) for c in range(cols)
             if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == "O"]
    while stack:                           # mark every O connected to the border
        r, c = stack.pop()
        if 0 <= r < rows and 0 <= c < cols and board[r][c] == "O":
            board[r][c] = "S"
            stack += [(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)]
    for r in range(rows):
        for c in range(cols):
            board[r][c] = "O" if board[r][c] == "S" else "X"`,
    },
    286: {
        time: "O(m * n)",
        space: "O(m * n)",
        code: `from collections import deque

def walls_and_gates(rooms):
    EMPTY = 2147483647
    rows, cols = len(rooms), len(rooms[0])
    queue = deque((r, c) for r in range(rows) for c in range(cols) if rooms[r][c] == 0)
    while queue:                           # every gate spreads outward together
        r, c = queue.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] == EMPTY:
                rooms[nr][nc] = rooms[r][c] + 1    # first visit is the nearest gate
                queue.append((nr, nc))`,
    },
    547: {
        time: "O(n^2)",
        space: "O(n)",
        code: `def find_circle_num(is_connected):
    n = len(is_connected)
    seen = set()
    provinces = 0
    for start in range(n):
        if start in seen:
            continue
        provinces += 1                     # a city no earlier search reached
        seen.add(start)
        stack = [start]
        while stack:
            city = stack.pop()
            for other in range(n):
                if is_connected[city][other] and other not in seen:
                    seen.add(other)
                    stack.append(other)
    return provinces`,
    },
    721: {
        time: "O(N log N) for N emails",
        space: "O(N)",
        code: `from collections import defaultdict

def accounts_merge(accounts):
    parent = {}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    owner = {}
    for name, *emails in accounts:
        for email in emails:
            parent.setdefault(email, email)
            owner[email] = name
            parent[find(email)] = find(emails[0])   # same account: same group

    groups = defaultdict(list)
    for email in parent:
        groups[find(email)].append(email)
    return [[owner[root]] + sorted(group) for root, group in groups.items()]`,
    },
    269: {
        time: "O(total letters)",
        space: "O(1)",
        code: `from collections import deque

def alien_order(words):
    graph = {ch: set() for word in words for ch in word}
    indegree = {ch: 0 for ch in graph}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:                     # only the first difference tells us anything
                if y not in graph[x]:
                    graph[x].add(y)
                    indegree[y] += 1
                break
        else:
            if len(a) > len(b):
                return ""                  # "abc" before "ab" is impossible

    queue = deque(ch for ch in indegree if indegree[ch] == 0)
    order = []
    while queue:
        ch = queue.popleft()
        order.append(ch)
        for nxt in graph[ch]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return "".join(order) if len(order) == len(graph) else ""   # leftover = cycle`,
    },
};
