function swap(arr, a, b) {
  let tmp = arr[a];
  arr[a] = arr[b];
  arr[b] = tmp;
}

function maoPaoSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 1; j < arr.length - i; j++) {
      if (arr[j] < arr[j - 1]) {
        swap(arr, j, j - 1);
      }
    }
  }
}

function selectSort(arr) {
  let minIndex = 0;
  for (let i = 0; i < arr.length; i++) {
    minIndex = i;
    for (let j = i; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    if (arr[i] > arr[minIndex]) {
      swap(arr, i, minIndex);
    }
  }
}

function insertSort(arr) {
  let tmp = 0;
  let currentIndex = 0;
  for (let i = 0; i < arr.length; i++) {
    tmp = arr[i];
    for (let j = i; j > 0; j--) {
      currentIndex = i;
      if (arr[j - 1] > arr[currentIndex]) {
        arr[j] = arr[j - 1];
        currentIndex = j - 1;
      }
    }
    if (arr[currentIndex] < tmp) {
      arr[currentIndex] = tmp;
    }
  }
}

const myArr = [4, 2, 45, 46, 3, 1, 87, 32, 54, 32, 33, 8, 6];
console.log("排序前：", myArr);
// maoPaoSort(myArr);
selectSort(myArr);
// insertSort(myArr);
console.log("排序后：", myArr);
