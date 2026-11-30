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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        const dummy = new ListNode();
        let tail = dummy;

        let acc = 0;
        while (l1 || l2 || acc) {
            const sum = acc + (l1 ? l1.val : 0) + (l2 ? l2.val : 0);
            // console.log(sum, l1, l2);
            const finalSum = sum - 10 >= 0 ? sum - 10 : sum;
            acc = sum - 10 >= 0 ? 1 : 0;
            console.log({ sum, finalSum, acc });

            tail.next = new ListNode(finalSum);

            tail = tail.next;
            l1 = l1?.next;
            l2 = l2?.next;
            // console.log(l1, l2);
        }

        return dummy.next;
    }
}
