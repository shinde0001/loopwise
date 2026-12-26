use std::collections::VecDeque;

fn main() {
    let mut pier = VecDeque::new();
    pier.push_back("AB-12");
    pier.push_back("KL-07");
    pier.push_back("ZZ-99");
    println!("First: {:?}", pier.front());
    while let Some(car) = pier.pop_front() {
        println!("{} boards", car);
    }
    println!("Waiting: {}", pier.len());
}
