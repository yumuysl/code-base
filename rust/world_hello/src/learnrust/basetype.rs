pub fn string_test() {
    let mut name = String::from("李白");
    name.push(' ');
    name.push_str("是个剑客");
    println!("push_str：{}", name);
    name.insert_str(3, "666");
    println!("insert_str：{}", name);
    //name.replace_range("666", "999", 2);
    println!("replacen：{}", name.replacen("666", "999", 2));
    let front_str: String = String::from("hhhhhh，");
    let full_name = front_str + &name;
    println!("full_name：{}", full_name);
    name.clear();
    println!("clear:{}", name)
}

pub fn float_number() {
    let a: f64 = 0.1;
    let b: f64 = 0.2;
    println!("0.1 + 0.2 = {}", a + b);
    assert!((0.1_f64 + 0.2 - 0.3).abs() < 0.00001)
}
