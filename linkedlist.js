export { LinkedList }

// Node class
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.next = null;
  }
}

// LinkedList class
class LinkedList {
  #firstNode = null;
  #lastNode = null;  
  #listSize = 0;
  
  append(key, value) {
    if (!this.#firstNode) {
      this.#firstNode = new Node(key, value);
      this.#lastNode = this.#firstNode;
      this.#listSize++; 
      return;
    }
    const currentNode = new Node(key, value);
    [this.#lastNode.next, this.#lastNode] = [currentNode, currentNode];
    this.#listSize++;
  }
  contains(key) {
    let currentNode = this.#firstNode;
    for (let i = 0; i <= this.#listSize; i++) {
      if (!currentNode) return false;
      if (currentNode.key === key) return true;
      currentNode = currentNode.next;
    }
  }
  get(key) {
    let currentNode = this.#firstNode;
    for (let i = 0; i <= this.#listSize; i++) {
      if (!currentNode) return undefined;
      if (currentNode.key === key) return currentNode.value;
      currentNode = currentNode.next;
    }
  }
  size() {
    return this.#listSize;
  }
  updateKey(key, value) {
    let currentNode = this.#firstNode;
    for (let i = 0; i <= this.#listSize; i++) {
      if (!currentNode) return;
      if (currentNode.key === key) {
        currentNode.value = value;
        return;
      };
      currentNode = currentNode.next
    }
  }
  // The remove method is left recursive because it is easier for me to reason about this way right now, practically speaking
  remove(key) {
    if (this.#firstNode.key === key) {
      this.#firstNode = this.#firstNode.next;
      return true;
    }
    function recursiveCheck(currentNode) {
      if (!currentNode) return false;
      if (currentNode.next.key === key) {
        currentNode.next = currentNode.next.next;
        return true;
      } 
      return recursiveCheck(currentNode.next);
    }
    return recursiveCheck(this.#firstNode);
  }
  keys(array = []) {
    let currentNode = this.#firstNode;
    for (let i = 0; i <= this.#listSize; i++) {
      if (!currentNode) return;
      array.push(currentNode.key);
      currentNode = currentNode.next;
    }
  }
  values(array = []) {
    let currentNode = this.#firstNode;
    for (let i = 0; i <= this.#listSize; i++) {
      if (!currentNode) return;
      array.push(currentNode.value);
      currentNode = currentNode.next;
    }
  }
  entries(array = []) {
    let currentNode = this.#firstNode;
    for (let i = 0; i <= this.#listSize; i++) {
      if (!currentNode) return;
      array.push([currentNode.key, currentNode.value]);
      currentNode = currentNode.next;
    }
  }
}