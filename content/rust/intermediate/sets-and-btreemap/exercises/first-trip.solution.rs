use std::collections::HashSet;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut cards: HashSet<String> = HashSet::new();
    for _ in 0..count {
        let card = read_line();
        if cards.insert(card.clone()) {
            println!("{}: first trip", card);
        } else {
            println!("{}: again", card);
        }
    }
    println!("{} trips, {} passengers", count, cards.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
