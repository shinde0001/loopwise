use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point", "Birch Cove", "Pike Landing", "Fern Quay"];
    let routes = [(0, 1, 40), (0, 5, 20), (1, 2, 30), (1, 3, 50), (5, 6, 95), (2, 4, 45), (3, 4, 25), (6, 7, 80), (4, 7, 60)];
    let mut next_to: Vec<Vec<(usize, u32)>> = vec![Vec::new(); ports.len()];
    for (a, b, minutes) in routes {
        next_to[a].push((b, minutes));
        next_to[b].push((a, minutes));
    }
    let mut best: Vec<Option<u32>> = vec![None; ports.len()];
    let mut heap = BinaryHeap::new();
    heap.push((Reverse(0), 0));
    while let Some((Reverse(minutes), port)) = heap.pop() {
        if best[port].is_some() {
            continue;
        }
        best[port] = Some(minutes);
        for &(other, leg) in &next_to[port] {
            if best[other].is_none() {
                heap.push((Reverse(minutes + leg), other));
            }
        }
    }
    for (index, name) in ports.iter().enumerate() {
        println!("{}: {} min", name, best[index].unwrap());
    }
}
