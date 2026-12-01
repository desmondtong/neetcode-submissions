class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);

        const res = [];
        for (let i = 0; i < nums.length; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;

            // 2 pointers
            let j = i + 1;
            let k = nums.length - 1;
            while (j < k) {
                if (nums[i] + nums[j] + nums[k] == 0) {
                    res.push([nums[i], nums[j], nums[k]]);

                    j++;
                    while (nums[j] == nums[j - 1]) j++;

                    k--;
                    while (nums[k] == nums[k + 1]) k--;
                } else if (nums[i] + nums[j] + nums[k] > 0) {
                    k--;
                    while (nums[k] == nums[k + 1]) k--;
                } else {
                    j++;
                    while (nums[j] == nums[j - 1]) j++;
                }
            }
        }

        return res;
    }
}
