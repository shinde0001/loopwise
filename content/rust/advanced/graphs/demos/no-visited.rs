use std::collections::VecDeque;

fn main() {
    let ports = ["North Pier", "Ash Bay", "Birch Cove"];
    let next_to: Vec<Vec<usize>> = vec![vec![1, 2], vec![0, 2], vec![0, 1]];
    let mut queue = VecDeque::new();
    queue.push_back(0);
    let mut visits = vec![0; ports.len()];
    for _ in 0..12 {
        let port = queue.pop_front().unwrap();
        visits[port] += 1;
        for &other in &next_to[port] {
            queue.push_back(other);
        }
    }
    println!("visits after 12 steps: {:?}, still waiting: {}", visits, queue.len());
}
