// 2-a. Write unit tests that examines the functionality of a method that takes an n-by-n matrix, and rotates it 90-degrees counter-clockwise.

import { describe, test, expect } from '@jest/globals';
import { rotateMatrixCCW } from './rotateMatrix';

describe('rotateMatrixCCW', () => {
  test('rotates a 2x2 matrix correctly', () => {
    const input = [
      [1, 2],
      [3, 4],
    ];
    const expected = [
      [2, 4],
      [1, 3],
    ];

    expect(rotateMatrixCCW(input)).toEqual(expected);
  });

  test('rotates a 3x3 matrix correctly', () => {
    const input = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ];
    const expected = [
      [3, 6, 9],
      [2, 5, 8],
      [1, 4, 7],
    ];

    expect(rotateMatrixCCW(input)).toEqual(expected);
  });

  test('rotates a 1x1 matrix (should stay the same)', () => {
    const input = [[42]];
    const expected = [[42]];

    expect(rotateMatrixCCW(input)).toEqual(expected);
  });

  test('handles an empty matrix', () => {
    const input: number[][] = [];
    const expected: number[][] = [];

    expect(rotateMatrixCCW(input)).toEqual(expected);
  });
});

