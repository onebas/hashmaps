import { LinkedList } from "./linked.js";

class HashMap{

    constructor(){
        this.buckets = [];
        this.capacity = 16;
        this.load = 0.75;
    }

    #hash(key){
        let hashCode = 0;
        const primeNumber = 17;

        for(let i=0; i<key.length; i++){
            hashCode = (hashCode*primeNumber + key.charCodeAt(i)) % this.capacity;
        }  
        return hashCode;
    }

    #increaseBuckets(){
        this.capacity *= 2;
        let newBuckets = [];
        let actualBuckets = this.buckets.filter(() => { return true });
        for(let bucket of actualBuckets){
            bucket.getItems().forEach((element)=>{
                let hashCode = this.#hash(element.key);
                if(!newBuckets.hasOwnProperty(hashCode)) newBuckets[hashCode] = new LinkedList();
                if(newBuckets[hashCode].contains(element.key)){
                    newBuckets[hashCode].changeValue(key, value);
                }
                else{
                    newBuckets[hashCode].append({key: element.key, value: element.value});
                }
            });
        }
        this.buckets = newBuckets;
    }
    
    length(){
        let counter = 0;
        this.buckets.forEach((list)=>{

            counter+= list.size();
        });
        return  counter;
    }

    set(key, value){
        if(this.length() >= this.load * this.capacity){
            this.#increaseBuckets();

        }

        let hashCode = this.#hash(key);
        if(this.buckets[hashCode] == null) this.buckets[hashCode] = new LinkedList();
        if(this.buckets[hashCode].contains(key)){
            this.buckets[hashCode].changeValue(key, value);
        }
        else{
            this.buckets[hashCode].append({key, value});
        }
    }

    get(key){
        let hashCode = this.#hash(key);
        if(this.buckets[hashCode] == null) return null;

        return this.buckets[hashCode].findValue(key);
    }

    has(key){
        let hashCode = this.#hash(key);
        if(this.buckets[hashCode] == null) return null;

        return this.buckets[hashCode].contains(key);
    }

    remove(key){
        let hashCode = this.#hash(key);
        if(this.buckets[hashCode] == null) return false;
        if(this.buckets[hashCode].contains(key)){
            this.buckets[hashCode].remove(key);
            return true;
        }
        return false;
    }

    clear(){
        this.buckets.length = 0;
    }

    keys(){
        let keyArr = [];
        this.buckets.forEach((list) => {
            let items = list.getItems();
            items.forEach((element) => {
                keyArr.push(element.key);
            });
        });
        
        return keyArr;
    }

    values(){
        let valArr = [];
        this.buckets.forEach((list) => {
            let items = list.getItems();
            items.forEach((element) => {
                valArr.push(element.value);
            });
        }); 
        return valArr;
    }

    entries(){
        let entryArr = [];
        this.buckets.forEach((list) => {
            let items = list.getItems();
            items.forEach((element) => {
                entryArr.push(element);
            });
        });


        return entryArr;
    }
}