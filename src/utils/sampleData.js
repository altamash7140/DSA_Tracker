import { today, addDays } from './dateUtils';
import { REVISION_INTERVALS } from './constants';

function makeProblem(id, title, platform, difficulty, topic, link, daysAgo, notes) {
  const solvedDate = daysAgo !== null ? addDays(today(), -daysAgo) : null;
  const revisionSchedule = solvedDate
    ? REVISION_INTERVALS.map((d) => addDays(solvedDate, d))
    : [];
  // Determine revision index based on how many intervals have passed
  let revisionIndex = 0;
  if (solvedDate) {
    const elapsed = daysAgo;
    for (let i = 0; i < REVISION_INTERVALS.length; i++) {
      if (elapsed >= REVISION_INTERVALS[i]) revisionIndex = i + 1;
    }
    revisionIndex = Math.min(revisionIndex, REVISION_INTERVALS.length);
  }

  return {
    id,
    title,
    platform,
    difficulty,
    topic,
    link,
    status: daysAgo !== null ? 'solved' : 'unsolved',
    solvedDate,
    notes,
    revisionSchedule,
    revisionIndex,
    createdAt: today(),
  };
}

export const SAMPLE_PROBLEMS = [
  makeProblem('1', 'Two Sum', 'LeetCode', 'Easy', 'Arrays',
    'https://leetcode.com/problems/two-sum', 8,
    'Use hashmap for O(n) solution. Key: complement lookup.'),
  makeProblem('2', 'Longest Substring Without Repeating Characters', 'LeetCode', 'Medium', 'Sliding Window',
    'https://leetcode.com/problems/longest-substring-without-repeating-characters', 5,
    'Sliding window with set. Shrink when duplicate found.'),
  makeProblem('3', 'Binary Tree Level Order Traversal', 'LeetCode', 'Medium', 'Trees',
    'https://leetcode.com/problems/binary-tree-level-order-traversal', 2,
    'BFS with queue. Track level size.'),
  makeProblem('4', 'Coin Change', 'LeetCode', 'Medium', 'Dynamic Programming',
    'https://leetcode.com/problems/coin-change', 0,
    'Bottom-up DP. dp[i] = min coins to make amount i.'),
  makeProblem('5', 'Number of Islands', 'LeetCode', 'Medium', 'Graphs',
    'https://leetcode.com/problems/number-of-islands', null, ''),
  makeProblem('6', 'Trapping Rain Water', 'LeetCode', 'Hard', 'Two Pointers',
    'https://leetcode.com/problems/trapping-rain-water', 15,
    'Two pointer approach. Track maxLeft, maxRight.'),
  makeProblem('7', 'Merge K Sorted Lists', 'LeetCode', 'Hard', 'Heap',
    'https://leetcode.com/problems/merge-k-sorted-lists', 10,
    'Min heap with (val, node). O(n log k).'),
  makeProblem('8', 'Maximum Subarray', 'LeetCode', 'Easy', 'Dynamic Programming',
    'https://leetcode.com/problems/maximum-subarray', 3,
    "Kadane's algorithm. Reset when sum goes negative."),
  makeProblem('9', 'Climbing Stairs', 'LeetCode', 'Easy', 'Dynamic Programming',
    'https://leetcode.com/problems/climbing-stairs', 12,
    'Fibonacci pattern. dp[i] = dp[i-1] + dp[i-2].'),
  makeProblem('10', 'Valid Parentheses', 'LeetCode', 'Easy', 'Stack/Queue',
    'https://leetcode.com/problems/valid-parentheses', 6,
    'Stack-based. Push open, pop and match close.'),
];
