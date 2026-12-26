use std::io;

// Each order makes the deck "empty", "N of 10" or "full".
// Right now the program keeps only a number, and cannot refuse anything.
fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut on_deck: u32 = 0;
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "load" && parts.len() == 2 {
            if let Ok(n) = parts[1].parse::<u32>() {
                on_deck += n;
            }
        } else if parts[0] == "unload" {
            on_deck = 0;
        }
        println!("Deck: {}", on_deck);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
