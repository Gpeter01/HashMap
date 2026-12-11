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
    let bucket = this.#hashTable[index];
    if (!bucket) bucket = new LinkedList();
    bucket.append(key, value);
    this.#length++;
  }
  get(key) {
    if (this.#hashTable.length === 0) return undefined;
    const index = this.#hash(key);
    let bucket = this.#hashTable[index];
    if (!bucket) return undefined;
    const value = bucket.get(key);
    if (!value) return undefined;
    return value;
  }
  has(key) {
    if (this.#hashTable.length === 0) return false;
    const index = this.#hash(key);
    let bucket = this.#hashTable[index];
    if (!bucket) return false;
    const boolean = bucket.contains(key);
    if (!boolean) return false;
    return boolean;
  }
  remove(key) {
    if (this.#hashTable.length === 0) return false;
    const index = this.#hash(key);
    let bucket = this.#hashTable[index];
    if (!bucket) return false;
    const boolean = bucket.remove(key);
    if (!boolean) return false;
    this.#length--;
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
      const bucket = this.#hashTable[i];
      if (!bucket) continue;
      bucket.keys(arrayOfKeys);
    }
    return arrayOfKeys;
  }
  values() {
    if (this.#hashTable.length === 0) throw new Error('Add a key-value pair');
    const arrayOfValues = [];
    for (let i = 0; i < this.#capacity; i++) {
      const bucket = this.#hashTable[i];
      if (!bucket) continue;
      bucket.values(arrayOfValues);
    }
    return arrayOfValues;
  }
  entries() {
    if (this.#hashTable.length === 0) throw new Error('Add a key-value pair');
    const arrayOfEntries = [];
    for (let i = 0; i < this.#capacity; i++) {
      const bucket = this.#hashTable[i];
      if (!bucket) continue;
      bucket.entries(arrayOfEntries);
    }
    return arrayOfEntries;
  }
}