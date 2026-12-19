export const lessons = [
['Arrays & hashing','Two Sum','Given [3, 2, 4] and target 6, return two distinct indices. Explain why lookup order matters.','Scan left to right. Look up target − x in a map before storing x → index, so you cannot reuse the current element. Return [1, 2]. Expected O(n) time and O(n) space.','two-sum'],
['Two pointers','Valid Palindrome','Check “Race a car” while ignoring punctuation, spaces and case. Can you avoid a cleaned copy?','Skip non-alphanumerics at each end. Compare lowercase characters, then step inward. The e and a mismatch, so return false. O(n) time, O(1) extra space.','valid-palindrome'],
['Sliding window','Longest Substring Without Repeating Characters','Trace the left boundary for abba. When can it move backward?','Store last indices. On repeats use left = max(left, last[c] + 1). Left stays at 0, 0, 2, 2. Best length 2. O(n) expected time, O(distinct characters) space.','longest-substring-without-repeating-characters'],
['Stacks','Valid Parentheses','Trace ([)] and explain why counting brackets fails.','Push openings. Each closing bracket must match the top. ) conflicts with [. Reject underflow and any leftovers. O(n) time and space.','valid-parentheses'],
['Binary search','Binary Search','Locate 7 in [1,3,5,7,9]. Write the inclusive search bounds.','While lo ≤ hi, compare mid to target. Discard mid with lo = mid + 1 or hi = mid − 1. Visit indices 2 then 3. O(log n) time, O(1) space.','binary-search'],
['Linked lists','Reverse Linked List','Reverse A → B → C in place. What reference must survive each rewrite?','Start prev at null. Save next, point current.next to prev, advance prev and current. Return prev (C). O(n) time, O(1) space.','reverse-linked-list'],
['Trees','Maximum Depth of Binary Tree','Write a depth recurrence. What does a leaf return?','Null returns 0. Otherwise return 1 + max(depth(left), depth(right)). Leaf returns 1. O(n) time, O(height) stack.','maximum-depth-of-binary-tree'],
['Heaps','Kth Largest Element in an Array','Keep the two largest values in [7,1,9,3]. Which heap do you use?','Push into a min-heap. Pop its minimum whenever size exceeds k. Final root is 7. O(n log(k+1)) time and O(k) space.','kth-largest-element-in-an-array'],
['Tries','Implement Trie (Prefix Tree)','Insert car and cart. How do you distinguish ca from car?','Follow or create one child per letter. Mark word ends at r and t. ca is a prefix only. Expected O(word length) per operation and space proportional to stored prefix count.','implement-trie-prefix-tree'],
['Graphs','Number of Islands','Count islands in rows 110, 010, 001 using four directions.','Scan for land. Increment once per new component and flood-fill it, marking cells when queued. Two islands. O(rows × columns) time and worst-case space.','number-of-islands'],
['Backtracking','Subsets','Draw the decision tree for [1,2]. When do you copy the path?','Include or skip each item. Undo each inclusion on return. Copy at leaves to produce [], [1], [2], [1,2]. O(n·2ⁿ) time and O(n) auxiliary space.','subsets'],
['Dynamic programming','Climbing Stairs','Count paths up 5 steps using moves of 1 or 2. Define the base cases.','ways[0] = ways[1] = 1. Sum the previous two counts for each new step. Result 8. Keep two values for O(n) time and O(1) space.','climbing-stairs']
]
export function day(d=new Date()){
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
export function record(log,id,today,pass){
 if(log.some(e=>e.id===id && e.day===today && e.pass))return log
 const previous=log.findLast(e=>e.id===id)
 const rank=pass?Math.min(5,(previous?.rank||0)+1):0
 return [...log,{id,day:today,pass,rank,due:today+[0,1,3,7,14,30][rank]}]
}
export function stats(log,today){
 const days=new Set(log.filter(e=>e.pass).map(e=>e.day))
 let streak=0
 for(let d=today-Number(!days.has(today));days.has(d);d--)streak++
 const state=lessons.map((_,i)=>log.findLast(e=>e.id===i))
 const due=state.flatMap((s,i)=>s && s.due<=today?[i]:[]).sort((a,b)=>state[a].due-state[b].due)
 return {streak,state,due,xp:50*log.filter(e=>e.pass).length,count:log.filter(e=>e.pass&&e.day===today).length}
}
