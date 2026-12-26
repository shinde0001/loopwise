use std::io;

enum BookingError {
    BadLine,
    UnknownPort(String),
    NotANumber(String),
}

fn fare_of(port: &str) -> Result<u32, BookingError> {
    match port {
        "Ash Bay" => Ok(450),
        "Old Mill" => Ok(600),
        "Reed Point" => Ok(700),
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

fn price(line: &str) -> Result<u32, BookingError> {
    let parts: Vec<&str> = line.split(",").collect();
    if parts.len() != 2 {
        return Err(BookingError::BadLine);
    }
    let fare = fare_of(parts[0])?;
    let people = people_from(parts[1])?;
    Ok(fare * people)
}

fn main() {
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        match price(&line) {
            Ok(cents) => println!("{} cents", cents),
            Err(_) => println!("Error"),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
