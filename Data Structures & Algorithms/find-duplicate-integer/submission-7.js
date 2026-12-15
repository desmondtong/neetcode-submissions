class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        // find meeting point - cycled linked list
        let slow = 0;
        let fast = 0;
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);

        // find duplicate
        let repeated = 0;
        while (repeated != slow){
            repeated = nums[repeated]
            slow = nums[slow]
        }

        return repeated
    }
}
