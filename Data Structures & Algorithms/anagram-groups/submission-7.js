class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();

        for (const str of strs) {
            const counter = Array.from({ length: 26 }, () => 0);

            for (const c of str) counter[c.charCodeAt(0) - 97]++;
            
            const counterStr = counter.join("_")
            if (!map.get(counterStr)) {
                map.set(counterStr, [str]);
            } else {
                map.get(counterStr).push(str);
            }
        }

        return [...map.values()]
    }
}
