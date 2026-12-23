class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const posTime = position.map((pos, idx) => [pos, (target - pos) / speed[idx]]);
        posTime.sort((a, b) => b[0] - a[0]);
        console.log(posTime);

        const fleetSt = [];
        let count = 0;
        // when current car (ie: more far than previous) has cur time <= previous time ---> fleet
        for (let i = 0; i < posTime.length; i++) {
            while (fleetSt.length && posTime[i][1] > fleetSt.at(-1)[1]) {
                fleetSt.pop();
            }

            if (fleetSt.length == 0) count++;
            fleetSt.push(posTime[i]);
        }

        return count
    }
}
