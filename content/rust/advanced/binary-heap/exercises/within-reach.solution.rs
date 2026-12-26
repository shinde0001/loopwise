use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};
use std::io;

fn main() {
    let routes: usize = read_line().parse().unwrap();
    let mut next_to: HashMap<String, Vec<(String, u32)>> = HashMap::new();
    for _ in 0..routes {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        let minutes: u32 = parts[2].parse().unwrap();
        next_to.entry(String::from(parts[0])).or_default().push((String::from(parts[1]), minutes));
        next_to.entry(String::from(parts[1])).or_default().push((String::from(parts[0]), minutes));
    }
    let wish = read_line();
    let (from, limit) = wish.split_once(',').unwrap();
    let limit: u32 = limit.parse().unwrap();
    let mut best: HashMap<String, u32> = HashMap::new();
    let mut heap = BinaryHeap::new();
    heap.push((Reverse(0), String::from(from)));
    let mut found = Vec::new();
    while let Some((Reverse(minutes), port)) = heap.pop() {
        if minutes > limit {
            break;
        }
        if best.contains_key(&port) {
            continue;
        }
        best.insert(port.clone(), minutes);
        if port != from {
            found.push((minutes, port.clone()));
        }
        if let Some(list) = next_to.get(&port) {
            for (other, leg) in list {
                if !best.contains_key(other) {
                    heap.push((Reverse(minutes + leg), other.clone()));
                }
            }
        }
    }
    println!("From {} within {} min:", from, limit);
    found.sort();
    for (minutes, port) in &found {
        println!("{}: {} min", port, minutes);
    }
    println!("Reachable: {}", found.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
