class DLink {
    constructor(key, val, next = null, prev = null) {
        this.key = key;
        this.val = val;
        this.next = next;
        this.prev = prev;
    }
}

class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.cap = capacity;
        this.map = new Map(); // key -> Node

        this.left = new DLink(null, null);
        this.right = new DLink(null, null);
        this.left.next = this.right;
        this.right.prev = this.left;
    }

    _removeNode(node) {
        node.next.prev = node.prev;
        node.prev.next = node.next;
    }

    _insertAtLast(node) {
        const prevLast = this.right.prev;
        // between new node and prev
        prevLast.next = node;
        node.prev = prevLast;

        // between new node and this.right
        node.next = this.right;
        this.right.prev = node;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if (!this.map.has(key)) return -1;

        // if have key
        // remove from current DLL
        // add as last node in DLL & update map
        // return val
        const node = this.map.get(key);
        this._removeNode(node);
        this._insertAtLast(node);

        return node.val;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        // remove from current DLL if exist
        // add as last node in DLL  & update map
        // check if over capacity,if yes then remove least used (next to left)
        if (this.map.has(key)) {
            const node = this.map.get(key);
            this._removeNode(node);
        }

        const newNode = new DLink(key, value);
        this._insertAtLast(newNode);
        this.map.set(key, newNode);

        if (this.map.size > this.cap) {
            const leastUsed = this.left.next;
            this._removeNode(leastUsed);
            this.map.delete(leastUsed.key);
        }
    }
}
