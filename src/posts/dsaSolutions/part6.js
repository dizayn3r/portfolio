// Solutions for the DSA Patterns Part 6 practice list that aren't already in the post, by LeetCode number.
export default {
    394: {
        time: "O(output length)",
        space: "O(output length)",
        code: `def decode_string(s):
    stack = []                     # (text before the bracket, repeat count)
    current, number = "", 0
    for ch in s:
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "[":
            stack.append((current, number))
            current, number = "", 0
        elif ch == "]":
            before, times = stack.pop()
            current = before + current * times
        else:
            current += ch
    return current`,
    },
    22: {
        time: "O(4^n / sqrt(n))",
        space: "O(n)",
        code: `def generate_parenthesis(n):
    result = []
    def backtrack(path, opened, closed):
        if len(path) == 2 * n:
            result.append("".join(path))
            return
        if opened < n:
            path.append("(")
            backtrack(path, opened + 1, closed)
            path.pop()
        if closed < opened:        # only close what is open
            path.append(")")
            backtrack(path, opened, closed + 1)
            path.pop()
    backtrack([], 0, 0)
    return result`,
    },
    496: {
        time: "O(n + m)",
        space: "O(m)",
        code: `def next_greater_element(nums1, nums2):
    greater, stack = {}, []        # stack holds values still waiting
    for x in nums2:
        while stack and stack[-1] < x:
            greater[stack.pop()] = x
        stack.append(x)
    return [greater.get(x, -1) for x in nums1]`,
    },
    853: {
        time: "O(n log n)",
        space: "O(n)",
        code: `def car_fleet(target, position, speed):
    fleets = []                    # arrival time of each fleet, front to back
    for pos, spd in sorted(zip(position, speed), reverse=True):
        time = (target - pos) / spd
        if not fleets or time > fleets[-1]:
            fleets.append(time)    # slower than the fleet ahead: never catches it
    return len(fleets)`,
    },
    901: {
        time: "O(1) amortized",
        space: "O(n)",
        code: `class StockSpanner:
    def __init__(self):
        self.stack = []            # (price, span), prices decreasing

    def next(self, price):
        span = 1
        while self.stack and self.stack[-1][0] <= price:
            span += self.stack.pop()[1]    # absorb the days it already covered
        self.stack.append((price, span))
        return span`,
    },
    42: {
        time: "O(n)",
        space: "O(n)",
        code: `def trap(height):
    stack, water = [], 0           # indexes, heights decreasing
    for i, h in enumerate(height):
        while stack and height[stack[-1]] < h:
            bottom = stack.pop()
            if not stack:
                break              # no left wall
            left = stack[-1]
            depth = min(height[left], h) - height[bottom]
            water += depth * (i - left - 1)    # fill one horizontal layer
        stack.append(i)
    return water`,
    },
};
