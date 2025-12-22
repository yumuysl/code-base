#[derive(Debug)]
struct Cat {
    name: String,
    age: u32,
    weight: u32,
}

pub fn handle_cat() {
    let cat1 = Cat {
        name: String::from("智勇"),
        age: 1,
        weight: 5,
    };

    println!("结构体cat：{:?}", cat1)
}
