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
    let mut booked = 0;
    let mut bad_lines = 0;
    let mut ports = 0;
    let mut numbers = 0;
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        match price(&line) {
            Ok(cents) => {
                booked += 1;
                println!("{} cents", cents);
            }
            Err(BookingError::BadLine) => bad_lines += 1,
            Err(BookingError::UnknownPort(port)) => {
                ports += 1;
                println!("Unknown port: {}", port);
            }
            Err(BookingError::NotANumber(text)) => {
                numbers += 1;
                println!("Not a number: {}", text);
            }
        }
    }
    println!("Booked: {}, bad lines: {}, unknown ports: {}, not a number: {}", booked, bad_lines, ports, numbers);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
