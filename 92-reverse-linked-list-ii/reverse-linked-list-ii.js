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
    let dummy =new ListNode(0);
    dummy.next = head;

    let beforeleft = dummy;

    for(let i = 0; i< left -1; i++){
        beforeleft = beforeleft.next;
    }

    let start = beforeleft.next;
    let prev = null;
    let current = start;

    for(let i = 0; i< right - left +1; i++){
        let nextNode = current.next;
        current.next = prev;
        prev = current;
        current = nextNode;
    }
    
    beforeleft.next = prev;
    start.next = current



    return dummy.next;
};