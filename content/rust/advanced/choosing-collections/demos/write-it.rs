use std::collections::{BTreeSet, HashSet, VecDeque};

fn main() {
    let cancelled = [1042, 7, 305, 7, 1042, 99];

    let unique: HashSet<u32> = cancelled.iter().cloned().collect();
    println!("unique cancelled: {}", unique.len());
    println!("is 305 cancelled: {}", unique.contains(&305));

    let ordered: BTreeSet<u32> = cancelled.iter().cloned().collect();
    println!("in order: {:?}", ordered);

    let mut queue: VecDeque<u32> = ordered.iter().cloned().collect();
    queue.push_front(1);
    println!("next to call: {:?}", queue.pop_front());
    println!("left in the queue: {}", queue.len());
}
