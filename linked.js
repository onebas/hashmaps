class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class LinkedList{
    constructor(){
        this.root = null;
    }

    append(value){
        let item = new Node(value);
        if(this.root==null){
            this.root = item;
        }
        else{
            let temp = this.root;
            while(temp.next != null){
                temp = temp.next;
            }
            temp.next = item;
        }

    }

    size(){
        let counter = 0;
        let temp = this.root;
        while(temp!=null){
            counter++;
            temp = temp.next;
        }

        return counter;
    }


    contains(key){
        let temp = this.root;
        while(temp!=null){
            if(temp.value.key == key){
                return true;
            }
            temp=temp.next;
        }    
        return false;    
    }

    findValue(key){
        let temp = this.root;

        while(temp!=null){
            if(temp.value.key==key){ 
                return temp.value.value;
            }
            temp=temp.next;
        }

        return null;
    }

    getItems(){
        let temp = this.root;
        let output = [];
        while(temp != null){
            output.push(temp.value);
            temp = temp.next;
        } 
        return output;
    }

    remove(key){
        let temp = this.root;
        while(temp.next.value.key != key && temp.next!=null){
            temp=temp.next;
        }
        if(temp.next==null) return;
        if(temp.next.next==null){
            temp.next = null;
        }
        else{
            temp.next = temp.next.next;
        }
    }

    changeValue(key, value){
        let temp = this.root;
        while(temp.value.key!=key){
            temp=temp.next;
        }
        temp.value.value = value;
    }
}

export { LinkedList };