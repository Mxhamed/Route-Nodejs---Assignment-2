/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
const findKthPositive = function (arr = [2, 3, 4, 7, 11], k = 5) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((right - left) / 2) + left;
    const missing = arr[mid] - 1 - mid;

    if (missing < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return left + k;
};

// console.log(findKthPositive([1, 2, 3, 4], 2));
