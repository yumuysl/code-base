use std::collections::HashMap;

pub fn learn_arr() {
    let mut myarr = Vec::new();
    myarr.push(1);
    myarr.push(2);
    myarr.insert(1, 8);
    println!("动态数组打印：{:?}", myarr);
}

struct Cat<T> {
    name: String,
    age: i32,
    life: Vec<T>,
}

pub fn arr_struct() {
    let mut cats = Vec::new();
    for i in 1..5 {
        let current_cat = Cat {
            name: String::from("智勇") + &i.to_string(),
            age: i,
            life: vec!["吃饭", "睡觉", "拉撒"],
        };
        cats.push(current_cat);
    }

    for (i, v) in cats.iter().enumerate() {
        println!("第{i}个宠物：");
        println!("宠物名字：{}", v.name);
        println!("宠物年龄：{}", v.age);
        println!("宠物生活习惯：{:?}", v.life)
    }
}

pub fn hashmap_struct() {
    let myarr = vec![("兰州拉面", 20), ("沙县小吃", 20), ("西贝", 30)];
    let mygems: HashMap<_, _> = myarr.into_iter().collect();
    println!("使用其他数据结构生成哈希表：{:?}", mygems);
}
