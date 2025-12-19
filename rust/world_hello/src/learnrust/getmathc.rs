pub fn test_option() {
    let five = Some(5);
    plus_one(five);
    plus_one(None);
}

fn plus_one(x: Option<i32>) {
    let result = match x {
        None => None,
        Some(i) => Some(i + 1),
    };
    print!("value is {:?}", result);
}
