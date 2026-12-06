class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums);

        let best = 0;
        for (const num of set) {
            // find smallest num
            if (set.has(num - 1)) continue;
            // console.log("smallest",num)

            let length = 1;
            best = Math.max(best, length);
            while (set.has(num + length)) {
                length++;
                best = Math.max(best, length);
            }
            // console.log(length)
        }

        return best;
    }
}
