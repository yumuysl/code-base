pub fn test() {
    let string1 = String::from("abcd");
    let string2 = "xyz";

    // let result = longest(string1.as_str(), string2);
    let result = (string1, string2);
    println!("模块livelife：The longest string is {:?}", result);
}

fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}

pub fn test1() {
    let x = String::from("abcd");
    let r = 6;
    println!("r: {}, x：{}，x的长度是{}, ", r, x, x.len());
}

pub fn test2() {
    let string1 = String::from("long string is long");
    let result;

    let string2 = String::from("xyz");
    result = longest(string1.as_str(), string2.as_str());

    println!("The longest string is {}", result);
}

struct ImportantExcerpt<'a> {
    part: &'a str,
}

pub fn test3() {
    let novel = String::from("Call me Ishmael. Some years ago...");
    let first_sentence = novel.split('.').next().expect("Could not find a '.'");
    let i = ImportantExcerpt {
        part: first_sentence,
    };
    print!("{}", i.part)
}
