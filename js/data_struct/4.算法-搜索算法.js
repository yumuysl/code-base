class Search{

  //顺序搜索
  sequentialSearch(data,target){
    for(let i = 0; i<data.length-1; i++){
      if(data[i] == target){
        return i;
      }
    }
    return -1;
  }

  //二分搜索：前提是排好序的
  binarySearch(data, target){
    let indexFir = 0;
    let indexLa = data.length-1;
    let indexMid = indexFir + parseInt((indexLa - indexFir) / 2);
    if(indexFir <= indexLa){
      if(data[indexMid] == target) return '查到了，索引为：' + indexMid;
      if(target < data[indexMid]){
        let frontData = data.slice(0,indexMid);
        return this.binarySearch(frontData, target);
      }else{
        let endData = data.slice(indexMid, indexLa);
        return this.binarySearch(endData, target);
      }
    }else{
      return "查无此数";
    }
  }
    
  //哈希搜索：查找两数之和
  haxiSearch(data, target){
    let map = {};
    for(let i=0; i<data.length; i++){
      if(map[data[i]] !== undefined){
        return [ map[data[i]], i ];
      }else{
        map[target - data[i]] = i;
      }
    }
    return [];
  }

}

//有序数组
let myArray =  [4,6,10,23,33,41,50,64,71,83,95,102];
console.log(myArray);

let searchData = new Search();

//顺序搜索
// let backNum = searchData.sequentialSearch(myArray,50);

//二分查找
//let backNum = searchData.binarySearch(myArray,20);

//两数之和：暴力破解或者哈希，
let backNum = searchData.haxiSearch(myArray,83);
console.log(backNum);