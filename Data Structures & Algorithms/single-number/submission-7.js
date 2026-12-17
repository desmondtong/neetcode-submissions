class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums) {
        let acc = 0;
        for (let num of nums) {
            acc = acc ^ num;
        }
        return acc
    }
}
