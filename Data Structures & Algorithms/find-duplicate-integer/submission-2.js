class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        // treating nums and its index relationship as a linked list
        // 0 -> 1 -> 2 -> 3
        //           | <- |

        // 1. find meeting point - same like how we detect cycled link
        let slow = 0,
            fast = 0;
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);
        console.log({ slow, fast });

        // 2. find where the cycle starts - new point starts from 0 + starts from meeting point
        let repeated = 0
        while (repeated != slow){
            slow = nums[slow]
            repeated = nums[repeated]
        }

        return repeated
    }
}
