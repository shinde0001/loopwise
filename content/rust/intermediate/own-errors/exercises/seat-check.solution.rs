use std::io;

enum SeatError {
    NotANumber(String),
    Nobody,
    TooMany { asked: u32, free: u32 },
}

fn book(text: &str, free: u32) -> Result<u32, SeatError> {
    let parsed: Result<u32, _> = text.parse();
    let people = match parsed {
        Ok(n) => n,
        Err(_) => return Err(SeatError::NotANumber(String::from(text))),
    };
    if people == 0 {
        return Err(SeatError::Nobody);
    }
    if people > free {
        return Err(SeatError::TooMany { asked: people, free });
    }
    Ok(free - people)
}

fn main() {
    let mut free = 40;
    loop {
        let text = read_line();
        if text == "end" {
            break;
        }
        match book(&text, free) {
            Ok(left) => {
                free = left;
                println!("Booked, {} seats left", free);
            }
            Err(SeatError::NotANumber(t)) => println!("'{}' is not a number. Please type digits.", t),
            Err(SeatError::Nobody) => println!("A booking needs at least one person."),
            Err(SeatError::TooMany { asked, free }) => println!("{} asked, only {} free. Next ferry?", asked, free),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
