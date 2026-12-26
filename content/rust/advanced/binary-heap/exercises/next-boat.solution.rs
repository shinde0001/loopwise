use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::io;

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut heap = BinaryHeap::new();
    for _ in 0..count {
        let line = read_line();
        let (boat, late) = line.split_once(',').unwrap();
        let late: u32 = late.parse().unwrap();
        heap.push((late, Reverse(String::from(boat))));
    }
    let mut number = 1;
    while let Some((late, Reverse(boat))) = heap.pop() {
        println!("{}. {} ({} min late)", number, boat, late);
        number += 1;
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
