var swapPairs = function(head) {

    if(head === null || head.next === null){
        return head;
    }

    let arr = [];
    let current = head;

    while(current != null){
        arr.push(current);
        current = current.next;
    }

    for(let i = 0; i + 1 < arr.length; i += 2){
        let temp = arr[i];
        arr[i] = arr[i+1];
        arr[i+1] = temp;
    }

    for(let i = 0; i < arr.length - 1; i++){
        arr[i].next = arr[i+1];
    }

    arr[arr.length-1].next = null;

    return arr[0];
};