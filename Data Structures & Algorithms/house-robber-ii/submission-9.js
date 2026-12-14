class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length ==1) return nums[0]

        // 0 ~ nums.length - 2
        let dp1 = new Array(nums.length + 1).fill(0);
        dp1[1] = nums[0];
        for (let i = 2; i < nums.length; i++) {
            // console.log(dp1[i - 2] + nums[i - 1], dp1[i - 1]);
            dp1[i] = Math.max(dp1[i - 2] + nums[i - 1], dp1[i - 1]);
        }
        // console.log(dp1);

        // 1 ~ nums.length - 1
        let dp2 = new Array(nums.length + 1).fill(0);
        dp2[2] = nums[1];
        for (let i = 3; i <= nums.length; i++) {
            // console.log(dp2[i - 2] + nums[i - 1], dp2[i - 1]);
            dp2[i] = Math.max(dp2[i - 2] + nums[i - 1], dp2[i - 1]);
        }
        // console.log(dp2);
        return Math.max(dp1[dp1.length - 2], dp2[dp2.length - 1]);
    }
}
