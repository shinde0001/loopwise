use std::collections::BinaryHeap;

#[derive(PartialEq, Eq, PartialOrd, Ord)]
struct Waiting {
    minutes_late: u32,
    boat: String,
}

fn main() {
    let mut heap = BinaryHeap::new();
    heap.push(Waiting { minutes_late: 15, boat: String::from("Heron") });
    heap.push(Waiting { minutes_late: 40, boat: String::from("Swan") });
    heap.push(Waiting { minutes_late: 15, boat: String::from("Wren") });
    while let Some(waiting) = heap.pop() {
        println!("{} ({} min late)", waiting.boat, waiting.minutes_late);
    }
}
