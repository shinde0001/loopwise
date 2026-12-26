use std::io;

fn number_of(text: &str) -> Option<u32> {
    text.parse().ok()
}

fn in_range(n: u32) -> Option<u32> {
    if n >= 1 && n <= 99 {
        Some(n)
    } else {
        None
    }
}

fn price(n: u32) -> u32 {
    if n <= 50 {
        450
    } else {
        250
    }
}

fn main() {
    loop {
        let code = read_line();
        if code == "end" {
            break;
        }
        let number = code.strip_prefix("T-").and_then(number_of).and_then(in_range);
        match number {
            Some(n) => println!("Ticket {}: {} cents", n, price(n)),
            None => println!("Not a ticket: {}", code),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
