class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();
        const res = [];

        for (const str of strs) {
            const counter = Array.from({ length: 26 }, () => 0);
            for (const c of str) counter[c.charCodeAt(0) - 97]++;
            const counterStr = counter.join("_");

            if (!map.has(counterStr)) {
                map.set(counterStr, res.length);
                res.push([str]);
            } else {
                res[map.get(counterStr)].push(str);
            }
        }

        return res;
    }
}
