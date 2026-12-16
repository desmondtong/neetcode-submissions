class Twitter:
    def __init__(self):
        self.counter = 0
        self.tweets = defaultdict(list)  # userId: [...tweetsId]
        self.followers = defaultdict(set)  # userId: {...followeeId}

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.counter += 1
        self.tweets[userId].append((self.counter, tweetId, userId))
        # print("post", self.tweets)

    def getNewsFeed(self, userId: int) -> List[int]:
        # get current user's followee & add self
        self.followers[userId].add(userId)
        # print("followee:", self.followers[userId])

        # get 1 latest post from all followee -- lazy loading
        maxHeap = []
        for followeeId in self.followers[userId]:
            tweets = self.tweets[followeeId]
            # print(followeeId, tweets)

            if not tweets:
                continue

            lastIdx = len(tweets) - 1
            counter, tweetId, userId = tweets[lastIdx]
            heapq.heappush_max(maxHeap, (counter, tweetId, userId, lastIdx - 1))
        heapq.nlargest(10, maxHeap)
        # print("maxHeap",maxHeap)

        # get 10 latest feeds
        feeds = []
        while maxHeap and len(feeds) < 10:
            counter, tweetId, userId, lastIdx = heapq.heappop_max(maxHeap)
            feeds.append(tweetId)

            # check if this current user has more tweetId
            if lastIdx >= 0:
                tweets = self.tweets[userId]
                counter, tweetId, userId = tweets[lastIdx]
                heapq.heappush_max(maxHeap, (counter, tweetId, userId, lastIdx - 1))

        return feeds

    def follow(self, followerId: int, followeeId: int) -> None:
        if followerId == followeeId:
            return

        self.followers[followerId].add(followeeId)
        # print("follow", self.followers)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        if followeeId not in self.followers[followerId]:
            return

        self.followers[followerId].remove(followeeId)
        # print("unfollow", self.followers)
