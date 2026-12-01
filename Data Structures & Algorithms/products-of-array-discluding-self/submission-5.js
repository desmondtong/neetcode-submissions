class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        // forward
        const res = [];
        let prev = 1;
        for (let i = 0; i < nums.length; i++) {
            if (i == 0) {
                res.push(1);
                continue;
            }

            const cur = i > 0 ? nums[i - 1] * prev : nums[i];
            prev = cur;
            res.push(cur);
        }
        // console.log(res);

        // backward * forward[i]
        prev = 1;
        for (let i = nums.length - 1; i >= 0; i--) {
            if (i == nums.length - 1) continue;

            const cur = i < nums.length - 1 ? nums[i + 1] * prev : nums[i];
            prev = cur;

            res[i] *= cur;
        }

        // console.log(res);
        return res;
    }
}
//
