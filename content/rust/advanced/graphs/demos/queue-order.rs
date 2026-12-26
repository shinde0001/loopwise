use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();
    queue.push_back("Ash Bay");
    queue.push_back("Birch Cove");
    println!("{:?}", queue.pop_front());
    queue.push_back("Old Mill");
    println!("{:?}", queue.pop_front());
    println!("{:?}", queue.pop_front());
    println!("{:?}", queue.pop_front());
}
