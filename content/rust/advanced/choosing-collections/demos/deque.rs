use std::collections::VecDeque;

fn main() {
    let mut waiting: VecDeque<&str> = VecDeque::new();
    waiting.push_back("Pim");
    waiting.push_back("Halla");
    waiting.push_front("Captain");
    println!("{:?}", waiting);
    while let Some(next) = waiting.pop_front() {
        println!("boarding: {}", next);
    }
}
