use std::collections::BinaryHeap;

fn main() {
    let mut heap = BinaryHeap::new();
    for late in [15, 40, 5, 25] {
        heap.push(late);
    }
    println!("biggest waiting: {:?}", heap.peek());
    while let Some(late) = heap.pop() {
        println!("send the boat that is {} minutes late", late);
    }
}
