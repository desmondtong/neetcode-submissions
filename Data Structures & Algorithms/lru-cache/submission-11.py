class DNode:
    def __init__(self, key, val, next=None, prev=None):
        self.key = key
        self.val = val
        self.next = next
        self.prev = prev


class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.map = {}

        self.left = DNode(None, None)
        self.right = DNode(None, None)
        self.left.next = self.right
        self.right.prev = self.left

    def _remove(self, node):
        node.next.prev = node.prev
        node.prev.next = node.next

    def _insertAtLast(self, newNode):
        prevLast = self.right.prev

        # btw newNode and prevLast
        newNode.prev = prevLast
        prevLast.next = newNode

        # btw newNode and self.right
        newNode.next = self.right
        self.right.prev = newNode

    def get(self, key: int) -> int:
        if key not in self.map:
            return -1

        node = self.map[key]
        self._remove(node)
        self._insertAtLast(node)

        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.map:
            node = self.map[key]
            self._remove(node)

        newNode = DNode(key, value)
        self._insertAtLast(newNode)
        self.map[key] = newNode

        if len(self.map) > self.cap:
            leastUsed = self.left.next
            self._remove(leastUsed)
            del self.map[leastUsed.key]

