import { LinkedList } from './linkedlist.js'

class HashMap {
  #hashTable = []
  #capacity = 16;
  #loadFactor = 0.75;
  #length = 0;

  #instantiate() {
    for (let i = 0; i < this.#capacity; i++) {
      this.#hashTable.push(null);
    }
  }
  #hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.#capacity;
    }
    return hashCode;
  }
  set(key, value) {
    if (this.#hashTable.length === 0) this.#instantiate();
    const index = this.#hash(key);
    if (!this.#hashTable[index]) this.#hashTable[index] = new LinkedList();
    if (this.#hashTable[index].contains(key)) {
      this.#hashTable[index].updateKey(key, value);
      return;
    }
    this.#hashTable[index].append(key, value);
    this.#length++;
  }
  get(key) {
    if (this.#hashTable.length === 0) return undefined;
    const index = this.#hash(key);
    if (!this.#hashTable[index]) return undefined;
    const value = this.#hashTable[index].get(key);
    return value;
  }
  has(key) {
    if (this.#hashTable.length === 0) return false;
    const index = this.#hash(key);
    if (!this.#hashTable[index]) return false;
    const boolean = this.#hashTable[index].contains(key);
    return boolean;
  }
  remove(key) {
    if (this.#hashTable.length === 0) return false;
    const index = this.#hash(key);
    if (!this.#hashTable[index]) return false;
    const boolean = this.#hashTable[index].remove(key);
    if (boolean) this.#length--;
    return boolean;
  }
  length() {
    return this.#length;
  }
  clear() {
    this.#hashTable = [];
    this.#instantiate();
  }
  keys() {
    if (this.#hashTable.length === 0) throw new Error('Add a key-value pair');
    const arrayOfKeys = [];
    for (let i = 0; i < this.#capacity; i++) {
      if (!this.#hashTable[i]) continue;
      this.#hashTable[i].keys(arrayOfKeys);
    }
    return arrayOfKeys;
  }
  values() {
    if (this.#hashTable.length === 0) throw new Error('Add a key-value pair');
    const arrayOfValues = [];
    for (let i = 0; i < this.#capacity; i++) {
      if (!this.#hashTable[i]) continue;
      this.#hashTable[i].values(arrayOfValues);
    }
    return arrayOfValues;
  }
  entries() {
    if (this.#hashTable.length === 0) throw new Error('Add a key-value pair');
    const arrayOfEntries = [];
    for (let i = 0; i < this.#capacity; i++) {
      if (!this.#hashTable[i]) continue;
      this.#hashTable[i].entries(arrayOfEntries);
    }
    return arrayOfEntries;
  }
}