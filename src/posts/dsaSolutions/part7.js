// Solutions for the DSA Patterns Part 7 practice list that aren't already in the post, by LeetCode number.
export default {
    143: {
        time: "O(n)",
        space: "O(1)",
        code: `def reorder_list(head):
    if not head:
        return
    slow = fast = head                     # 1. find the middle
    while fast.next and fast.next.next:
        slow, fast = slow.next, fast.next.next
    second, slow.next = slow.next, None    # 2. cut, then reverse the second half
    prev = None
    while second:
        second.next, prev, second = prev, second, second.next
    first, second = head, prev             # 3. weave the halves together
    while second:
        first_next, second_next = first.next, second.next
        first.next, second.next = second, first_next
        first, second = first_next, second_next`,
    },
    2: {
        time: "O(max(m, n))",
        space: "O(max(m, n))",
        code: `def add_two_numbers(a, b):
    dummy = tail = ListNode()
    carry = 0
    while a or b or carry:
        total = carry + (a.val if a else 0) + (b.val if b else 0)
        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next
        a = a.next if a else None
        b = b.next if b else None
    return dummy.next`,
    },
    138: {
        time: "O(n)",
        space: "O(n)",
        code: `def copy_random_list(head):
    copies = {None: None}
    node = head
    while node:                            # pass 1: create every copy
        copies[node] = Node(node.val)
        node = node.next
    node = head
    while node:                            # pass 2: connect the copies
        copies[node].next = copies[node.next]
        copies[node].random = copies[node.random]
        node = node.next
    return copies[head]`,
    },
    92: {
        time: "O(n)",
        space: "O(1)",
        code: `def reverse_between(head, left, right):
    dummy = before = ListNode(0, head)
    for _ in range(left - 1):
        before = before.next               # node just before the sublist
    curr = before.next
    for _ in range(right - left):          # move the next node to the front
        moved = curr.next
        curr.next = moved.next
        moved.next = before.next
        before.next = moved
    return dummy.next`,
    },
    973: {
        time: "O(n log k)",
        space: "O(k)",
        code: `import heapq

def k_closest(points, k):
    heap = []                              # max-heap by distance (negated)
    for x, y in points:
        heapq.heappush(heap, (-(x * x + y * y), x, y))
        if len(heap) > k:
            heapq.heappop(heap)            # drop the farthest
    return [[x, y] for _, x, y in heap]`,
    },
    621: {
        time: "O(n)",
        space: "O(1)",
        code: `from collections import Counter

def least_interval(tasks, n):
    counts = Counter(tasks).values()
    most = max(counts)
    ties = sum(c == most for c in counts)
    # The most frequent task forces (most - 1) blocks of length n + 1, plus a last
    # row holding every task tied for most frequent. Other tasks fill the gaps.
    return max(len(tasks), (most - 1) * (n + 1) + ties)`,
    },
};
