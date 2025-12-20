/*
* 生命周期: livelife
* 泛型和特征：learnrust
*/
//use world_hello::learnrust::{self, basetype, cycle, learntrait, livelife};
use world_hello::learnrust::basetype;
use world_hello::learnrust::beloneauth;

fn main() {
    println!("基本类型：");
    basetype::float_number();

    println!("所有权：");
    beloneauth::get_name();

    // println!("函数：");
    // self::learnrust::test::current_path();
    //
    // println!("特征：");
    // learntrait::test_trait();
    //
    // println!("声明周期：");
    // livelife::test3();
    //
    // println!("循环：");
    // cycle::getstrings();
}
