use std::fmt;
use std::io;

enum LineError {
    WrongParts(usize),
    EmptyField,
    BadSeats(String),
}

impl fmt::Display for LineError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            LineError::WrongParts(n) => write!(f, "expected 3 parts, found {}", n),
            LineError::EmptyField => write!(f, "a part is empty"),
            LineError::BadSeats(text) => write!(f, "seats must be a number, got {}", text),
        }
    }
}

struct Booking {
    seats: u32,
}

fn parse_booking(line: &str) -> Result<Booking, LineError> {
    let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
    if parts.len() != 3 {
        return Err(LineError::WrongParts(parts.len()));
    }
    if parts.iter().any(|p| p.is_empty()) {
        return Err(LineError::EmptyField);
    }
    let seats: u32 = parts[2].parse().map_err(|_| LineError::BadSeats(String::from(parts[2])))?;
    Ok(Booking { seats })
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut seats = 0;
    let mut good = 0;
    let mut bad = 0;
    for number in 1..=count {
        let line = read_line();
        match parse_booking(&line) {
            Ok(booking) => {
                good += 1;
                seats += booking.seats;
            }
            Err(e) => {
                bad += 1;
                println!("Line {}: {}", number, e);
            }
        }
    }
    println!("{} good, {} bad, {} seats", good, bad, seats);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
