"""Run trusted notebook examples with shared definitions and explicit fixtures."""
import json
from pathlib import Path

sections = json.loads(Path("sections.json").read_text())
a, n = [1, 2], 16
singles, pairs = [], []
process = singles.append
def process_pair(x, y):
    pairs.append((x, y))

examples = """
n == 1 and len(pairs)==4 and singles==[1,2]
a==[1,2,3] and b==[3,1,2] and grid[0] is not grid[1]
has_duplicate([1,1]) and frequency('aa')['a']==2
max_profit([7,1,4])==3
two_sum([3,2,4],6)==(1,2)
longest_run([4,2,3])==3
sorted_pair([1,3,5],6)==(0,2)
remove_value([1,2],1)==1
max_window_sum([1,2,4],2)==6
longest_unique('abba')==2
count_sum([1,-1],0)==1
max_subarray([-3,-2])==-2
lower_bound([1,2,2],2)==1
first_feasible(1,9,lambda x:x>=4)==4
remove_nodes(ListNode(3),3) is None
reverse(ListNode(1,ListNode(2))).val==2
not has_cycle(ListNode(1))
not valid_brackets('([)]')
next_greater_index([1,2])[0]==1
window_max([1,4,2],2)==[4,4]
kth_largest([7,1,9,3],2)==7
factorial(4)==24
preorder(TreeNode(1))==[1]
height(TreeNode(1))==1
valid_bst(TreeNode(2,TreeNode(1)))
trie.starts_with('ca') and not trie.search('ca') and trie.search('car')
components(build_graph(3,[(0,1)]))==2
shortest([[1],[]],0,1)==1
islands([[1,0,1]])==2
topo(2,[(0,1)])==[0,1]
UnionFind(2).union(0,1)
dijkstra([[(1,4)],[]],0)==[0,4]
merge_sort([3,1])==[1,3]
arr==[1,2,2]
max_activities([(1,2),(2,3)])==2
max_overlap([(1,2),(2,3)])==1
len(subsets([1,2]))==4
len(permutations([1,2,3]))==6
rob([2,1,3])==rob_iter([2,1,3])==5
coin_change([1,2],3)==2
paths(2,2)==2 and lcs('ab','ba')==1
count_bits(7)==3 and single_number([1,1,4])==4
""".strip().splitlines()
assert len(sections)==len(examples)==42
for section, example in zip(sections, examples):
    exec(section['code'])
    if section['n']==26:
        trie=Trie()
        trie.insert('car')
    if section['n']==34:
        arr=[2,1,2]
        quicksort(arr,0,2)
    assert eval(example), section['title']
print("42 examples passed")
