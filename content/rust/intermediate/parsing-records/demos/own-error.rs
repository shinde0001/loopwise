use std::fmt;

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
            LineError::BadSeats(text) => write!(f, "seats must be a number, got {:?}", text),
        }
    }
}

struct Booking {
    ferry: String,
    port: String,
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
    let seats = parts[2].parse().map_err(|_| LineError::BadSeats(String::from(parts[2])))?;
    Ok(Booking { ferry: String::from(parts[0]), port: String::from(parts[1]), seats })
}

fn main() {
    let lines = ["Swan,Ash Bay,3", "Heron,,2", "Wren,Old Mill,4,5", "Swan,Reed Point,x"];
    for (i, line) in lines.iter().enumerate() {
        match parse_booking(line) {
            Ok(b) => println!("line {}: {} to {}, {} seats", i + 1, b.ferry, b.port, b.seats),
            Err(e) => println!("line {}: {}", i + 1, e),
        }
    }
}
