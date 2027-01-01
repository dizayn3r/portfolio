// Solutions for the DSA Patterns Part 10 practice list that aren't already in the post, by LeetCode number.
export default {
    1514: {
        time: "O(E log V)",
        space: "O(V + E)",
        code: `import heapq
from collections import defaultdict

def max_probability(n, edges, succ_prob, start, end):
    graph = defaultdict(list)
    for (a, b), p in zip(edges, succ_prob):
        graph[a].append((b, p))
        graph[b].append((a, p))

    done = set()
    heap = [(-1.0, start)]                 # max-heap via negation
    while heap:
        p, node = heapq.heappop(heap)
        if node == end:
            return -p
        if node in done:
            continue
        done.add(node)
        for nxt, edge_p in graph[node]:
            if nxt not in done:
                heapq.heappush(heap, (p * edge_p, nxt))
    return 0.0`,
    },
    1135: {
        time: "O(E log E)",
        space: "O(V)",
        code: `def minimum_cost(n, connections):
    parent = list(range(n + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = used = 0
    for a, b, cost in sorted(connections, key=lambda e: e[2]):   # cheapest first
        ra, rb = find(a), find(b)
        if ra != rb:                       # skip edges that would form a cycle
            parent[ra] = rb
            total += cost
            used += 1
    return total if used == n - 1 else -1`,
    },
    1334: {
        time: "O(n^3)",
        space: "O(n^2)",
        code: `def find_the_city(n, edges, distance_threshold):
    dist = [[0 if i == j else float("inf") for j in range(n)] for i in range(n)]
    for a, b, w in edges:
        dist[a][b] = dist[b][a] = w
    for k in range(n):                     # allow k as a stop in between
        for i in range(n):
            for j in range(n):
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])

    best_city, best_count = -1, n
    for i in range(n):
        count = sum(dist[i][j] <= distance_threshold for j in range(n) if j != i)
        if count <= best_count:            # <= prefers the larger index on ties
            best_city, best_count = i, count
    return best_city`,
    },
    778: {
        time: "O(n^2 log n)",
        space: "O(n^2)",
        code: `import heapq

def swim_in_water(grid):
    n = len(grid)
    heap, seen = [(grid[0][0], 0, 0)], {(0, 0)}
    while heap:
        time, r, c = heapq.heappop(heap)
        if r == c == n - 1:
            return time
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                # A path is as slow as its highest cell.
                heapq.heappush(heap, (max(time, grid[nr][nc]), nr, nc))`,
    },
    1368: {
        time: "O(m * n)",
        space: "O(m * n)",
        code: `from collections import deque

def min_cost(grid):
    rows, cols = len(grid), len(grid[0])
    moves = {1: (0, 1), 2: (0, -1), 3: (1, 0), 4: (-1, 0)}
    dist = [[float("inf")] * cols for _ in range(rows)]
    dist[0][0] = 0
    dq = deque([(0, 0)])
    while dq:
        r, c = dq.popleft()
        for sign, (dr, dc) in moves.items():
            nr, nc = r + dr, c + dc
            cost = 0 if grid[r][c] == sign else 1     # following the arrow is free
            if (0 <= nr < rows and 0 <= nc < cols
                    and dist[r][c] + cost < dist[nr][nc]):
                dist[nr][nc] = dist[r][c] + cost
                if cost == 0:
                    dq.appendleft((nr, nc))
                else:
                    dq.append((nr, nc))
    return dist[-1][-1]`,
    },
    332: {
        time: "O(E log E)",
        space: "O(E)",
        code: `from collections import defaultdict

def find_itinerary(tickets):
    graph = defaultdict(list)
    for src, dst in sorted(tickets, reverse=True):
        graph[src].append(dst)             # pop() then gives the smallest name

    route, stack = [], ["JFK"]
    while stack:
        while graph[stack[-1]]:            # fly until there is no ticket left
            stack.append(graph[stack[-1]].pop())
        route.append(stack.pop())          # dead end: this stop goes last
    return route[::-1]`,
    },
};
