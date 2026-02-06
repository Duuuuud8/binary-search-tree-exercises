class Node {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinarySearchTree {
  constructor(root = null) {
    this.root = root;
  }

  /** insert(val): insert a new node into the BST with value val.
   * Returns the tree. Uses iteration. */

  insert(val) {
    const newNode = new Node(val);

    if (this.root === null) {
      this.root = newNode;
      return this;
    }

    let current = this.root;

    while (true) {
      if(val < current.val) {
        if(current.left === null) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }

  /** insertRecursively(val): insert a new node into the BST with value val.
   * Returns the tree. Uses recursion. */

  insertRecursively(val) {
    const newNode = new Node(val);

    if (this.root === null) {
      this.root = newNode;
      return this;
    }

    function helper(current) {
      if (val < current.val) {
        if (current.left === null) {
          current.left = newNode;
          return;
        }
        return helper(current.left);
      } else {
        if (current.right === null) {
          current.right = newNode;
          return;
        }
        return helper(current.right);
      }
    }

    helper(this.root);
    return this;
  }

  /** find(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses iteration. */

  find(val) {
    let current = this.root;

  while (current !== null) {
    if (val === current.val) return current;
    if (val < current.val) current = current.left;
    else current = current.right;
  }

  return undefined;
  }

  /** findRecursively(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses recursion. */

  findRecursively(val) {
    function helper(current) {
      if (current === null) return undefined;
      if (val === current.val) return current;
      if (val < current.val) return helper(current.left);
      return helper(current.right);
    }
    return helper(this.root);
  }

  /** dfsPreOrder(): Traverse the array using pre-order DFS.
   * Return an array of visited nodes. */

  dfsPreOrder() {
    const visited = [];

    function traverse(node) {
      if (node === null) return;
      visited.push(node.val);       // visit self first
      traverse(node.left);          // then left crew
      traverse(node.right);         // then right crew
    }

    traverse(this.root);
    return visited;
  }

  /** dfsInOrder(): Traverse the array using in-order DFS.
   * Return an array of visited nodes. */

  dfsInOrder() {
    const visited = [];

    function traverse(node) {
      if (node === null) return;
      traverse(node.left);          // left first
      visited.push(node.val);       // then self
      traverse(node.right);         // then right
    }

    traverse(this.root);
    return visited;
  }

  /** dfsPostOrder(): Traverse the array using post-order DFS.
   * Return an array of visited nodes. */

  dfsPostOrder() {
const visited = [];

    function traverse(node) {
      if (node === null) return;
      traverse(node.left);          // left
      traverse(node.right);         // right
      visited.push(node.val);       // self last
    }

    traverse(this.root);
    return visited;
  }

  /** bfs(): Traverse the array using BFS.
   * Return an array of visited nodes. */

  bfs() {
    const visited = [];
    const queue = [];

    if (this.root === null) return visited;

    queue.push(this.root);

    while (queue.length > 0) {
      const node = queue.shift();
      visited.push(node.val);

      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    return visited;
  }

  /** Further Study!
   * remove(val): Removes a node in the BST with the value val.
   * Returns the removed node. */

  remove(val) {
    let parent = null;
    let current = this.root;

    // 1) Walk down until we find the node (or hit null)
    while (current !== null && current.val !== val) {
      parent = current;
      if (val < current.val) current = current.left;
      else current = current.right;
    }

    if (current === null) return undefined;

    const removedNode = current;

    // Helper: replace parent's pointer (or root) to point at newChild
    const replaceChild = (parentNode, oldChild, newChild) => {
      if (parentNode === null) {
        this.root = newChild;
      } else if (parentNode.left === oldChild) {
        parentNode.left = newChild;
      } else {
        parentNode.right = newChild;
      }
    };

    // 2) Case A: node has NO children (leaf)
    if (current.left === null && current.right === null) {
      replaceChild(parent, current, null);
      return removedNode;
    }

    // 3) Case B: node has ONE child
    if (current.left === null || current.right === null) {
      const child = current.left !== null ? current.left : current.right;
      replaceChild(parent, current, child);
      return removedNode;
    }

    // 4) Case C: node has TWO children
    // Find the inorder successor: smallest in right subtree
    let successorParent = current;
    let successor = current.right;

    while (successor.left !== null) {
      successorParent = successor;
      successor = successor.left;
    }

    // Copy successor value into current node
    current.val = successor.val;

    // Remove successor node from its original spot
    // successor has at most ONE child (right child)
    const successorChild = successor.right; // may be null
    if (successorParent.left === successor) {
      successorParent.left = successorChild;
    } else {
      successorParent.right = successorChild;
    }

    return removedNode;
  }

  /** Further Study!
   * isBalanced(): Returns true if the BST is balanced, false otherwise. */

  isBalanced() {
    function height(node) {
      if (node === null) return 0;
      return 1 + Math.max(height(node.left), height(node.right));
    }

    function check(node) {
      if (node === null) return true;
      const leftH = height(node.left);
      const rightH = height(node.right);
      if (Math.abs(leftH - rightH) > 1) return false;
      return check(node.left) && check(node.right);
    }

    return check(this.root);
  }

  /** Further Study!
   * findSecondHighest(): Find the second highest value in the BST, if it exists.
   * Otherwise return undefined. */

  findSecondHighest() {
    if (this.root === null) return undefined;
    if (this.root.left === null && this.root.right === null) return undefined;

    let parent = null;
    let current = this.root;

    // Go to the rightmost node (the highest)
    while (current.right !== null) {
      parent = current;
      current = current.right;
    }

    // If the highest node has a left subtree,
    // second highest is the rightmost in that left subtree
    if (current.left !== null) {
      let node = current.left;
      while (node.right !== null) node = node.right;
      return node.val;
    }

    // Otherwise second highest is its parent
    return parent.val;
  }
}

module.exports = BinarySearchTree;
