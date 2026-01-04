function backrack(state, choises, selectd, res) {
  if (state.length === choises.length) {
    res.push([...state]);
    return;
  }

  const duplicated = new Set();
  choises.forEach((value, index) => {
    if (!selectd[index] && !duplicated.has(value)) {
      state.push(value);
      duplicated.add(value);
      selectd[index] = true;
      backrack(state, choises, selectd, res);
      state.pop();
      selectd[index] = false;
    }
  });
}

function permutationsI(nums) {
  const res = [];
  const state = [];
  const selectd = new Array(nums.length).fill(false);
  backrack(state, nums, selectd, res);
  return res;
}

const myArr = [1, 2, 2, 3];
let result = permutationsI(myArr);
console.log("result：", result, result.length);
