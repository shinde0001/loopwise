use std::io;

enum Deck {
    Empty,
    Loading(u32),
    Full,
}

const CAPACITY: u32 = 10;

fn load(deck: &Deck, n: u32) -> Result<Deck, String> {
    let now = match deck {
        Deck::Empty => 0,
        Deck::Loading(k) => *k,
        Deck::Full => return Err(String::from("deck is full")),
    };
    if n == 0 {
        Err(String::from("bad number"))
    } else if now + n > CAPACITY {
        Err(String::from("no room"))
    } else if now + n == CAPACITY {
        Ok(Deck::Full)
    } else {
        Ok(Deck::Loading(now + n))
    }
}

fn unload(deck: &Deck) -> Result<Deck, String> {
    match deck {
        Deck::Empty => Err(String::from("deck is empty")),
        Deck::Loading(_) | Deck::Full => Ok(Deck::Empty),
    }
}

fn show(deck: &Deck) -> String {
    match deck {
        Deck::Empty => String::from("empty"),
        Deck::Loading(k) => format!("{} of {}", k, CAPACITY),
        Deck::Full => String::from("full"),
    }
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut deck = Deck::Empty;
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        let result = if parts[0] == "unload" && parts.len() == 1 {
            unload(&deck)
        } else if parts[0] == "load" && parts.len() == 2 {
            match parts[1].parse() {
                Ok(n) => load(&deck, n),
                Err(_) => Err(String::from("bad number")),
            }
        } else {
            Err(String::from("unknown order"))
        };
        match result {
            Ok(new_deck) => {
                deck = new_deck;
                println!("Deck: {}", show(&deck));
            }
            Err(message) => println!("Refused: {}", message),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
