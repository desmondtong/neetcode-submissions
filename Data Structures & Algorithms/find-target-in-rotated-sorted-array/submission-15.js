class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        // find rotating point
        let lo = 0;
        let hi = nums.length - 1;
        while (lo < hi) {
            let mid = Math.floor((lo + hi) / 2);

            if (nums[mid] > nums[hi]) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }

        if (target == nums[lo]) return lo;

        // refine lo and hi to continue search
        if (target > nums[lo] && target <= nums[nums.length - 1]) {
            hi = nums.length - 1;
            lo = lo + 1;
        } else {
            hi = lo - 1;
            lo = 0;
        }

        while (lo <= hi) {
            let mid = Math.floor((lo + hi) / 2);
            if (nums[mid] == target) return mid;

            if (target > nums[mid]) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }

        return -1;
    }
}
