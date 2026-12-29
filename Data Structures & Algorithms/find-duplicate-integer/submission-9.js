class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        // find meeting point (cycle detection)
        let fast = 0;
        let slow = 0;
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (fast != slow);
        console.log({ fast, slow });

        // find duplicate
        let repeated = 0
        while (repeated != slow){
            slow = nums[slow]
            repeated = nums[repeated]
        }

        return repeated
    }
}
