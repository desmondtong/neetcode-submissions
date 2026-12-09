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
     * @return {void}
     */
    reorderList(head) {
        // split into half: get midpoint, reverse 2nd half
        let fast = head;
        let slow = head;
        while (fast && fast.next) {
            fast = fast.next.next;
            slow = slow.next;
        }

        let head1 = head;
        let tail2 = slow.next;
        slow.next = null;

        // reverse tail2
        let head2 = null;
        while (tail2) {
            const next = tail2.next;
            tail2.next = head2; // reverse

            head2 = tail2;
            tail2 = next;
        }

        // head1 is longer
        let dummy = new ListNode();
        let tail = dummy;
        // console.log({ head1, head2 });

        while (head1) {
            tail.next = head1;
            head1 = head1.next;
            tail = tail.next;

            if (head2) {
                tail.next = head2;
                head2 = head2?.next;
                tail = tail.next;
            }
            // console.log("tail:", tail.val, tail.next.val,tail.next.next.val)

            // console.log({ head1, head2, tail });
        }

        return dummy.next;
    }
}
