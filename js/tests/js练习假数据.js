const formDataString = ["123456789abcdefghi@gkrmlnopqrseuvwxyzfsflsdfsflsffhvncertiretgfdg", "141517abacd", "@dfs@dfds&dfds*dsdfs"];

const formDataNum = [1,2,3,4,5,6,7,8,9,10,12,45,81,60,44,66,15015,4133,100000]

const formDataObject = {
  id: 1544,
  name: "张三",
  mobile: "18312345678",
  data: {
    money: 2000,
    weight: "60公斤",
    computer: "window 10",
    file: {
      "js": false,
      "c++": false,
      "php": true
    }
  },
  class: ["math", "english", "geology"]
}

const formDataArray = [
  {
    id: 1764,
    name: "张三",
    mobile: "18312345678",
    data: {
      money: 2000,
      weight: "60公斤",
      computer: "window 10",
      file: {
        "js": false,
        "c++": false,
        "php": true
      }
    },
    class: ["math", "english", "geology"]
  },
  {
    id: 1764,
    name: "王五",
    mobile: "18312345678",
    data: {
      money: 28200,
      weight: "10公斤",
      computer: "window 10",
      file: {
        "js": false,
        "c++": true,
        "php": true
      }
    },
    class: ["math", "english", "geology"]
  },
  {
    id: 2764,
    name: "李四",
    mobile: "18312345678",
    data: {
      money: 150000,
      weight: "75公斤",
      computer: "Linxu",
      file: {
        "js": false,
        "c++": true,
        "php": true
      }
    },
    class: ["math", "english", "geology"]
  }
]

export {formDataArray, formDataNum, formDataObject, formDataString}