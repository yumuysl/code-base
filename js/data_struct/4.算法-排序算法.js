//各种排序算法封装

class Sort {
  //交换位置
  #swap(data, a, b) {
    let tmp = data[a];
    data[a] = data[b];
    data[b] = tmp;
    return true;
  }

  //*********************  冒泡排序  *********************
  maoPaoSort(data) {
    //有多少数据就要循环多少次
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data.length - i; j++) {
        if (data[j] > data[j + 1])
          //从小到大排序
          this.#swap(data, j, j + 1);
      }
    }
  }

  //*********************  选择排序  *********************
  selecSort(data) {
    let mix;
    for (let i = 0; i < data.length - 1; i++) {
      mix = i;
      for (let j = i; j < data.length; j++) {
        if (data[j] < data[mix]) {
          mix = j;
        }
      }
      if (data[i] > data[mix]) {
        this.#swap(data, mix, i);
      }
    }
  }

  //*********************  插入排序  *********************
  insertSort(data) {
    let tmp = 0;
    let adr = 0;
    for (let i = 1; i < data.length; i++) {
      tmp = data[i];
      for (let j = i; j > 0; j--) {
        //后移
        if (data[j - 1] > tmp) {
          data[j] = data[j - 1];
          adr = j - 1;
        }
      }
      if (data[adr] > tmp) {
        data[adr] = tmp;
      }
      //console.log(data);
    }
  }

  //********************* 归并排序 *********************
  //合并
  #merge(left, right) {
    //比较
    let i = 0;
    let j = 0;
    const result = [];

    while (i < left.length && j < right.length) {
      result.push(left[i] <= right[j] ? left[i++] : right[j++]);
      //console.log(result)
    }

    //合并为一个数组
    return result.concat(i < left.length ? left.slice(i) : right.slice(j));
  }

  //从中间划分
  mergeSort(data) {
    //当 data.length <= 1 时会终止递归
    if (data.length > 1) {
      let middle = Math.floor(data.length / 2);
      let left = this.mergeSort(data.slice(0, middle));
      let right = this.mergeSort(data.slice(middle, data.length));
      data = this.#merge(left, right);
    }
    return data;
  }

  //********************* 快速排序 *********************
  quirtSort(data) {
    if (data.length < 2) {
      return data;
    }

    let basies = data[0];
    //左边
    let minData = data.slice(1).filter((item) => item < basies);
    //右边
    let maxData = data.slice(1).filter((item) => item >= basies);
    return this.quirtSort(minData)
      .concat(basies)
      .concat(this.quirtSort(maxData));
  }

  //********************* 计数排序 *********************
  //找到最大数
  #findMax(data) {
    let max = data[0];
    for (let i = 0; i < data.length; i++) {
      if (max < data[i]) {
        max = data[i];
      }
    }
    return max;
  }

  //计数排序
  countSort(data) {
    let maxNum = this.#findMax(data);
    let newArrs = new Array(maxNum + 1); //生成具有maxNum+1个元素的空数组
    //console.log(newArrs);
    data.forEach((item, index) => {
      if (!newArrs[item]) {
        newArrs[item] = 0;
      }
      newArrs[item]++;
    });

    //合并
    data = [];
    let i = 0;
    newArrs.forEach((item, index) => {
      while (item > 0) {
        data[i++] = index;
        item--;
      }
    });
    return data;
  }

  //********************* 桶排序 *********************
  //创建桶为桶内数据排序
  #createBucket(data, bucketSize) {
    let maxValue = Math.max(...data);
    let minValue = Math.min(...data);

    //桶数
    let bucketNum = Math.floor((maxValue - minValue) / bucketSize) + 1; //加 1 表示存储个数的最后一个数

    //把桶准备好,区别各桶
    let buckts = [...Array(bucketNum)].map(() => []);

    //下面效果同上，但更易理解
    // for(let i=0; i<bucketNum; i++){
    //   buckts[i] = [];
    // }

    //把数据分类到对应的桶
    for (let i = 0; i < data.length; i++) {
      let index = Math.floor((data[i] - minValue) / bucketSize);
      buckts[index].push(data[i]);
    }
    return buckts;
  }

  //所有数据排序
  #sortMerge(buckets) {
    //为每个桶内的数据排序
    for (let i = 0; i < buckets.length; i++) {
      this.selecSort(buckets[i]); //采用上面的选择排序算法
    }

    //拆桶返回数据
    let data = [];
    for (let i = 0; i < buckets.length; i++) {
      data.push(...buckets[i]);
    }
    return data;
  }

  //传入数据，bucketSize表示每个桶里默认有3个数
  bucketSort(data, bucketSize = 3) {
    if (data.length < 2) {
      return data;
    }

    //创建桶并分装数据
    const buckets = this.#createBucket(data, bucketSize);

    //排序合并
    return this.#sortMerge(buckets);
  }

  //********************* 基数排序 *********************
  jishuSort(data) {
    const base = 10;
    let divider = 1; //初始从个位数开始排序
    let maxVal = Math.max(...data);
    while (divider <= maxVal) {
      const buckets = [...Array(10)].map(() => []); //创建10个桶
      for (let val of data) {
        buckets[Math.floor(val / divider) % base].push(val);
      }
      data = [].concat(...buckets);
      divider *= base; //位数
    }

    return data;
  }
}

let myarray = [200, 12, 45, 36, 12, 555, 11, 55, 44, 2, 31, 66, 152, 314];
console.log(myarray, myarray.length);

let paixu = new Sort();

//冒泡
// paixu.maoPaoSort(myarray);
// console.log("排序后", myarray, myarray.length);

//选择
paixu.selecSort(myarray);
console.log("排序后：", myarray, myarray.length);

//插入
//paixu.insertSort(myarray);

//归并
//let result = paixu.mergeSort(myarray);

//快速
// let result = paixu.quirtSort(myarray)
// console.log(result)

//计数
//let result = paixu.countSort(myarray)

//桶排序
//let result = paixu.bucketSort(myarray)

//基数排序
// let result = paixu.jishuSort(myarray)
// console.log(result)

