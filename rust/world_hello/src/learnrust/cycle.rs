pub fn getstrings() {
    let mut num_word_str: String = String::new();
    for i in 1..=9 {
        let mut current_code: i32 = 48;
        current_code += i;
        if let Some(ch) = std::char::from_u32(current_code as u32) {
            num_word_str.push(ch);
        }
    }
    for i in 'a'..='z' {
        num_word_str.push(i)
    }

    println!("循环：{}", &num_word_str)
}
