enum BookingError {
    UnknownPort(String),
    NotANumber(String),
}

impl BookingError {
    fn message(&self) -> String {
        match self {
            BookingError::UnknownPort(p) => format!("no fare for {}", p),
            BookingError::NotANumber(t) => format!("'{}' is not a number", t),
        }
    }
}

fn fare_of(port: &str) -> Result<u32, BookingError> {
    match port {
        "Ash Bay" => Ok(450),
        _ => Err(BookingError::UnknownPort(String::from(port))),
    }
}

fn people_from(text: &str) -> Result<u32, BookingError> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(n) => Ok(n),
        Err(_) => Err(BookingError::NotANumber(String::from(text))),
    }
}

fn price(port: &str, count: &str) -> Result<u32, BookingError> {
    let fare = fare_of(port)?;
    let people = people_from(count)?;
    Ok(fare * people)
}

fn main() {
    for (port, count) in vec![("Ash Bay", "3"), ("Atlantis", "3"), ("Ash Bay", "x")] {
        match price(port, count) {
            Ok(cents) => println!("{} cents", cents),
            Err(e) => println!("Error: {}", e.message()),
        }
    }
}
