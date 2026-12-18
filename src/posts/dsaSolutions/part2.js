// Solutions for the DSA Patterns Part 2 practice list that aren't already in the post, by LeetCode number.
export default {
    125: {
        time: "O(n)",
        space: "O(1)",
        code: `def is_palindrome(s):
    lo, hi = 0, len(s) - 1
    while lo < hi:
        if not s[lo].isalnum():
            lo += 1
        elif not s[hi].isalnum():
            hi -= 1
        elif s[lo].lower() != s[hi].lower():
            return False
        else:
            lo, hi = lo + 1, hi - 1
    return True`,
    },
    75: {
        time: "O(n)",
        space: "O(1)",
        code: `def sort_colors(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low, mid = low + 1, mid + 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1        # don't move mid: the swapped-in value is unchecked`,
    },
    283: {
        time: "O(n)",
        space: "O(1)",
        code: `def move_zeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1`,
    },
    287: {
        time: "O(n)",
        space: "O(1)",
        code: `def find_duplicate(nums):
    # Follow i -> nums[i]. Two indexes hold the same value, so the path has a cycle,
    # and the duplicate is where the cycle starts.
    slow = fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    slow = nums[0]
    while slow != fast:
        slow, fast = nums[slow], nums[fast]
    return slow`,
    },
    19: {
        time: "O(n)",
        space: "O(1)",
        code: `def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)      # handles removing the first node
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:               # stop with slow just before the target
        slow, fast = slow.next, fast.next
    slow.next = slow.next.next
    return dummy.next`,
    },
};
