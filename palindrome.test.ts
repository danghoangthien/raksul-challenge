// 1-b. Write unit tests that examines the functionality of the implementation. (using jest)
// 1-c. Calculate the time cost of your implementation using the O-notation.
// The time cost of the implementation is O(n), where n is the length of the string.
// This is because the implementation needs to reverse the string and compare it to the original string.

import { describe, it, expect } from '@jest/globals';
import { isPalindrome } from './palindrome';

describe('isPalindrome', () => {
    it('should return true if the string is a palindrome', () => {
        expect(isPalindrome('racecar')).toBeTruthy();
    });
    
    it('should return false if the string is not a palindrome', () => {
        expect(isPalindrome('hello')).toBeFalsy();
    });
});

