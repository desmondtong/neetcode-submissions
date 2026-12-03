class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        for (const num of nums) map.set(num, (map.get(num) || 0) + 1);
        console.log(map);

        // bucket sort
        const bucket = Array.from({ length: nums.length + 1 }, () => []);
        for (const [num, count] of map) {
            bucket[count].push(num);
        }

        let res = [];
        for (let i = bucket.length - 1; i > 0; i--) {
            if (bucket[i].length == 0) continue;

            for (const num of bucket[i]) {
                res.push(num);
            }
            if (res.length == k) return res;
        }

        return res;
    }
}
