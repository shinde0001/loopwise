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
    let parts: Vec<&str> = line.split(',').collect();
    let seats: u32 = parts[2].parse().unwrap();
    Ok(Booking { seats })
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut seats = 0;
    for _ in 0..count {
        let line = read_line();
        let booking = parse_booking(&line).unwrap_or(Booking { seats: 0 });
        seats += booking.seats;
    }
    println!("{} seats", seats);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
