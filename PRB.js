// Problem 1: Reverse a String
function R(str) {
  let rev = "";
  for (let i = str.length - 1; i >= 0; i--) {
    rev+= str[i];
  }
  return rev;
}

console.log(R("hello"));

// Problem 2: Count Vowels in a String
function V(str) {
  let c = 0;
  let v = "aeiouAEIOU";

  for (let i = 0; i < str.length; i++) {
    if (v.includes(str[i])) {
      c++;
    }
  }
  return c;
}

console.log(V("Shourav"));

// Problem 3: Check for Palindrome
function P(str) {
  let l = 0;
  let r = str.length - 1;

  while (l < r) {
    if (str[l] !== str[r]) {
      return false;
    }
    l++;
    r--;
  }
  return true;
}

console.log(P("madam"));

// Problem 4: Find the Maximum Number
function M(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}


console.log(M([5, 1, 9, 3]));

// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  let r= [];

  for (let i = 0; i < arr.length; i++) {
    if (!r.includes(arr[i])) {
      r.push(arr[i]);
    }
  }
  return r;
}


console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}


console.log(sumArray([1, 2, 3, 4])); 

// Problem 7: Find Even Numbers in an Array
function E(arr) {
  let e = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      e.push(arr[i]);
    }
  }
  return e;
}


console.log(E([1, 2, 3, 4, 5, 6])); 

// Problem 8: Capitalize First Letter of Each Word
function C(str) {
  let w = str.split(" ");
  let r = [];

  for (let i = 0; i < w.length; i++) {
    let word = w[i];
    let cap = word[0].toUpperCase() + word.slice(1); 
    r.push(cap);
  }
  return r.join(" ");
}

console.log(C("hello world")); 


// Problem 9: Find the Factorial of a Number
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5));

// Problem 10: PingPong Challenge

function P() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

P();
