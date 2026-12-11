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
  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.#capacity;
    }
    return hashCode;
  }
}