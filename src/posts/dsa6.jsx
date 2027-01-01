// DSA Patterns series, Part 6. Content only: the title, date and other details are in ./index.js.
import { MonotonicStackDiagram } from "./diagrams/dsaDiagrams";
import problems from "./dsaProblems/part6";
import moreSolutions from "./dsaSolutions/part6";

const parens = `# 20. Valid Parentheses
def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack          # anything left open is invalid`;

const minStack = `# 155. Min Stack: every entry remembers the minimum below it.
class MinStack:
    def __init__(self):
        self.stack = []       # (value, min so far)

    def push(self, val):
        current_min = min(val, self.stack[-1][1]) if self.stack else val
        self.stack.append((val, current_min))

    def pop(self):
        self.stack.pop()

    def top(self):
        return self.stack[-1][0]

    def get_min(self):
        return self.stack[-1][1]`;

const rpn = `# 150. Evaluate Reverse Polish Notation
def eval_rpn(tokens):
    stack = []
    for t in tokens:
        if t in "+-*/":
            b, a = stack.pop(), stack.pop()
            if t == "+": stack.append(a + b)
            elif t == "-": stack.append(a - b)
            elif t == "*": stack.append(a * b)
            else: stack.append(int(a / b))   # truncate toward zero
        else:
            stack.append(int(t))
    return stack[0]`;

const temps = `# 739. Daily Temperatures: next warmer day for each day.
def daily_temperatures(temps):
    answer = [0] * len(temps)
    stack = []                       # indexes of days still waiting, temps decreasing
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()          # day j finally found a warmer day: today
            answer[j] = i - j
        stack.append(i)
    return answer
# Each index is pushed and popped once: O(n)`;

const histogram = `# 84. Largest Rectangle in Histogram
def largest_rectangle_area(heights):
    stack = []                        # indexes with increasing heights
    best = 0
    for i, h in enumerate(heights + [0]):    # the 0 flushes the stack at the end
        start = i
        while stack and stack[-1][1] > h:
            index, height = stack.pop()
            best = max(best, height * (i - index))   # this bar can't extend past i
            start = index                            # h can extend back to here
        stack.append((start, h))
    return best`;

const deque = `# 239. Sliding Window Maximum: monotonic deque.
from collections import deque

def max_sliding_window(nums, k):
    window = deque()                  # indexes, values decreasing
    result = []
    for i, x in enumerate(nums):
        while window and nums[window[-1]] <= x:
            window.pop()              # smaller values can never be the max again
        window.append(i)
        if window[0] <= i - k:
            window.popleft()          # left the window
        if i >= k - 1:
            result.append(nums[window[0]])
    return result`;

const solutions = {
    ...moreSolutions,
    20: { time: "O(n)", space: "O(n)", code: parens },
    155: { time: "O(1) per call", space: "O(n)", code: minStack },
    150: { time: "O(n)", space: "O(n)", code: rpn },
    739: { time: "O(n)", space: "O(n)", code: temps },
    84: { time: "O(n)", space: "O(n)", code: histogram },
    239: { time: "O(n)", space: "O(k)", code: deque },
};

const post = {
    blocks: [
        { type: "p", text: "A stack is the right tool whenever the most recent unfinished thing must be dealt with first: matching brackets, undo, evaluating expressions, or walking back through a path. A monotonic stack adds one rule (keep the stack sorted) and solves a whole family of \"next greater element\" problems in O(n)." },

        { type: "h2", text: "Matching and nesting" },
        { type: "code", lang: "python", code: parens },
        { type: "p", text: "Decode String (394) and Simplify Path (71) use the same idea: push when something opens, pop and combine when it closes." },

        { type: "h2", text: "Stacks that remember more" },
        { type: "code", lang: "python", code: minStack },
        { type: "code", lang: "python", code: rpn },

        { type: "h2", text: "Monotonic stacks" },
        { type: "figure", Diagram: MonotonicStackDiagram, caption: "Keep indexes whose values are decreasing. When a bigger value arrives, it is the \"next greater element\" for everything it pops." },
        { type: "p", text: "Clue words: next greater, next smaller, previous greater, how many days until, how far can this bar extend. Use a decreasing stack to find the next greater element, and an increasing stack to find the next smaller." },
        { type: "code", lang: "python", code: temps },

        { type: "h2", text: "Largest Rectangle in Histogram" },
        { type: "p", text: "For each bar, the widest rectangle at its height stretches until a shorter bar appears on either side. An increasing stack finds both boundaries in one pass:" },
        { type: "code", lang: "python", code: histogram },
        { type: "p", text: "Maximal Rectangle (85) applies this to each row of a binary matrix, treating the column heights so far as a histogram." },

        { type: "h2", text: "Monotonic deques" },
        { type: "p", text: "When elements also leave from the front, as in a sliding window, use a deque with the same rule:" },
        { type: "code", lang: "python", code: deque },

        { type: "h2", text: "Practice list with solutions" },
        { type: "problems", problems, solutions, rows: [
            ["20. Valid Parentheses", "Easy", "Push opens, match closes"],
            ["155. Min Stack", "Medium", "Store the min with each entry"],
            ["150. Evaluate Reverse Polish Notation", "Medium", "Operands on the stack"],
            ["394. Decode String", "Medium", "Stack of (string, count)"],
            ["22. Generate Parentheses", "Medium", "Backtracking with open/close counts"],
            ["496. Next Greater Element I", "Easy", "Decreasing stack + map"],
            ["739. Daily Temperatures", "Medium", "Decreasing stack of indexes"],
            ["853. Car Fleet", "Medium", "Sort by position, stack arrival times"],
            ["901. Online Stock Span", "Medium", "Stack of (price, span)"],
            ["84. Largest Rectangle in Histogram", "Hard", "Increasing stack, extend left"],
            ["239. Sliding Window Maximum", "Hard", "Monotonic deque"],
            ["42. Trapping Rain Water", "Hard", "Also solvable with a stack"],
        ] },
        { type: "p", text: "Next: linked lists and heaps, including Merge k Sorted Lists and Find Median from Data Stream." },
    ],
};

export default post;
