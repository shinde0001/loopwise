const CAPACITY: u32 = 10;

fn board(deck: u32, n: u32) -> Result<u32, String> {
    if deck + n > CAPACITY {
        Err(String::from("no room"))
    } else {
        Ok(deck + n)
    }
}

fn main() {
    let mut seed: u64 = 7;
    let mut deck = 0;
    let mut refused = 0;
    for step in 1..=1000 {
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
        assert!(deck <= CAPACITY, "the deck holds {} at step {}", deck, step);
    }
    println!("1000 steps, the deck never passed {}, {} refused", CAPACITY, refused);
}
