/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let dummy = new ListNode();
        dummy.next = head;

        let slow = dummy;
        let fast = head;

        // fast pointer go first
        let i = 0;
        while (i < n) {
            fast = fast.next;
            i++;
        }

        // slow pointer joins in
        while (fast) {
            fast = fast.next;
            slow = slow.next;
        }

        slow.next = slow.next.next

        return dummy.next;
    }
}
