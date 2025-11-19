// Problem 7:
// Create a function getUniqueValues that accepts two arrays and returns a new array containing only the unique values from both arrays, without any duplicates.

// Requirements:
// You must write the correct type for the function parameter and the return type.
// The function should handle arrays of strings or numbers.
// You are not allowed to use any built-in methods to solve this problem.
// Sample Input:
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
// Sample Output:
// [1, 2, 3, 4, 5, 6, 7];

function getUniqueValues<T extends string | number>(
  arr1: T[],
  arr2: T[]
): T[] {
  const taken: { [key: string]: true } = {};
  const uniqueArr: T[] = [];

  function addValue(value: T) {
    const key = String(value);
    if (!taken[key]) {
      taken[key] = true;
      uniqueArr[uniqueArr.length] = value;
    }
  }

  for (let i = 0; i < arr1.length; i++) addValue(arr1[i]!);
  for (let i = 0; i < arr2.length; i++) addValue(arr2[i]!);

  return uniqueArr;
}

// const array1 = [1, 2, 3, 4, 5];
// const array2 = [3, 4, 5, 6, 7];

console.log(getUniqueValues(array1, array2));
