/******************** Numbers *************************/
// factorial of number
function factorial(num) {
  if (num === 0 || num === 1) {
    return 1;
  }
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
console.log("Factorial of number", factorial(5));

// Factorial of number using arrow function
const factorialArrow = (num) => {
  if (num === 0 || num === 1) {
    return 1;
  }
  return num * factorialArrow(num - 1);
};
console.log("Factorial of number using arrow function", factorialArrow(5));

/******************** Array Operations *************************/
const arr = [1, 2, "a", 4, "a", 6, "a", 8, 9];

// Remove Duplicate
const removeDuplicate = arr.filter((item, index) => arr.indexOf(item) === index);
console.log("Remove duplicate", removeDuplicate);

//Update a to 0
const updatedArr = arr.map((item) => (item === "a" ? 0 : item));
console.log("Update a letter", updatedArr);

// reverse Array
const reverseArray = arr.slice().reverse();
console.log("Reverse array", reverseArray);

const arr1 = [1, 5, 2, 6, 7, 8, 9, 2, 4, 3];
// Remove duplicate in array
const uniqueArr = [...new Set(arr1)];
console.log("Remove duplicate", uniqueArr);

// Find the largest number in array
const largestNum = Math.max(...arr1);
console.log("Largest number", largestNum);

// Find the smallest number in array
const smallestNum = Math.min(...arr1);
console.log("Smallest number", smallestNum);

// Find the largest number in array using traditional function
function largestNumber(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log("Largest number using traditional way", largestNumber(uniqueArr));

// Sum of array
const sum = uniqueArr.reduce((total, num) => total + num, 0);
console.log("Sum of array", sum);

// Sum without reduce
const sumArray = (a) => {
  let total = 0;
  for (const num of a) {
    total += num;
  }
  return total;
};
console.log("Sum of array1:", sumArray(arr1));

// Add array unique numbers using Tradiation function
function add(x) {
  let set = new Set(x);
  let res = 0;
  let newArray = Array.from(set);
  res = newArray.reduce(function (acc, item) {
    return acc + item;
  });
  console.log("Add array", res);
  return res;
}
add(arr1);

// cummlative sum of array
const cumulativeSum = arr => {
  let sum = 0;
  return arr.map(num => sum += num);
};

console.log(cumulativeSum([1, 2, 3, 4]));

// Sort array ascending
const ascending = arr1.sort((a, b) => a - b);
console.log("Ascending:", ascending);

// Sort array descending
const descending = arr1.sort((a, b) => b - a);
console.log("descending:", descending);

// Even number
const evenNumber = arr1.filter((acc) => acc % 2 === 0);
console.log("Even number", evenNumber);

// Odd Number
const oddNumber = arr1.filter((acc) => acc % 2 !== 0);
console.log("Odd number", oddNumber);

// Prime numbers
let primeNumbers = [...new Set(arr1)].filter((num) => {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
});
console.log("Prime numbers:", primeNumbers);

// Prime numbers another way
let primeNumber = arr.filter((item, index) => {
  return item / index === 1 || item / 1 === 1;
});
console.log("Prime numbers", primeNumber);

//doubled Number
const doubledNumber = arr1.map((acc) => acc * 2);
console.log("Doubled Number", doubledNumber);

//Squared Number
const squaredNum = arr1.map((acc) => acc * acc);
console.log("Squared Number", squaredNum);

// Flatten array
function flattenArr(arr) {
  return arr.flat(Infinity);
}
console.log(flattenArr([1, [2, [3, 4]], 5]));

// flatten array another way
function flattenArr(arr) {
  return arr.reduce((acc, val) =>
    acc.concat(Array.isArray(val) ? flattenArr(val) : val), []);
}
console.log(flattenArr([1, [2, [3, 4]], 5]));

// flattern array using tostring
let flattened = arr.toString().split(',').map(Number);
console.log(flattened);

// Anagram check in array of string
function groupAnagrams(words) {
  const map = new Map();
  for (let word of words) {
    const key = word.split("").sort().join(""); // sort word → unique key
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key).push(word);
  }
  return Array.from(map.values());
}
console.log(
  groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
);

// Anagram check in array of string another way
const anagramsArr = (words) =>
  Array.from(
    words.reduce((map, word) => {
      const key = [...word].sort().join(""); // spread for ES6 style
      (map.get(key) || map.set(key, []).get(key)).push(word);
      return map;
    }, new Map()).values()
  );

console.log(anagramsArr(["eat", "tea", "tan", "ate", "nat", "bat"]));

/******************** String *************************/

// Unique String Count
const str = "apple";
function uniquechar(str) {
  let sliced = str.slice(0, 5);
  let newString = [];
  for (let i = 0; i < sliced.length; i++) {
    let char = sliced.charAt(i);
    if (!newString.includes(char)) {
      newString.push(char);
    }
  }
  console.log("Unique characters:", newString);
  let len = str.length;
  console.log("Length of original string:", len);
  let newLen = newString.length;
  console.log("String unique Length", newLen);
}
uniquechar(str);

// Unique string in another way
function uniqueStr(s) {
  let newStr = new Set();
  let x = "";
  for (let char of s) {
    if (!newStr.has(char)) {
      x += char;
      newStr.add(char);
    }
  }
  return x.length;
}
console.log("Unique string", uniqueStr("affeermative"));

// String Reverse
function strReverse(str) {
  let x = str.split("").reverse().join("");
  console.log("string reverse", x);
}
strReverse(str);

// Vowels Count
function vowelsCount(str) {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  let count = 0;
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log(vowelsCount("madam"));

// Vowels Count using arrow function
const countVowels = (str) => {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  return str.toLowerCase().split('').filter(char => vowels.includes(char)).length
}
console.log(countVowels("malayalam"));

// Stirng Palindrome
function isPalindrome(strX) {
  var reversedStr = strX.split("").reverse().join("");
  return strX === reversedStr;
}
console.log(isPalindrome("madam"));

// Number To String convert Palindrome
function isNumberPalindrome(num) {
  var str = num.toString();
  var reversedStr = str.split("").reverse().join("");
  return str === reversedStr;
}
console.log(isNumberPalindrome(121));

let array = ["malayalam"];
let palindrome = array.map((a) => {
  let reverseArr = a.split("").reverse().join("");
  return reverseArr == array;
});
console.log("Is Palindrome", palindrome);

// Longest Word in sentence
const sentence = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";

function longWord(sentence) {
  let words = sentence.split(' ');
  let longest = "";
  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
};
console.log("Longest word is:", longWord(sentence));

// Same long word in ES6
const longWord = (sentence) => {
  const words = sentence.split(' ');
  let longest = "";

  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
};
console.log(`longest word is: ${longWord(sentence)}`);

// Remove whitespace in string
function removeWhitespace(str) {
  return str.replace(/\s/g, '');
}
console.log(removeWhitespace("   Hello World   "));

// Remove whitespace using another way
function removeWhiteSpace(str) {
  return str.split(' ').join('');
}
console.log(removeWhiteSpace("   Hello World   "));

/******************** Objects *************************/

// Merge two Object
let obj1 = { name: "siva", age: 34, gender: "male" };
let obj2 = { address: "Chennai" };
const mergeObjects = (obj1, obj2) => ({ ...obj1, ...obj2 });
console.log("Merge Object", mergeObjects(obj1, obj2));

// delete Object
const deleteObject = () => {
  let mergedObj = mergeObjects(obj1, obj2);
  delete mergedObj.age;
  return mergedObj;
};
console.log("Delete Object", deleteObject());

//add Object
const addObject = () => {
  let updatedObj = deleteObject();
  updatedObj.pincode = 606601;
  return updatedObj;
};
console.log("Add Object", addObject());

// Object Entries
const objEntries = () => {
  let objEntry = Object.entries(obj1);
  return objEntry;
};
console.log("object entries", objEntries());

// Object Key
const objKeys = () => {
  let objKey = Object.keys(obj1);
  return objKey;
};
console.log("object entries", objKeys());

// Object values
const objValues = () => {
  let objVal = Object.values(obj1);
  return objVal;
};
console.log("object values", objValues());

//Object using bind method
const objBind = objKeys.bind(objValues());
console.log("object bind", objBind());

// Remove duplicate array of object and total budget above 18 age
const people = [
  { id: 1, name: "Jon Jones", age: 17, budget: 23000 },
  { id: 2, name: "Conor McGregor", age: 46, budget: 40000 },
  { id: 3, name: "Alex Pereira", age: 20, budget: 2700 },
  { id: 4, name: "Max Holloway", age: 16, budget: 40000 },
  { id: 5, name: "Khabib Nurmagomedov", age: 26, budget: 2700 },
  { id: 6, name: "Israel Adesanya", age: 34, budget: 15000 },
  { id: 7, name: "Henry Cejudo", age: 21, budget: 12000 },
  { id: 8, name: "Dustin Poirier", age: 20, budgetL: 20000 },
  { id: 9, name: "Francis Ngannou", age: 37, budget: 50000 },
  { id: 10, name: "Sean O'Malley", age: 17, budget: 8000 },
  { id: 5, name: "Khabib Nurmagomedov", age: 26, budget: 2700 },
  { id: 9, name: "Francis Ngannou", age: 37, budget: 50000 },
];

// Remove duplicates by ID
const uniqueObj = Array.from(
  new Map(people.map((obj) => [obj.id, obj])).values()
);
// Filter adults
const aboveAdultPerson = uniqueObj.filter((person) => person.age >= 18);
// calculate total budget
const totBudget = aboveAdultPerson.reduce((total, person) => {
  const budget = typeof person.budget === "number" ? person.budget : 0;
  return total + budget;
}, 0);

console.log("Total Budget:", totBudget);

// Remove duplicate in array of object
const data = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 1, name: "Alice" },
];

