---
title: HashMap
description: Why accessing elements in Hashmap is o(1) and not O(n)..?
date: 2026-07-16
tags:
  - DSA
  - HashMap
category: Python
readingTime: 6
---

Why accessing elements in Hashmap is o(1) and not O(n)..?

Accessing elements in an array is straightforward. We can just use the numerical indexing to get the element in that position. But it seems not so straightforward for hashmap as hashmap appear to be designed in a different way. Hashmaps consist of a key value pairs where instead of the numerical index, we use keys to access the associated values.



$array[i]$


The general misconception arises here that when we use the keys, which are strings most of the time, we would have to use a for loop to go through all the keys in the hashmap and find the matching ones using the `==` operator. Atleast that's the misconception I had when I was solving some of the Leetcode problems. But most of the solutions to the Leetcode problems were discussing that accessing an element in a Hashmap is O(1) which led me further learn about Hashmaps. By the end of this video, I will show you how accessing elements in Hashmap using string keys is just as fast as accessing elements in an array.

Arrays are contigous blocks of memory. The specific memory address for an element in array is easily computed by adding the index with the address of the first memeory block. In order to make Hashmaps similar to arrays, we should find a way to convert the keys, which are strings in our case, to indices of an array. One trick we can do to convert the string to numbers is to take the individual characters of the strings and convert them into corresponding ASCII code number as we know that, every character has an associated number in this formatting system. Since the string has multiple characters, we can take the ASCII number of each character and add them together to get a final number. This special operation of converting a string to number is called `Hashing` and we can create a simple Hash function implement this. This simple function of adding the individual characters run into problems soon. For example, we have two words which have same characters in them. As a result, the hash we get, which is sum of characters turns out to be same. This hash collision leads to ambiguity of who should get what hash number. A mathematical trickery is used to get around this limitation.......

You can check out this python Hash function. Though the internal implementaton of this hash function is not as simple as we described earlier, the basic idea remains the same, convert the string of character to numbers.

Now we have solved the problem of converting a string of characters to numbers. Yet we are nowhere near to use this number as the index in array directly. The numbers resulting from the hash function could be huge and in order to use the hash number directly as an index of an array. we would have to create arrays with enormous sizes, most of it left empty. This would be a huge waste of memory. In order to make this hash number usable, we now have to convert this hash number into something smaller. A clever implementation could solve this issue. First we can create a smaller array, say we can take the size 10 for our case. Now we need to find a way to turn this hash number to any value under 10. Dividing any value by modulo will output a number which will always be smaller or equal to the number we divide with. This trickery is used to convert any big number to a number within our given range. Usually, a small initial array is created with fixed size, in which each memory block is called a bucket. So noww, all we have to do is, create a small array with fixed buckets size, and then divide the hash number of the key by the bucket, so that, each key could be assigned to a bucket. 


Now, to retrive an element from the hashmap, we just have to convert the key to hash, use the modulo operator and get the corresponding value from the resulting index.


