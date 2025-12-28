function swap(arr, a, b) {
  let tmp = arr[a];
  arr[a] = arr[b];
  arr[b] = tmp;
}

function insertSort(arr) {
  let index = 0;
  for (let i = 0; i < arr.length; i++) {
    let data = arr[i];
    for (let j = i; j > 0; j--) {
      if (arr[j - 1] > data) {
        index = j - 1;
        arr[j] = arr[j - 1];
      }
    }
    if (arr[index] > data) {
      arr[index] = data;
    }
  }
}

function maopaoSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i; j++) {
      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
      }
    }
  }
}

function selectSort(arr) {
  let min = 0;
  for (let i = 0; i < arr.length; i++) {
    min = i;
    for (let j = i; j < arr.length; j++) {
      if (arr[j] < arr[min]) {
        min = j;
      }
    }
    if (arr[min] < arr[i]) {
      swap(arr, i, min);
    }
  }
}

let myArr = [8, 10, 12, 14, 3, 9, 1, 0, 7, 8, 45, 100, 65];
//insertSort(myArr);
// maopaoSort(myArr);
selectSort(myArr);
console.log(myArr);
