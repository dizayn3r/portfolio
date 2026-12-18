// DSA Patterns series, Part 10. Content only: the title, date and other details are in ./index.js.
import { DijkstraDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part10";
import moreSolutions from "./dsaSolutions/part10";

const dijkstra = `# 743. Network Delay Time: Dijkstra with a min-heap.
import heapq
from collections import defaultdict

def network_delay_time(times, n, k):
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))

    dist = {}
    heap = [(0, k)]                         # (distance so far, node)
    while heap:
        d, node = heapq.heappop(heap)
        if node in dist:
            continue                        # already settled with a shorter distance
        dist[node] = d
        for nxt, w in graph[node]:
            if nxt not in dist:
                heapq.heappush(heap, (d + w, nxt))
    return max(dist.values()) if len(dist) == n else -1
# Time O(E log V). Only valid when no edge weight is negative.`;

const effort = `# 1631. Path With Minimum Effort: Dijkstra where a path's cost is its biggest step.
import heapq

def minimum_effort_path(heights):
    rows, cols = len(heights), len(heights[0])
    best = [[float("inf")] * cols for _ in range(rows)]
    best[0][0] = 0
    heap = [(0, 0, 0)]
    while heap:
        effort, r, c = heapq.heappop(heap)
        if (r, c) == (rows - 1, cols - 1):
            return effort
        if effort > best[r][c]:
            continue
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                cost = max(effort, abs(heights[nr][nc] - heights[r][c]))
                if cost < best[nr][nc]:
                    best[nr][nc] = cost
                    heapq.heappush(heap, (cost, nr, nc))`;

const bellman = `# 787. Cheapest Flights Within K Stops: Bellman-Ford, limited to k + 1 edges.
def find_cheapest_price(n, flights, src, dst, k):
    cost = [float("inf")] * n
    cost[src] = 0
    for _ in range(k + 1):                  # each round allows one more flight
        new_cost = cost[:]                  # copy: use only last round's values
        for u, v, price in flights:
            if cost[u] + price < new_cost[v]:
                new_cost[v] = cost[u] + price
        cost = new_cost
    return -1 if cost[dst] == float("inf") else cost[dst]
# Time O(k * E). Bellman-Ford also handles negative weights.`;

const prim = `# 1584. Min Cost to Connect All Points: Prim's minimum spanning tree.
import heapq

def min_cost_connect_points(points):
    n = len(points)
    in_tree = set()
    heap = [(0, 0)]                         # (cost to connect, point)
    total = 0
    while len(in_tree) < n:
        cost, i = heapq.heappop(heap)
        if i in in_tree:
            continue
        in_tree.add(i)
        total += cost
        xi, yi = points[i]
        for j in range(n):
            if j not in in_tree:
                xj, yj = points[j]
                heapq.heappush(heap, (abs(xi - xj) + abs(yi - yj), j))
    return total`;

const kruskal = `# Kruskal's MST: sort edges, add each one that joins two separate groups.
def kruskal(n, edges):                      # edges: (weight, u, v)
    dsu = DSU(n)                            # from Part 9
    total = used = 0
    for w, u, v in sorted(edges):
        if dsu.union(u, v):
            total += w
            used += 1
            if used == n - 1:
                break
    return total`;

const zeroOne = `# 0-1 BFS: when weights are only 0 or 1, a deque replaces the heap.
from collections import deque

def zero_one_bfs(graph, start, n):
    dist = [float("inf")] * n
    dist[start] = 0
    dq = deque([start])
    while dq:
        u = dq.popleft()
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if w == 0:
                    dq.appendleft(v)        # free edge: same distance, go first
                else:
                    dq.append(v)
    return dist`;

const solutions = {
    ...moreSolutions,
    743: { time: "O(E log E)", space: "O(V + E)", code: dijkstra },
    1631: { time: "O(m * n * log(m * n))", space: "O(m * n)", code: effort },
    787: { time: "O(k * E)", space: "O(V)", code: bellman },
    1584: { time: "O(n^2 log n)", space: "O(n^2)", code: prim },
};

const post = {
    blocks: [
        { type: "p", text: "When edges have costs (travel time, price, effort), plain BFS no longer finds the shortest path, because fewer edges doesn't mean cheaper. This post covers the weighted-graph algorithms that come up in interviews: Dijkstra, Bellman-Ford, 0-1 BFS and minimum spanning trees." },

        { type: "h2", text: "Dijkstra" },
        { type: "figure", Diagram: DijkstraDiagram, caption: "Dijkstra always expands the cheapest unsettled node next. Once a node comes off the heap, its distance is final." },
        { type: "code", lang: "python", code: dijkstra },
        { type: "p", text: "Dijkstra works for any cost that never decreases along a path, not just sums. In Path With Minimum Effort, a path's cost is its largest single step:" },
        { type: "code", lang: "python", code: effort },

        { type: "h2", text: "Bellman-Ford" },
        { type: "p", text: "Bellman-Ford relaxes every edge, round after round. After i rounds, it knows the cheapest cost using at most i edges, which makes it the natural fit when the number of stops is limited:" },
        { type: "code", lang: "python", code: bellman },
        { type: "p", text: "Without a stop limit, n − 1 rounds are always enough for n nodes. If one more round still improves a distance, the graph has a negative cycle." },

        { type: "h2", text: "0-1 BFS" },
        { type: "code", lang: "python", code: zeroOne },
        { type: "p", text: "Minimum Cost to Make at Least One Valid Path in a Grid (1368) is the classic: following the arrow is free, changing it costs 1." },

        { type: "h2", text: "Minimum spanning trees" },
        { type: "p", text: "A different question: connect every node as cheaply as possible, not reach one node cheaply. Prim's grows one tree from a start node:" },
        { type: "code", lang: "python", code: prim },
        { type: "p", text: "Kruskal's sorts all edges and uses union find to skip edges that would form a cycle:" },
        { type: "code", lang: "python", code: kruskal },

        { type: "h2", text: "Choosing an algorithm" },
        { type: "table", head: ["Situation", "Algorithm", "Time"], rows: [
            ["Unweighted, fewest steps", "BFS", "O(V + E)"],
            ["Weights 0 or 1 only", "0-1 BFS", "O(V + E)"],
            ["Non-negative weights", "Dijkstra", "O(E log V)"],
            ["Negative weights or at most k edges", "Bellman-Ford", "O(V · E)"],
            ["All pairs, small n (≤ 400)", "Floyd–Warshall", "O(V^3)"],
            ["Connect everything cheaply", "Prim or Kruskal", "O(E log V)"],
        ] },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["743. Network Delay Time", "Medium", "Dijkstra, max of distances"],
            ["1631. Path With Minimum Effort", "Medium", "Dijkstra on max step"],
            ["1514. Path with Maximum Probability", "Medium", "Dijkstra with a max-heap"],
            ["787. Cheapest Flights Within K Stops", "Medium", "Bellman-Ford, k + 1 rounds"],
            ["1584. Min Cost to Connect All Points", "Medium", "Prim's MST"],
            ["1135. Connecting Cities With Minimum Cost", "Medium", "Kruskal's MST"],
            ["1334. City With Smallest Number of Neighbors", "Medium", "Floyd–Warshall", "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance"],
            ["778. Swim in Rising Water", "Hard", "Dijkstra on max height"],
            ["1368. Min Cost to Make a Valid Path", "Hard", "0-1 BFS", "minimum-cost-to-make-at-least-one-valid-path-in-a-grid"],
            ["332. Reconstruct Itinerary", "Hard", "Eulerian path (Hierholzer)"],
        ] },
        { type: "p", text: "Next: backtracking and tries, for generating every combination and searching words on a board." },
    ],
};

export default post;
