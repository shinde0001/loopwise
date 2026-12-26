use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::new();
    queue.push_back("Lena");
    queue.push_back("Omar");
    queue.push_front("Ade");
    println!("{:?}", queue);
    println!("{:?} {:?}", queue.front(), queue.back());
    println!("{:?}", queue.pop_back());
    println!("{:?}", queue);
}