const unique = Object.values(
  data.reduce((acc, obj) => {
    acc[obj.id] = obj;
    return acc;
  }, {})
);
console.log(unique);

// Unique Another way
const unique1 = [
  ...new Map(data.map((obj) => [JSON.stringify(obj), obj])).values(),
];
console.log(unique1);

// Unique Alternative Using filter()
const unique2 = data.filter(
  (obj, index, self) => index === self.findIndex((o) => o.id === obj.id)
);
console.log(unique2);

// Add Array of object
let arr3 = [
  { id: 1, name: "xxx", age: 25 },
  { id: 2, name: "yyy", age: 30 },
  { id: 3, name: "zzz", age: 35 },
];

let adultAge = arr3.filter((acc) => acc.age >= 30);
console.log(adultAge);
let updateObj = adultAge.map((person) => {
  let newEntries = [];
  let updated = {
    id: person.id,
    name: person.name,
    age: person.age,
    address: "Chennai",
  };
  newEntries.push(updated);
  console.log(newEntries);
});

// Add new object entry in array of object
let newPerson = {
  id: 4,
  name: 'Ravi',
  designation: 'React Developer',
  age: 28,
  place: 'Bangalore'
};

function addArray(arr) {
  let index = arr.findIndex(person => person.id === 2);
  if (index !== -1) {
    arr.splice(index + 1, 0, newEntry);
  }
  return arr;
}
console.log(addArray(arr));

