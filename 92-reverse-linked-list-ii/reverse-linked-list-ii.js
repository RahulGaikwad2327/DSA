/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} left
 * @param {number} right
 * @return {ListNode}
 */
var reverseBetween = function(head, left, right) {
    let stack =[];
    let current = head;
    position = 1;

    while(current != null){
        if(position >= left && position <= right){
            stack.push(current.val);
        }
        current = current.next;
        position++;

    }

       current = head;
       position = 1;

       while(current != null){
        if(position >= left && position <= right){
            current.val = stack.pop();
        }
        current = current.next;
        position++;

       }

       return head;
    
};