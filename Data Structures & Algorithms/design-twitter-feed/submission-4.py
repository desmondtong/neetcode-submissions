import time


class Twitter:
    def __init__(self):
        # self.followersMap = {}  # followeeId: {...followerId}
        self.followersMap = {}  # followerId: {...followeeId}
        self.userToFeed = {}  # (userId, [maxHeap tweetsId])

        self.maxHeap = []

    def postTweet(self, userId: int, tweetId: int) -> None:
        heapq.heappush_max(self.maxHeap, (time.time(), tweetId, userId))

    def getNewsFeed(self, userId: int) -> List[int]:
        maxPost = 10
        followeeSet = self.followersMap.get(userId, set())
        userIdSet = {userId}.union(followeeSet)

        feeds = []
        posts = self.maxHeap.copy()
        while len(feeds) < maxPost and posts:
            ts, tweetId, userId = heapq.heappop_max(posts)
            if userId in userIdSet:
                feeds.append(tweetId)

        # print("feeds", feeds)
        return feeds

    def follow(self, followerId: int, followeeId: int) -> None:
        if followerId == followeeId:
            return

        if followerId not in self.followersMap:
            self.followersMap[followerId] = set()

        self.followersMap[followerId].add(followeeId)
        # print("follow:", self.followersMap)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        if followerId == followeeId:
            return

        followeeSet = self.followersMap[followerId]
        if len(followeeSet):
            followeeSet.remove(followeeId)
        # print("unfollow:", self.followersMap)
