# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next


class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None:
        # find midpoint and split ll into 2 parts
        fast = head
        slow = head
        while fast and fast.next:
            fast = fast.next.next
            slow = slow.next

        head1 = head
        currTail2 = slow.next
        slow.next = None

        # reverse 2nd ll
        head2 = None
        while currTail2:
            next = currTail2.next
            currTail2.next = head2

            head2 = currTail2
            currTail2 = next

        # construct new ll -> head1 is longer
        dummy = ListNode()
        tail = dummy
        while head1:
            tail.next = head1
            head1 = head1.next
            tail = tail.next

            if head2:
                tail.next = head2
                head2 = head2.next
                tail = tail.next
