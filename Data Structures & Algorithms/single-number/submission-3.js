class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums) {
        let acc = 0;
        for (const num of nums) {
            acc = acc ^ num;
            // console.log({ num, acc });
        }
        return acc
    }
}
