/*
* 生命周期: livelife
* 泛型和特征：learnrust
*/
use world_hello::learnrust::{self, cycle, learntrait, livelife};

fn main() {
    self::learnrust::test::current_path();
    learntrait::test_trait();
    livelife::test3();
    cycle::getstrings();
}
