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
  
  append(key, value) {
    if (!this.#firstNode) {
      this.#firstNode = new Node(key, value);
      this.#lastNode = this.#firstNode;
      return;
    }
    const currentNode = new Node(key, value);
    [this.#lastNode.next, this.#lastNode] = [currentNode, currentNode];
  }
  contains(key) {
    let currentNode = this.#firstNode;
    while (currentNode) {
      if (currentNode.key === key) return true;
      currentNode = currentNode.next;
    }
    return false;
  }
  get(key) {
    let currentNode = this.#firstNode;
    while(currentNode) {
      if (currentNode.key === key) return currentNode.value;
      currentNode = currentNode.next;
    }
    return undefined;
  }
  updateKey(key, value) {
    let currentNode = this.#firstNode;
    while (currentNode) {
      if (currentNode.key === key) {
        currentNode.value = value;
        return;
      };
      currentNode = currentNode.next
    }
  }
  remove(key) {
    if (!this.#firstNode) return false;
    
    if (this.#firstNode.key === key) {
      this.#firstNode = this.#firstNode.next;
      if (!this.#firstNode) this.#lastNode = null;
      return true;
    }
    
    let currentNode = this.#firstNode;
    while (currentNode.next) {
      if (currentNode.next.key === key) {
        currentNode.next = currentNode.next.next;
        if (!currentNode.next) this.#lastNode = currentNode;
        return true;
      }
      currentNode = currentNode.next;
    }
    return false;
  }
  keys(array = []) {
    let currentNode = this.#firstNode;
    while (currentNode) {
      array.push(currentNode.key);
      currentNode = currentNode.next;
    }
  }
  values(array = []) {
    let currentNode = this.#firstNode;
    while(currentNode) {
      array.push(currentNode.value);
      currentNode = currentNode.next;
    }
  }
  entries(array = []) {
    let currentNode = this.#firstNode;
    while (currentNode) {
      array.push([currentNode.key, currentNode.value]);
      currentNode = currentNode.next;
    }
  }
}