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
    function recursiveCheck(currentNode) {
      if (!currentNode) return false;
      if (currentNode.key === key) return true;
      return recursiveCheck(currentNode.next);
    }
    return recursiveCheck(this.#firstNode);
  }
  get(key) {
    function recursiveCheck(currentNode) {
      if (!currentNode) return undefined;
      if (currentNode.key === key) return currentNode.value;
      recursiveCheck(currentNode.next);
    }
    return recursiveCheck(this.#firstNode);
  }
  updateKey(key, value) {
    function recursiveCheck(currentNode) {
      if (!currentNode) return;
      if (currentNode.key === key) {
        currentNode.value = value;
        return;
      };
      recursiveCheck(currentNode.next);
    }
    return recursiveCheck(this.#firstNode);
  }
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
    function recursiveCheck(currentNode) {
      if (!currentNode) return;
      array.push(currentNode.key);
      return recursiveCheck(currentNode.next);
    }
    return recursiveCheck(this.#firstNode);
  }
  values(array = []) {
    function recursiveCheck(currentNode) {
      if (!currentNode) return;
      array.push(currentNode.value);
      return recursiveCheck(currentNode.next);
    }
    return recursiveCheck(this.#firstNode);
  }
  entries(array = []) {
    function recursiveCheck(currentNode) {
      if (!currentNode) return;
      array.push([currentNode.key, currentNode.value]);
      return recursiveCheck(currentNode.next);
    }
    return recursiveCheck(this.#firstNode);
  }
}