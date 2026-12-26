use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let mut heap = BinaryHeap::new();
    heap.push((Reverse(30), "Ash Bay"));
    heap.push((Reverse(10), "Old Mill"));
    heap.push((Reverse(30), "Reed Point"));
    heap.push((Reverse(20), "Birch Cove"));
    while let Some((Reverse(minutes), port)) = heap.pop() {
        println!("{} min: {}", minutes, port);
    }
}
