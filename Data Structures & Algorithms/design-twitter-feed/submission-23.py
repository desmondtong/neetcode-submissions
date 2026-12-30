class Twitter:
    def __init__(self):
        self.counter = 0
        self.tweets = defaultdict(list)  # userId: [...(counter,tweetId,userId)]
        self.followee = defaultdict(set)  # followerId: set(...followeeId)

    def postTweet(self, userId: int, tweetId: int) -> None:
        counter = self.counter
        self.counter += 1

        self.tweets[userId].append((counter, tweetId, userId))

        # print("post", self.tweets)

    def getNewsFeed(self, userId: int) -> List[int]:
        self.followee[userId].add(userId)  # user can also see their own post

        # get the last post of all followee
        maxHeap = []
        for followeeId in self.followee[userId]:
            tweets = self.tweets[followeeId]
            if not tweets:
                continue

            lastIdx = len(tweets) - 1
            counter, tweetId, userId = tweets[lastIdx]
            heapq.heappush_max(maxHeap, (counter, tweetId, userId, lastIdx - 1))

        heapq.nlargest(10, maxHeap)

        feeds = []
        while maxHeap and len(feeds) < 10:
            counter, tweetId, userId, lastIdx = heapq.heappop_max(maxHeap)
            feeds.append(tweetId)

            if lastIdx >= 0:
                counter, tweetId, userId = self.tweets[userId][lastIdx]
                heapq.heappush_max(maxHeap, (counter, tweetId, userId, lastIdx - 1))

        return feeds

    def follow(self, followerId: int, followeeId: int) -> None:
        if followerId == followeeId:
            return

        self.followee[followerId].add(followeeId)
        # print("follow", self.followee)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        if followeeId not in self.followee[followerId]:
            return

        self.followee[followerId].remove(followeeId)
        # print("unfollow", self.followee)
