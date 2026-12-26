#[derive(Debug)]
enum BookingError {
    UnknownPort(String),
    NotANumber(String),
}

fn fare_of(port: &str) -> Result<u32, BookingError> {
    match port {
        "Ash Bay" => Ok(450),
        "Old Mill" => Ok(600),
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

fn main() {
    for port in vec!["Old Mill", "Atlantis"] {
        match fare_of(port) {
            Ok(f) => println!("{} cents", f),
            Err(BookingError::UnknownPort(p)) => println!("Unknown port {}. Ports: Ash Bay, Old Mill", p),
            Err(BookingError::NotANumber(t)) => println!("'{}' is not a number", t),
        }
    }
    println!("{:?}", people_from("two"));
}
