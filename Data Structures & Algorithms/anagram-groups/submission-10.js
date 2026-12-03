class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();
        const bucket = new Array(26);

        for (const str of strs) {
            bucket.fill(0);
            for (const c of str) bucket[c.charCodeAt(0) - 97]++;
            const bucketStr = bucket.join("_");

            if (!map.get(bucketStr)) {
                map.set(bucketStr, [str]);
            } else {
                map.get(bucketStr).push(str);
            }
        }

        return [...map.values()];
    }
}
