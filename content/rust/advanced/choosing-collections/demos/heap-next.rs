use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let mut next_boats = BinaryHeap::new();
    next_boats.push(Reverse(1400));
    next_boats.push(Reverse(600));
    next_boats.push(Reverse(900));
    println!("earliest: {:?}", next_boats.peek().map(|r| r.0));
    while let Some(Reverse(minute)) = next_boats.pop() {
        println!("departs at {}", minute);
    }
}
