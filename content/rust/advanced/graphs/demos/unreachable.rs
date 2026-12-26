use std::collections::VecDeque;

fn main() {
    let ports = ["North Pier", "Ash Bay", "Lonely Islet"];
    let routes = [(0, 1)];
    let mut next_to: Vec<Vec<usize>> = vec![Vec::new(); ports.len()];
    for (a, b) in routes {
        next_to[a].push(b);
        next_to[b].push(a);
    }
    let mut legs: Vec<Option<usize>> = vec![None; ports.len()];
    let mut queue = VecDeque::new();
    legs[0] = Some(0);
    queue.push_back(0);
    while let Some(port) = queue.pop_front() {
        for &other in &next_to[port] {
            if legs[other].is_none() {
                legs[other] = Some(legs[port].unwrap() + 1);
                queue.push_back(other);
            }
        }
    }
    for (index, name) in ports.iter().enumerate() {
        match legs[index] {
            Some(n) => println!("{}: {} legs", name, n),
            None => println!("{}: no route", name),
        }
    }
}
