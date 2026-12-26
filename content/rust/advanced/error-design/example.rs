use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum FerryError {
    MissingCapacity,
    BadNumber(ParseIntError),
    TooBig(u32),
}

impl fmt::Display for FerryError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            FerryError::MissingCapacity => write!(f, "no capacity given"),
            FerryError::BadNumber(inner) => write!(f, "not a number ({})", inner),
            FerryError::TooBig(n) => write!(f, "capacity {} is too big", n),
        }
    }
}

impl std::error::Error for FerryError {}

impl From<ParseIntError> for FerryError {
    fn from(inner: ParseIntError) -> FerryError {
        FerryError::BadNumber(inner)
    }
}

fn parse_ferry(line: &str) -> Result<(String, u32), FerryError> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() < 2 {
        return Err(FerryError::MissingCapacity);
    }
    let capacity: u32 = parts[1].parse()?;
    if capacity > 500 {
        return Err(FerryError::TooBig(capacity));
    }
    Ok((String::from(parts[0]), capacity))
}

fn main() {
    let lines = ["Heron,120", "Swan", "Wren,many", "Egret,900"];
    for (index, line) in lines.iter().enumerate() {
        match parse_ferry(line) {
            Ok((name, capacity)) => println!("line {}: {} holds {}", index + 1, name, capacity),
            Err(error) => println!("line {}: {}", index + 1, error),
        }
    }
}
