import { LinkedList } from './linkedlist.js'

class HashMap {
  #hashTable = []
  #capacity = 16;
  #loadFactor = 0.75;
  #length = 0;

  instantiate() {
    for (let i = 0; i < this.#capacity; i++) {
      this.#hashTable.push(null);
    }
  }
}