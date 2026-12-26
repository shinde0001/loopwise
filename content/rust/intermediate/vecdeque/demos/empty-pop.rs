use std::collections::VecDeque;

fn main() {
    let mut queue: VecDeque<&str> = VecDeque::new();
    queue.push_back("Lena");
    println!("{:?}", queue.pop_front());
    println!("{:?}", queue.pop_front());
    println!("{}", queue.is_empty());
}
