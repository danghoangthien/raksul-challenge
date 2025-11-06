// 2-b. Write the implementation that satisfies the test cases.
// Rotates a square matrix 90° counter-clockwise

export function rotateMatrixCCW(matrix: number[][]): number[][] {
  const n = matrix.length;
  
  if (n === 0) {
    return [];
  }
  
  const rotated = Array.from({ length: n }, () => Array(n).fill(null));

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      rotated[n - j - 1][i] = matrix[i][j];
    }
  }

  return rotated;
}

