use std::io;

const CAPACITY: u32 = 10;

fn board(deck: u32, n: u32) -> Result<u32, String> {
    if deck + n > CAPACITY {
        Err(String::from("no room"))
    } else {
        Ok(deck + n)
    }
}

fn main() {
    let mut seed: u64 = read_line().parse().unwrap();
    let steps: u32 = read_line().parse().unwrap();
    let mut deck = 0;
    let mut refused = 0;
    for step in 1..=steps {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        let pick = ((seed >> 16) % 6) as u32;
        if pick == 0 {
            deck = 0;
        } else {
            match board(deck, pick) {
                Ok(new_deck) => deck = new_deck,
                Err(_) => refused += 1,
            }
        }
        if deck > CAPACITY {
            println!("Invariant broken at step {}", step);
            return;
        }
    }
    println!("Steps: {}, refused: {}, cars on deck: {}", steps, refused, deck);
    println!("Invariant held");
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
