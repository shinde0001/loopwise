use std::collections::VecDeque;

fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point", "Birch Cove", "Pike Landing", "Fern Quay"];
    let routes = [(0, 1), (0, 5), (1, 2), (1, 3), (5, 6), (2, 4), (3, 4), (6, 7), (4, 7)];
    let mut next_to: Vec<Vec<usize>> = vec![Vec::new(); ports.len()];
    for (a, b) in routes {
        next_to[a].push(b);
        next_to[b].push(a);
    }
    let mut came_from: Vec<Option<usize>> = vec![None; ports.len()];
    let mut seen = vec![false; ports.len()];
    let mut queue = VecDeque::new();
    seen[0] = true;
    queue.push_back(0);
    while let Some(port) = queue.pop_front() {
        for &other in &next_to[port] {
            if !seen[other] {
                seen[other] = true;
                came_from[other] = Some(port);
                queue.push_back(other);
            }
        }
    }
    let mut path = vec![ports[7]];
    let mut at = 7;
    while let Some(before) = came_from[at] {
        path.push(ports[before]);
        at = before;
    }
    path.reverse();
    println!("{}", path.join(" -> "));
}
