class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        let slow = 0;
        let fast = 0;

        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);
        
        let repeated = 0
        while (repeated != slow){
            slow = nums[slow]
            repeated = nums[repeated]
        }
        // console.log({repeated,slow})

        return repeated
    }
}
