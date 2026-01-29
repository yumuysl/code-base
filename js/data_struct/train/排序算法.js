function swap(arr, a, b) {
  let tmp = arr[a];
  arr[a] = arr[b];
  arr[b] = tmp;
}

function maopaoSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i; j++) {
      if (arr[j] > arr[j + 1]) {
        swap(arr, j + 1, j);
      }
    }
  }
}

function insertSort(arr) {
  let currentValue = null;
  let swapIndex = null;
  for (let i = 0; i < arr.length; i++) {
    currentValue = arr[i];
    for (let j = i; j > 0; j--) {
      if (arr[j - 1] > currentValue) {
        arr[j] = arr[j - 1];
        swapIndex = j - 1;
      }
    }
    if (arr[swapIndex] > currentValue) {
      arr[swapIndex] = currentValue;
    }
  }
}

const myArr = [8, 2, 1, 19, 32, 13, 4, 2, 7, 20, 39, 34, 76, 45];
console.log("排序前：", myArr);
// maopaoSort(myArr);
insertSort(myArr);
console.log("排序后：", myArr);
