use std::fmt;
use std::io;
use std::num::ParseIntError;

enum TimeError {
    BadNumber(ParseIntError),
    Backwards(u32, u32),
    Missing,
}

impl fmt::Display for TimeError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            TimeError::BadNumber(inner) => write!(f, "bad number: {}", inner),
            TimeError::Backwards(from, to) => write!(f, "arrival {} is before departure {}", to, from),
            TimeError::Missing => write!(f, "need two times"),
        }
    }
}

impl From<ParseIntError> for TimeError {
    fn from(inner: ParseIntError) -> TimeError {
        TimeError::BadNumber(inner)
    }
}

fn duration(line: &str) -> Result<u32, TimeError> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() != 2 {
        return Err(TimeError::Missing);
    }
    let from: u32 = parts[0].parse()?;
    let to: u32 = parts[1].parse()?;
    if to < from {
        return Err(TimeError::Backwards(from, to));
    }
    Ok(to - from)
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    for number in 1..=count {
        let line = read_line();
        match duration(&line) {
            Ok(minutes) => println!("line {}: {} min", number, minutes),
            Err(error) => println!("line {}: {}", number, error),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
