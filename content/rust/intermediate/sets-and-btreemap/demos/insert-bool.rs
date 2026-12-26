use std::collections::HashSet;

fn main() {
    let mut cards = HashSet::new();
    for card in vec![1042, 77, 1042, 5, 77] {
        if cards.insert(card) {
            println!("{}: first trip", card);
        } else {
            println!("{}: again", card);
        }
    }
    println!("{} passengers, {}", cards.len(), cards.contains(&5));
}
