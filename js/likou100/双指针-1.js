//双指针：移动零
function moveZeroes(nums) {
  let left = 0;
  let right = 0;
  let n = nums.lenght;
  while (right < n) {
    console.log("进入");
    if (nums[right] !== 0) {
      [nums[left], nums[right]] = [nums[right], nums[left]];
      left++;
    }
    right++;
    console.log("right: ", right, nums);
  }
}

let test1 = [0, 1, 0, 3, 12];
moveZeroes(test1);
console.log("test1:", test1);
