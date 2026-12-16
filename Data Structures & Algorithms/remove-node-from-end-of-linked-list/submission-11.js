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
        let fast = head;
        let i = 0;
        while (i < n) {
            fast = fast.next;
            i++;
        }
        // console.log({ fast });

        let dummy = new ListNode(null, head);
        let tail = dummy
        while (fast) {
            tail = tail.next;
            fast = fast.next;
        }
        // console.log({ tail, fast });
        tail.next = tail.next.next;

        return dummy.next;
    }
}
