/*
* 生命周期: livelife
* 泛型和特征：learnrust
*/

// use world_hello::learnrust::basetype;
// use world_hello::learnrust::beloneauth;
// use world_hello::learnrust::learnstruct;
use world_hello::learnrust::closure;
use world_hello::learnrust::mindpoint;
use world_hello::learnrust::{self, allarray, learntrait, livelife};
use world_hello::structdata::link;

fn main() {
    // println!("基本类型：");
    // basetype::string_test();
    //
    // println!("所有权：");
    // beloneauth::get_name();
    //
    // println!("结构体：");
    // learnstruct::handle_cat();
    // // println!("函数：");
    // // self::learnrust::test::current_path();
    //
    // println!("特征：");
    // learntrait::create_buffer();
    //
    // println!("动态数组：");
    // allarray::arr_struct();
    //
    // println!("哈希表：");
    // allarray::hashmap_struct();
    // println!("声明周期：");
    // livelife::test3();
    //
    // println!("循环：");
    // cycle::getstrings();

    print!("生命周期：");
    livelife::test3();

    println!("闭包：");
    closure::add_number();
    closure::train();

    println!("智能指针");
    mindpoint::boxpoint();
    mindpoint::box_copy();
    mindpoint::vec_box();

    // println!("链表：");
    // link::test();
}
