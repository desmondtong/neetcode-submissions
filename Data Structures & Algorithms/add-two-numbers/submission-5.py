import math
# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next


class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        # print(12 % 10, math.trunc(12 / 10))
        # print(10 % 10, math.trunc(10 / 10))
        # print(8 % 10, math.trunc(8 / 10))
        # return
        dummy = ListNode()
        tail = dummy

        acc = 0
        while l1 or l2 or acc:
            val1 = l1.val if l1 else 0
            val2 = l2.val if l2 else 0

            sum = acc + val1 + val2
            acc = math.trunc(sum / 10)
            finalSum = sum % 10

            tail.next = ListNode(finalSum)

            tail = tail.next
            l1 = l1.next if l1 else None
            l2 = l2.next if l2 else None

        return dummy.next
