pub fn string_test() {
    let weight = 24;
    let _age = 15.4;
    let (_a, mut _b): (bool, bool) = (true, false);
    let _a = "sdf";
}

pub fn float_number() {
    let a: f64 = 0.1;
    let b: f64 = 0.2;
    println!("0.1 + 0.2 = {}", a + b);
    assert!((0.1_f64 + 0.2 - 0.3).abs() < 0.00001)
}
