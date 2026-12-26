use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let mut heap = BinaryHeap::new();
    for departure in [1440, 615, 930, 700] {
        heap.push(Reverse(departure));
    }
    while let Some(Reverse(departure)) = heap.pop() {
        println!("next departure at minute {}", departure);
    }
}
