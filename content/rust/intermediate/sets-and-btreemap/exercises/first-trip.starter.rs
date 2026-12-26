use std::collections::HashSet;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let cards: HashSet<String> = HashSet::new();
    for _ in 0..count {
        let card = read_line();
        println!("{}: first trip", card);
    }
    println!("{} trips, {} passengers", count, cards.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
