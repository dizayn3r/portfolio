// DSA Patterns series, Part 7. Content only: the title, date and other details are in ./index.js.
import { HeapsDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part7";
import moreSolutions from "./dsaSolutions/part7";

const reverse = `# 206. Reverse Linked List
def reverse_list(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next   # point back, then step forward
    return prev`;

const kGroup = `# 25. Reverse Nodes in k-Group
def reverse_k_group(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):                # is there a full group left?
            kth = kth.next
            if not kth:
                return dummy.next
        group_next = kth.next
        prev, curr = group_next, group_prev.next
        while curr is not group_next:     # reverse this group
            curr.next, prev, curr = prev, curr, curr.next
        first = group_prev.next           # was first, now last in the group
        group_prev.next = kth
        group_prev = first`;

const merge2 = `# 21. Merge Two Sorted Lists: the dummy head trick avoids special cases.
def merge_two_lists(a, b):
    dummy = tail = ListNode()
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`;

const kWay = `# 23. Merge k Sorted Lists: a min-heap of the current head of each list.
import heapq

def merge_k_lists(lists):
    heap = [(node.val, i, node) for i, node in enumerate(lists) if node]
    heapq.heapify(heap)                    # i breaks ties so nodes are never compared
    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next
# Time O(N log k) for N total nodes`;

const topK = `# 215. Kth Largest Element: keep a min-heap of size k.
import heapq

def find_kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)     # drop the smallest: it can't be in the top k
    return heap[0]                  # smallest of the top k = kth largest
# Time O(n log k). Quickselect gives O(n) on average.

# 347. Top K Frequent Elements: bucket sort is O(n).
from collections import Counter

def top_k_frequent(nums, k):
    buckets = [[] for _ in range(len(nums) + 1)]
    for value, freq in Counter(nums).items():
        buckets[freq].append(value)
    result = []
    for freq in range(len(buckets) - 1, 0, -1):
        result.extend(buckets[freq])
        if len(result) >= k:
            return result[:k]`;

const median = `# 295. Find Median from Data Stream: two heaps.
import heapq

class MedianFinder:
    def __init__(self):
        self.low = []     # max-heap (store negatives): smaller half
        self.high = []    # min-heap: larger half

    def add_num(self, num):
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))   # keep halves ordered
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))  # low may hold one extra

    def find_median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2`;

const solutions = {
    ...moreSolutions,
    206: { time: "O(n)", space: "O(1)", code: reverse },
    21: { time: "O(m + n)", space: "O(1)", code: merge2 },
    25: { time: "O(n)", space: "O(1)", code: kGroup },
    215: { time: "O(n log k)", space: "O(k)", code: topK },
    347: { time: "O(n)", space: "O(n)", code: topK },
    23: { time: "O(N log k)", space: "O(k)", code: kWay },
    295: { time: "O(log n) add / O(1) median", space: "O(n)", code: median },
};

const post = {
    blocks: [
        { type: "p", text: "Linked list problems test careful pointer handling more than clever ideas. Heaps solve a different family: whenever you repeatedly need the smallest or largest item from a changing collection. This post covers in-place reversal, merging, top K, K-way merge and the two-heaps pattern." },

        { type: "h2", text: "In-place reversal" },
        { type: "code", lang: "python", code: reverse },
        { type: "p", text: "Draw the three pointers (prev, curr, next) on paper before coding. Every reversal problem is this loop applied to part of the list:" },
        { type: "code", lang: "python", code: kGroup },

        { type: "h2", text: "The dummy head" },
        { type: "code", lang: "python", code: merge2 },
        { type: "p", text: "A dummy node before the real head removes the \"is this the first node?\" special case from merging, deleting and partitioning." },

        { type: "h2", text: "Heaps" },
        { type: "figure", Diagram: HeapsDiagram, caption: "A heap gives the min (or max) in O(1) and inserts or removes in O(log n). Two heaps split a stream into a smaller and a larger half, so the median sits on top." },
        { type: "p", text: "Python's heapq is a min-heap; push negated values for a max-heap. Clue words: k largest, k smallest, k closest, k most frequent, merge k sorted, schedule by earliest/cheapest." },

        { type: "h2", text: "Top K elements" },
        { type: "code", lang: "python", code: topK },
        { type: "p", text: "The counter-intuitive part: for the k largest, keep a min-heap. Its top is the weakest member of the current top k, which is exactly the one to evict." },

        { type: "h2", text: "K-way merge" },
        { type: "code", lang: "python", code: kWay },
        { type: "p", text: "Kth Smallest Element in a Sorted Matrix (378) and Find K Pairs with Smallest Sums (373) use the same heap of \"next candidate from each source\"." },

        { type: "h2", text: "Two heaps: Find Median from Data Stream" },
        { type: "code", lang: "python", code: median },
        { type: "p", text: "Sliding Window Median (480) and IPO (502) use two heaps too: one for what's available, one for what's chosen." },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["206. Reverse Linked List", "Easy", "prev, curr, next"],
            ["21. Merge Two Sorted Lists", "Easy", "Dummy head"],
            ["143. Reorder List", "Medium", "Middle, reverse second half, merge"],
            ["2. Add Two Numbers", "Medium", "Carry through the lists"],
            ["138. Copy List with Random Pointer", "Medium", "Map old → new"],
            ["92. Reverse Linked List II", "Medium", "Reverse a sublist"],
            ["25. Reverse Nodes in k-Group", "Hard", "Reverse full groups only"],
            ["215. Kth Largest Element in an Array", "Medium", "Min-heap of size k"],
            ["347. Top K Frequent Elements", "Medium", "Bucket sort by frequency"],
            ["973. K Closest Points to Origin", "Medium", "Max-heap of size k"],
            ["621. Task Scheduler", "Medium", "Most frequent first"],
            ["23. Merge k Sorted Lists", "Hard", "Heap of list heads"],
            ["295. Find Median from Data Stream", "Hard", "Two balanced heaps"],
        ] },
        { type: "p", text: "Next: trees, with BFS and DFS templates that solve most tree problems." },
    ],
};

export default post;
