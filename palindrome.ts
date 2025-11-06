// 1-a. Write a method that determines whether or not the given string is a palindrome. 
// Method should take a string as an argument, and should return a boolean value.

export function isPalindrome(str: string): boolean {
    return str === str.split('').reverse().join('');
}

