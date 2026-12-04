class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const ptArr = [];
        for (let i = 0; i < position.length; i++) {
            ptArr.push([position[i], (target - position[i]) / speed[i]]);
        }
        ptArr.sort((a, b) => b[0] - a[0]); // desc sort position, nearest to target to furthest
        console.log({ ptArr });

        const fleetSt = [];
        let nos = 0;
        for (let i = 0; i < ptArr.length; i++) {
            // furthest point has time <= previous time --> fleet
            // looking for next greater time
            // monotonic desc st
            while (fleetSt.length && ptArr[i][1] > ptArr[fleetSt.at(-1)][1]) {
                fleetSt.pop();
            }
            if (fleetSt.length == 0) nos++;
            fleetSt.push(i);
        }

        return nos;
    }
}
