use std::collections::VecDeque;

fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point", "Birch Cove", "Pike Landing", "Fern Quay"];
    let routes = [(0, 1), (0, 5), (1, 2), (1, 3), (5, 6), (2, 4), (3, 4), (6, 7), (4, 7)];
    let mut next_to: Vec<Vec<usize>> = vec![Vec::new(); ports.len()];
    for (a, b) in routes {
        next_to[a].push(b);
        next_to[b].push(a);
    }
    let mut seen = vec![false; ports.len()];
    let mut queue = VecDeque::new();
    seen[0] = true;
    queue.push_back(0);
    let mut order = Vec::new();
    while let Some(port) = queue.pop_front() {
        order.push(ports[port]);
        for &other in &next_to[port] {
            if !seen[other] {
                seen[other] = true;
                queue.push_back(other);
            }
        }
    }
    println!("{}", order.join(", "));
}
