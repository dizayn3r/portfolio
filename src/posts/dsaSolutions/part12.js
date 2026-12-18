// Solutions for the DSA Patterns Part 12 practice list that aren't already in the post, by LeetCode number.
export default {
    746: {
        time: "O(n)",
        space: "O(1)",
        code: `def min_cost_climbing_stairs(cost):
    a = b = 0                      # cheapest way to stand on the last two steps
    for i in range(2, len(cost) + 1):
        a, b = b, min(b + cost[i - 1], a + cost[i - 2])
    return b`,
    },
    213: {
        time: "O(n)",
        space: "O(n)",
        code: `def rob(nums):
    def rob_line(houses):
        take = skip = 0
        for x in houses:
            take, skip = skip + x, max(take, skip)
        return max(take, skip)

    if len(nums) == 1:
        return nums[0]
    # First and last are neighbours, so at least one of them is left out.
    return max(rob_line(nums[1:]), rob_line(nums[:-1]))`,
    },
    91: {
        time: "O(n)",
        space: "O(1)",
        code: `def num_decodings(s):
    before, ways = 0, 1            # ways to decode s[:i - 1] and s[:i]
    for i, ch in enumerate(s):
        total = 0
        if ch != "0":
            total += ways                          # one digit
        if i > 0 and 10 <= int(s[i - 1:i + 1]) <= 26:
            total += before                        # two digits
        before, ways = ways, total
    return ways`,
    },
    152: {
        time: "O(n)",
        space: "O(1)",
        code: `def max_product(nums):
    best = high = low = nums[0]
    for x in nums[1:]:
        # A negative x turns the smallest product into the largest.
        options = (x, high * x, low * x)
        high, low = max(options), min(options)
        best = max(best, high)
    return best`,
    },
    309: {
        time: "O(n)",
        space: "O(1)",
        code: `def max_profit(prices):
    hold, sold, rest = float("-inf"), 0, 0
    for price in prices:
        hold, sold, rest = (
            max(hold, rest - price),       # keep holding, or buy after resting
            hold + price,                  # sell today
            max(rest, sold),               # do nothing (cooldown after a sale)
        )
    return max(sold, rest)`,
    },
    312: {
        time: "O(n^3)",
        space: "O(n^2)",
        code: `def max_coins(nums):
    vals = [1] + nums + [1]
    n = len(vals)
    dp = [[0] * n for _ in range(n)]       # best coins strictly between i and j
    for width in range(2, n):
        for i in range(n - width):
            j = i + width
            dp[i][j] = max(                # k is the LAST balloon burst in between
                dp[i][k] + vals[i] * vals[k] * vals[j] + dp[k][j]
                for k in range(i + 1, j)
            )
    return dp[0][n - 1]`,
    },
};
