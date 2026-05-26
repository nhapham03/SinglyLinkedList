console.log("Singly Linked List Assignment");

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function isHealthRecordSymmetric(head) {
  let values = [];
  let current = head;

  while (current !== null) {
    values.push(current.data);
    current = current.next;
  }

  // two pointers : Left and Right
  let left = 0;
  let right = values.length - 1;
  while (left < right) {
    if (values[left] !== values[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}

// test 1: symmertric - odd array

let n1 = new Node(100);
n1.next = new Node(90);
n1.next.next = new Node(130);
n1.next.next.next = new Node(90);
n1.next.next.next.next = new Node(100);
console.log("Expect return true", isHealthRecordSymmetric(n1));

// test 2: symmetric - even - expect true

let n2 = new Node(1000);
n2.next = new Node(220);
n2.next.next = new Node(220);
n2.next.next.next = new Node(1000);
console.log("Expect return true", isHealthRecordSymmetric(n2));

//test 3: not symmetric - odd array - expect false
let n3 = new Node(1000);
n3.next = new Node(220);
n3.next.next = new Node(9384);
console.log("Expect return false", isHealthRecordSymmetric(n3));

// EDGE CASES

// test 1: null - expect true
let n4 = new Node();
console.log("Expect return true", isHealthRecordSymmetric(n4));

// test 2: one single node - expect true
let n5 = new Node(999);
console.log("Expect return true", isHealthRecordSymmetric(n5));

//test 3: two nodes, different values - expect false
let n6 = new Node(123);
n6.next = new Node(555);
console.log("Expect return false", isHealthRecordSymmetric(n6));

// Time complexity: O(n)

// Space Complexity: O(n)
