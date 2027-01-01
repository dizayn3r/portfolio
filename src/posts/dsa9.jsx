// DSA Patterns series, Part 9. Content only: the title, date and other details are in ./index.js.
import { GraphPatternsDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part9";
import moreSolutions from "./dsaSolutions/part9";

const islands = `# 200. Number of Islands: DFS flood fill on a grid.
def num_islands(grid):
    rows, cols = len(grid), len(grid[0])

    def sink(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != "1":
            return
        grid[r][c] = "0"                  # mark visited
        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)

    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)
    return count`;

const oranges = `# 994. Rotting Oranges: multi-source BFS, one minute per level.
from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))      # every rotten orange starts at once
            elif grid[r][c] == 1:
                fresh += 1
    minutes = 0
    while queue and fresh:
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1
    return -1 if fresh else minutes`;

const clone = `# 133. Clone Graph: DFS with a map from old node to copy.
def clone_graph(node):
    copies = {}
    def dfs(n):
        if n in copies:
            return copies[n]
        copy = Node(n.val)
        copies[n] = copy                  # store before recursing: handles cycles
        copy.neighbors = [dfs(m) for m in n.neighbors]
        return copy
    return dfs(node) if node else None`;

const topo = `# 207 / 210. Course Schedule: Kahn's algorithm (BFS topological sort).
from collections import deque, defaultdict

def find_order(num_courses, prerequisites):
    graph = defaultdict(list)
    indegree = [0] * num_courses
    for course, pre in prerequisites:
        graph[pre].append(course)
        indegree[course] += 1

    queue = deque(c for c in range(num_courses) if indegree[c] == 0)
    order = []
    while queue:
        c = queue.popleft()
        order.append(c)
        for nxt in graph[c]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:        # all its prerequisites are done
                queue.append(nxt)
    return order if len(order) == num_courses else []   # leftover = cycle`;

const unionFind = `# Union find (disjoint set union) with path compression and union by size.
class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]   # path halving
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False                  # already connected
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True

# 684. Redundant Connection: the first edge that joins two already-connected nodes.
def find_redundant_connection(edges):
    dsu = DSU(len(edges) + 1)
    for a, b in edges:
        if not dsu.union(a, b):
            return [a, b]`;

const wordLadder = `# 127. Word Ladder: BFS over words, neighbours differ by one letter.
from collections import deque, defaultdict

def ladder_length(begin, end, words):
    if end not in words:
        return 0
    patterns = defaultdict(list)          # "h*t" -> ["hot", "hit"]
    for w in words:
        for i in range(len(w)):
            patterns[w[:i] + "*" + w[i + 1:]].append(w)
    queue, seen = deque([(begin, 1)]), {begin}
    while queue:
        word, steps = queue.popleft()
        if word == end:
            return steps
        for i in range(len(word)):
            for nxt in patterns[word[:i] + "*" + word[i + 1:]]:
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append((nxt, steps + 1))
    return 0`;

const solutions = {
    ...moreSolutions,
    200: { time: "O(m * n)", space: "O(m * n)", code: islands },
    133: { time: "O(V + E)", space: "O(V)", code: clone },
    994: { time: "O(m * n)", space: "O(m * n)", code: oranges },
    207: { time: "O(V + E)", space: "O(V + E)", code: `${topo}

# 207 only asks whether every course can be finished:
def can_finish(num_courses, prerequisites):
    return len(find_order(num_courses, prerequisites)) == num_courses` },
    210: { time: "O(V + E)", space: "O(V + E)", code: topo },
    684: { time: "O(n log n)", space: "O(n)", code: unionFind },
    127: { time: "O(n * L^2)", space: "O(n * L^2)", code: wordLadder },
};

const post = {
    blocks: [
        { type: "p", text: "Graph problems often don't say \"graph\". A grid, a list of prerequisites, a set of words that differ by one letter or a list of accounts with shared emails are all graphs. Once you see the nodes and edges, four tools cover almost everything: DFS, BFS, topological sort and union find." },

        { type: "h2", text: "Which tool when" },
        { type: "figure", Diagram: GraphPatternsDiagram, caption: "DFS for exploring and counting, BFS for shortest paths in unweighted graphs, topological sort for ordering dependencies, union find for merging groups." },
        { type: "p", text: "Build an adjacency list first (a dict of node → neighbours), unless the input is a grid, where the four directions are the edges. Always track visited nodes: graphs, unlike trees, have cycles." },

        { type: "h2", text: "DFS: flood fill and connected components" },
        { type: "code", lang: "python", code: islands },
        { type: "p", text: "Max Area of Island, Surrounded Regions and Pacific Atlantic Water Flow are the same flood fill. For Pacific Atlantic, start from the oceans and flow uphill, rather than from every cell." },
        { type: "code", lang: "python", code: clone },
        { type: "p", text: "Recursion depth in Python is limited to about 1,000 by default. For big grids, use an explicit stack or BFS." },

        { type: "h2", text: "BFS: shortest path in steps" },
        { type: "p", text: "BFS explores in rings of equal distance, so the first time it reaches a node is along a shortest path. Starting from several sources at once is just putting them all in the queue first:" },
        { type: "code", lang: "python", code: oranges },
        { type: "code", lang: "python", code: wordLadder },

        { type: "h2", text: "Topological sort" },
        { type: "p", text: "For anything with dependencies (courses, build steps, task order), process nodes whose prerequisites are all done. If some nodes are never processed, there's a cycle:" },
        { type: "code", lang: "python", code: topo },
        { type: "p", text: "Alien Dictionary (269) is a topological sort where you first derive the edges from adjacent words." },

        { type: "h2", text: "Union find" },
        { type: "p", text: "When edges arrive one by one and you need to know whether two things are connected, union find answers in nearly O(1):" },
        { type: "code", lang: "python", code: unionFind },
        { type: "p", text: "Number of Provinces, Accounts Merge and Graph Valid Tree (n − 1 edges, no redundant one) are all direct uses." },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["200. Number of Islands", "Medium", "Flood fill each new island"],
            ["695. Max Area of Island", "Medium", "Flood fill returns a size"],
            ["133. Clone Graph", "Medium", "Map old → copy before recursing"],
            ["417. Pacific Atlantic Water Flow", "Medium", "Search from the oceans inward"],
            ["130. Surrounded Regions", "Medium", "Save border-connected cells first"],
            ["994. Rotting Oranges", "Medium", "Multi-source BFS"],
            ["286. Walls and Gates", "Medium", "Multi-source BFS from gates"],
            ["207. Course Schedule", "Medium", "Topological sort finishes?"],
            ["210. Course Schedule II", "Medium", "Return the order"],
            ["547. Number of Provinces", "Medium", "Union find or DFS"],
            ["684. Redundant Connection", "Medium", "First union that fails"],
            ["721. Accounts Merge", "Medium", "Union emails"],
            ["127. Word Ladder", "Hard", "BFS with wildcard patterns"],
            ["269. Alien Dictionary", "Hard", "Derive edges, then topological sort"],
        ] },
        { type: "p", text: "Next: weighted graphs, with Dijkstra, Bellman-Ford and minimum spanning trees." },
    ],
};

export default post;
