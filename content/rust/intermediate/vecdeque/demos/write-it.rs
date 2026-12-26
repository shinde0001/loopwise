use std::collections::VecDeque;

fn main() {
    let mut waiting = VecDeque::new();
    waiting.push_back("Lena");
    waiting.push_back("Omar");
    match waiting.pop_front() {
        Some(name) => println!("{} gets the last seat", name),
        None => println!("Nobody is waiting"),
    }
    println!("{:?}", waiting);
}