// Add new object based some condition and unique value to display
let arr2 = [
  { id: 1, name: 'XXX', age: 30, address: 'Chennai' },
  { id: 2, name: 'YYY', age: 35, address: 'Tvmalai' },
  { id: 3, name: 'ZZZ', age: 34, address: 'Theni' },
  { id: 3, name: 'ZZZ', age: 34, address: 'Theni' }];

let adultAge32 = arr2.filter((item, index) => item.age >= 32);
let uniquePerson = Array.from(new Map(adultAge32.map((obj) => [obj.id, obj])).values());

let newPersonVal = { id: 4, name: 'WWW', address: 'Madurai' };
let updatePerson = [...uniquePerson, newPersonVal];

console.log("Above age 32", adultAge32);
console.log("Remove duplicates", uniquePerson);
console.log("Updated value", updatePerson);

// Update one entry in array of object
function updateArr(arr) {
  return arr.map(person =>
    person.id === 3 ? { ...person, place: 'Coimbatore' } : person
  );
}
console.log(updateArr(arr));

// Update entry in array of object in another way
function updateArrAnotherWay(arr) {
  let updateIndex = arr.findIndex(person => person.id === 3);
  if (updateIndex !== -1) {
    arr[updateIndex] = {
      ...arr[updateIndex],
      place: 'Coimbatore'
    };
  }
  return arr;
}
console.log(updateArrAnotherWay(arr));

// Add address another way
let arr4 = [
  { id: 1, name: "xxx", age: 15, fee: 10 },
  { id: 2, name: "yyy", age: 20, fee: 20 },
  { id: 3, name: "zzz", age: 21, fee: 25 },
  { id: 4, name: "aaa", age: 17, fee: 18 },
];
function updateFee() {
  let updatedPeople = arr4
    .filter((person) => person.age >= 18)
    .map((person) => {
      person.address = "Chennai";
      return person;
    });
  return updatedPeople;
}
console.log(updateFee());

function addFee() {
  let aboveAge18 = arr4.filter((member) => member.age >= 18);
  console.log(aboveAge18);
  const newUpdateAddr = aboveAge18.map((member) => ({
    ...member,
    address: "tv-malai",
  }));
  console.log(newUpdateAddr);
}
addFee();


// XML HTTP request
let xhr = new XMLHttpRequest();
xhr.open('GET', 'https://api.example.com/data', true);
xhr.onload = function () {
  if (xhr.status === 200) {
    console.log(JSON.parse(xhr.responseText));
  }
};
xhr.send();

// Fetch API
fetch('https://example.com')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));

// AJAX request
$.ajax({
  url: 'https://api.example.com/data',
  type: 'GET',
  success: function (response) {
    console.log(response);
  },
  error: function (xhr, status, error) {
    console.error(error);
  }
});