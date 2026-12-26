use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let routes = [(0, 1, 10), (0, 2, 50), (1, 2, 5)];
    let mut next_to: Vec<Vec<(usize, u32)>> = vec![Vec::new(); 3];
    for (a, b, minutes) in routes {
        next_to[a].push((b, minutes));
        next_to[b].push((a, minutes));
    }
    let mut best: Vec<Option<u32>> = vec![None; 3];
    let mut heap = BinaryHeap::new();
    heap.push((Reverse(0), 0));
    let mut skipped = 0;
    while let Some((Reverse(minutes), port)) = heap.pop() {
        if best[port].is_some() {
            skipped += 1;
            continue;
        }
        best[port] = Some(minutes);
        for &(other, leg) in &next_to[port] {
            if best[other].is_none() {
                heap.push((Reverse(minutes + leg), other));
            }
        }
    }
    println!("{:?}, skipped {} old entries", best, skipped);
}
