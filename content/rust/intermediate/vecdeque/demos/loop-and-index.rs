use std::collections::VecDeque;

fn main() {
    let mut queue = VecDeque::from(vec!["Lena", "Omar", "Yuki"]);
    queue.push_back("Sven");
    for name in &queue {
        println!("- {}", name);
    }
    for i in 0..queue.len() {
        println!("{}. {}", i + 1, queue[i]);
    }
    println!("{} {:?}", queue[1], queue.get(9));
}
