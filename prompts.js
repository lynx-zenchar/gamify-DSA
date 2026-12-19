// Closed-book prompts supplement the notebook, whose drills sometimes contain answers.
export const prompts = [
  [
    'contains-duplicate',
    'Compare scanning then sorting with repeated halving. Count halvings for 16 and explain when two nested loops can take linear time.',
  ],
  [
    'running-sum-of-1d-array',
    'Count vowels without slicing. Test an empty string and explain the cost of copying a list.',
  ],
  ['valid-anagram', 'Decide if two strings contain the same character counts, including repeats.'],
  [
    'best-time-to-buy-and-sell-stock',
    'Find the best single buy and later sale. Return the two indices when profit is positive.',
  ],
  ['two-sum', 'Count distinct index pairs with sum t, including repeated values.'],
  ['group-anagrams', 'Group lowercase words by their letters without sorting each word.'],
  [
    'valid-palindrome',
    'Check whether a string reads the same in both directions using constant extra space.',
  ],
  ['move-zeroes', 'Remove duplicates in place from a sorted array. Return the new length.'],
  [
    'maximum-average-subarray-i',
    'Find the start of the maximum-sum length-k segment. Include negative numbers.',
  ],
  [
    'longest-substring-without-repeating-characters',
    'Find the longest substring with at most k different characters.',
  ],
  ['subarray-sum-equals-k', 'Find the longest subarray summing to k. Values may be negative.'],
  ['maximum-subarray', 'Return the endpoints of a maximum-sum nonempty contiguous segment.'],
  [
    'binary-search',
    'Locate the first and last occurrence of t in sorted input. Handle an absent value.',
  ],
  [
    'koko-eating-bananas',
    'Find the lowest integer speed that finishes positive piles within h hours, working on one pile per hour.',
  ],
  ['remove-linked-list-elements', 'Remove every node equal to t, even at the head.'],
  ['reverse-linked-list', 'Reverse the first k nodes while preserving the remaining chain.'],
  ['linked-list-cycle', 'Find the kth node from the end in one pass.'],
  [
    'valid-parentheses',
    'Validate a sequence of round, square and curly brackets. Explain why ([)] fails.',
  ],
  ['daily-temperatures', 'Return days until a warmer temperature, or zero when none exists.'],
  [
    'sliding-window-maximum',
    'Find the minimum of each consecutive k-element window in linear time.',
  ],
  [
    'top-k-frequent-elements',
    'Return the k most frequent numbers while keeping at most k candidates after counting.',
  ],
  [
    'reverse-string',
    'Find the maximum of a nonempty array recursively. Compare stack costs to iteration.',
  ],
  [
    'binary-tree-inorder-traversal',
    'Write three recursive binary tree traversals and trace them on an asymmetric tree.',
  ],
  [
    'maximum-depth-of-binary-tree',
    'Find the longest path between any two nodes in a binary tree, measured in edges.',
  ],
  [
    'validate-binary-search-tree',
    'Insert a key into a binary search tree. Explain all deletion cases.',
  ],
  [
    'implement-trie-prefix-tree',
    'Store car, care, cat and dog. Distinguish a whole word from a prefix.',
  ],
  [
    'number-of-provinces',
    'Count connected components without recursion. Include an isolated vertex.',
  ],
  [
    'shortest-path-in-binary-matrix',
    'Return an actual shortest path in an unweighted graph, or report no path.',
  ],
  [
    'number-of-islands',
    'Find the time until spread from several grid sources reaches every reachable cell.',
  ],
  ['course-schedule', 'Order tasks with dependencies. Handle a cycle from 0 to 1 and back.'],
  ['redundant-connection', 'Track how many components remain as undirected edges arrive.'],
  [
    'network-delay-time',
    'Find a minimum-cost route with nonnegative weights. When can you stop early?',
  ],
  ['sort-an-array', 'Count pairs i < j where a[i] > a[j] in O(n log n).'],
  [
    'kth-largest-element-in-an-array',
    'Find the element at sorted index k without fully sorting. Test duplicates.',
  ],
  ['non-overlapping-intervals', 'Minimize removals so all remaining intervals are compatible.'],
  ['car-pooling', 'Compute the total duration covered by at least one interval.'],
  ['subsets', 'Generate all size-k combinations and prune impossible branches.'],
  ['generate-parentheses', 'Generate all balanced strings of n pairs of parentheses.'],
  ['climbing-stairs', 'Count ways to climb n stairs taking one or two steps at a time.'],
  [
    'partition-equal-subset-sum',
    'Determine if some subset reaches a target sum, using each positive number at most once.',
  ],
  ['longest-common-subsequence', 'Draw the longest common subsequence table for ab and ba.'],
  ['single-number', 'Determine whether an integer is a power of two. Handle zero and negatives.'],
]

export const mockTasks = [
  'Given a list of integers and a target, return two distinct indices whose values sum to the target or report none. Test [3,2,4] with target 6.',
  'Decide whether a sentence reads identically in reverse after ignoring punctuation, spaces and case. Test “Race a car”.',
  'Return the length of the longest contiguous part of a string with all characters distinct. Try abba.',
  'Given only (), [] and {}, decide whether every closing symbol matches the correct opening symbol. Try ([)].',
  'Return the index of a target in sorted distinct integers or -1 when absent. Use logarithmic time. Try 7 in [1,3,5,7,9].',
  'Given the first node of a singly linked chain, reverse its links in place and return the new first node. Test A → B → C.',
  'Return the number of nodes on the longest root-to-leaf path. Handle an empty root.',
  'Find the kth largest value counting duplicates. Try k=2 on [7,1,9,3].',
  'Design a word store supporting insertion, exact membership and prefix membership. Test car, cart and ca.',
  'Count separate land regions in a rectangular map where 1 is land and only horizontal and vertical neighbors touch. Test rows 110, 010, 001.',
  'Generate every possible selection from distinct integers, including the empty selection. Test [1,2].',
  'How many ordered ways can a person reach step n with strides of one or two? Test n=5.',
]
