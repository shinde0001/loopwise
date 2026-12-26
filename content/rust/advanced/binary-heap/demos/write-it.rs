use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let mut waiting = BinaryHeap::new();
    waiting.push((Reverse(615), "Heron"));
    waiting.push((Reverse(540), "Swan"));
    waiting.push((Reverse(700), "Wren"));
    println!("next: {:?}", waiting.peek().unwrap().1);
    while let Some((Reverse(departure), boat)) = waiting.pop() {
        println!("{} leaves at {}", boat, departure);
    }
}
