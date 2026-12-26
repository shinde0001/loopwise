use std::io;
use std::num::ParseIntError;

enum BookingError {
    NotANumber(ParseIntError),
    TooMany(u32),
}

impl std::fmt::Display for BookingError {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        match self {
            BookingError::NotANumber(e) => write!(f, "not a number: {}", e),
            BookingError::TooMany(n) => write!(f, "{} is too many", n),
        }
    }
}

impl From<ParseIntError> for BookingError {
    fn from(e: ParseIntError) -> BookingError {
        BookingError::NotANumber(e)
    }
}

fn seats(text: &str) -> Result<u32, BookingError> {
    let n = text.trim().parse::<u32>()?;
    if n > 200 {
        return Err(BookingError::TooMany(n));
    }
    Ok(n)
}

fn main() {
    for line in read_lines() {
        match seats(&line) {
            Ok(n) => println!("ok: {}", n),
            Err(e) => println!("error: {}", e),
        }
    }
}

fn read_lines() -> Vec<String> {
    let mut first = String::new();
    io::stdin().read_line(&mut first).unwrap();
    let n: usize = first.trim().parse().unwrap();
    let mut lines = Vec::new();
    for _ in 0..n {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        lines.push(String::from(line.trim()));
    }
    lines
}
