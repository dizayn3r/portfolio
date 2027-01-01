// Descriptions and examples for the DSA Patterns Part 10 practice list, by LeetCode number.
// The example outputs come from running the solutions.
export default {
    743: {
        text: "A signal starts at node k and travels along one-way links given as [from, to, time]. Return when the last of the n nodes receives it, or -1 if one never does.",
        input: "times = [[1, 2, 4], [1, 3, 1], [3, 2, 2]], n = 3, k = 1",
        output: "3",
    },
    1631: {
        text: "Walk from the top left to the bottom right of a grid of heights. A path's effort is its biggest height difference between neighbouring cells. Find the smallest effort.",
        input: "heights = [[1, 2, 6], [5, 3, 4]]",
        output: "1",
    },
    1514: {
        text: "Each two-way edge has a probability of success. Find the highest chance of getting from start to end, or 0 if there is no path.",
        input: "n = 3, edges = [[0, 1], [1, 2], [0, 2]], succ_prob = [0.5, 0.5, 0.2], start = 0, end = 2",
        output: "0.25",
    },
    787: {
        text: "Flights are given as [from, to, price]. Find the cheapest trip from src to dst with at most k stops, or -1 if there is none.",
        input: "n = 4, flights = [[0, 1, 100], [1, 2, 100], [2, 3, 100], [0, 3, 500]], src = 0, dst = 3, k = 1",
        output: "500",
    },
    1584: {
        text: "Joining two points costs the horizontal distance plus the vertical distance between them. Find the lowest total cost that connects every point.",
        input: "points = [[0, 0], [2, 1], [5, 1]]",
        output: "6",
    },
    1135: {
        text: "Each entry [a, b, cost] is a possible link between two of n cities. Find the lowest total cost that connects every city, or -1 if it can't be done.",
        input: "n = 3, connections = [[1, 2, 4], [2, 3, 2], [1, 3, 7]]",
        output: "6",
    },
    1334: {
        text: "Roads are given as [city, city, distance]. Find the city that can reach the fewest others within the distance threshold. On a tie, return the larger number.",
        input: "n = 4, edges = [[0, 1, 2], [1, 2, 2], [2, 3, 5]], distance_threshold = 4",
        output: "3",
    },
    778: {
        text: "The water level rises by 1 each time unit, and you can swim into a cell once the water is at least as high as it. Find the earliest time you can get from the top left to the bottom right.",
        input: "grid = [[0, 3], [2, 1]]",
        output: "2",
    },
    1368: {
        text: "Each cell has an arrow: 1 right, 2 left, 3 down, 4 up. Following it is free, and changing one costs 1. Find the lowest cost to get from the top left to the bottom right.",
        input: "grid = [[1, 1], [2, 2]]",
        output: "1",
    },
    332: {
        text: "Use every flight ticket [from, to] exactly once, starting at JFK. If several routes work, return the one that comes first alphabetically.",
        input: "tickets = [[\"JFK\", \"DEL\"], [\"DEL\", \"JFK\"], [\"JFK\", \"BOM\"]]",
        output: "[\"JFK\", \"DEL\", \"JFK\", \"BOM\"]",
    },
};
