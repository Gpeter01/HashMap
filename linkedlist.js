// Node class
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  #firstNode = null;
  #lastNode = null;
  #listSize = 0;
  
  head() {
    if (!this.#firstNode) return undefined;
    return this.#firstNode.value;
  }
  tail() {
    if (!this.#lastNode) return undefined;
    return this.#lastNode.value;
  }
  append(value) {
    if (!this.#firstNode) {
      this.#firstNode = new Node(value);
      this.#lastNode = this.#firstNode;
      this.#listSize++;
      return;
    }
    const currentNode = new Node(value);
    [this.#lastNode.next, this.#lastNode] = [currentNode, currentNode];
    this.#listSize++;
  }
  prepend(value) {
    const currentNode = new Node(value);
    [currentNode.next, this.#firstNode] = [this.#firstNode, currentNode];
    this.#listSize++;
  }
  size() {
    return this.#listSize;
  }
  pop() {
    if (!this.#firstNode) return undefined;
    let currentNode;
    [currentNode, this.#firstNode] = [this.#firstNode, this.#firstNode.next];
    if (!this.#firstNode) this.#lastNode = null;
    this.#listSize--;
    return currentNode.value;
  }
  contains(value) {
    function recursiveCheck(currentNode) {
      if (!currentNode) return false;
      if (currentNode.value === value) return true;
      return recursiveCheck(currentNode.next);
    }
    return recursiveCheck(this.#firstNode);
  }
  at(index) {
    if (typeof index !== 'number') return undefined;
    if ((index < 0) || (index >= this.#listSize)) return undefined;
    let indexCount = 0;
    
    function recursiveCheck(node) {
      if (!node) return undefined;
      if (index === indexCount) return node.value;
      indexCount++;
      return recursiveCheck(node.next);
    }

    return recursiveCheck(this.#firstNode);
  }
  removeAt(index) {
    if (typeof index !== 'number') return;
    if ((index < 0) || (index >= this.#listSize)) throw Error('RangeError');

    const decrementListSize = () => this.#listSize--;

    if (index === 0) {
      this.#firstNode = this.#firstNode.next;
      decrementListSize();
      return;
    }

    let indexCount = 0;
    function recursiveCheck(node) {
      if (!node) return;
      if (index - 1 === indexCount) {
        node.next = node.next.next;
        decrementListSize();
        return;
      }
      indexCount++;
      return recursiveCheck(node.next);
    }

    return recursiveCheck(this.#firstNode);
  }
  insertAt(index, ...values) {
    if (typeof index !== 'number') return;
    if ((index < 0) || (index >= this.#listSize)) throw Error('RangeError');
    
    if (index === 0) return this.#repeatedlyPrepend(values);

    let indexCount = 0;
    let refindex = 0;

    const incrementListSize = () => this.#listSize++;

    function insert(node) {
      if (refindex >= values.length) return;
      const val = new Node(values[refindex]);
      [val.next, node.next] = [node.next, val]
      refindex++;
      incrementListSize();
      return insert(val);
    }

    function recursiveCheck(node) {
      if (!node) return undefined;
      if (index - 1 === indexCount) {
       insert(node);
        return;
      };
      indexCount++;
      return recursiveCheck(node.next);
    }

    return recursiveCheck(this.#firstNode);
  }
  #repeatedlyPrepend(array) {
    for (let i = array.length; i > 0; i--) {
      this.prepend(array.pop());
    }
  }
  findIndex(value) {
    let indexCount = 0;
    function recursiveCheck(node) {
      if (!node) return -1;
      if (value === node.value) return indexCount;
      indexCount++;
      return recursiveCheck(node.next);
    }
    return recursiveCheck(this.#firstNode);
  }
  toString() {
    if (!this.#firstNode) return undefined;
    let printedLinkedList = '';

    function printNode(node) {
      if (!node) {
        printedLinkedList += 'null';
        return;
      }
      printedLinkedList += `( ${node.value} ) -> `;
      return printNode(node.next);
    }
    printNode(this.#firstNode);

    return printedLinkedList;
  }
}