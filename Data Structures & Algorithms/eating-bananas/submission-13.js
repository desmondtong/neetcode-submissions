class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let lo = 1;
        let hi = Math.max(...piles);
        while (lo < hi) {
            let mid = Math.floor((lo + hi) / 2);

            const timeSpent = piles.reduce((acc, item) => {
                acc += Math.ceil(item / mid);
                return acc;
            }, 0);
            // console.log({ mid, timeSpent });

            // if mid have timeSpent > k
            if (timeSpent > h) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }

        return lo;
    }
}
