enum BookingError {
    NotANumber(String),
    TooMany { asked: u32, free: u32 },
}

impl BookingError {
    fn message(&self) -> String {
        match self {
            BookingError::NotANumber(text) => format!("'{}' is not a number", text),
            BookingError::TooMany { asked, free } => format!("{} asked, {} free", asked, free),
        }
    }
}

fn book(text: &str, free: u32) -> Result<u32, BookingError> {
    let parsed: Result<u32, _> = text.parse();
    let people = match parsed {
        Ok(n) => n,
        Err(_) => return Err(BookingError::NotANumber(String::from(text))),
    };
    if people > free {
        return Err(BookingError::TooMany { asked: people, free });
    }
    Ok(free - people)
}

fn main() {
    for text in vec!["12", "fifty", "50"] {
        match book(text, 40) {
            Ok(left) => println!("Booked, {} seats left", left),
            Err(BookingError::TooMany { free, .. }) => println!("Only {} seats. Next ferry?", free),
            Err(e) => println!("Error: {}", e.message()),
        }
    }
}
