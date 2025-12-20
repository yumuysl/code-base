//所有权、借用和引用
fn handle_full_name(first_name: &str, second_name: &str) -> String {
    let mut full_name = String::from("");
    full_name.push_str(first_name);
    full_name.push(' ');
    full_name.push_str(second_name);

    full_name
}

pub fn get_name() {
    let first_name = String::from("李");
    let second_name = String::from("白");
    let name = handle_full_name(&first_name, &second_name);
    println!("全名：{}", &name);
}
