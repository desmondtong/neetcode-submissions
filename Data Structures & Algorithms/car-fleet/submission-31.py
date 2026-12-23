class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        posTime = [(position[i], (target - position[i]) / speed[i]) for i in range(len(position))]
        posTime.sort(key=lambda x: -x[0])

        fleetSt = []
        count = 0
        # when cur car (ie: more far from target than previous far) has time <= previous time --> form fleet
        for i in range(len(posTime)):
            while fleetSt and posTime[i][1] > fleetSt[-1][1]:
                fleetSt.pop()

            if not fleetSt:
                count += 1
            fleetSt.append(posTime[i])

        return count