use std::error::Error;
use std::fmt;
use std::io;

#[derive(Debug)]
enum FerryError {
    Missing,
    TooBig(u32),
}

impl fmt::Display for FerryError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            FerryError::Missing => write!(f, "no capacity given"),
            FerryError::TooBig(n) => write!(f, "capacity {} is too big", n),
        }
    }
}

impl Error for FerryError {}

fn capacity_of(line: &str) -> Result<u32, Box<dyn Error>> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() != 2 {
        return Err(Box::new(FerryError::Missing));
    }
    let capacity: u32 = parts[1].parse()?;
    if capacity > 500 {
        return Err(Box::new(FerryError::TooBig(capacity)));
    }
    Ok(capacity)
}

fn run(lines: &[String]) -> Result<u32, Box<dyn Error>> {
    let mut total = 0;
    for (index, line) in lines.iter().enumerate() {
        match capacity_of(line) {
            Ok(capacity) => total += capacity,
            Err(error) => return Err(format!("line {}: {}", index + 1, error).into()),
        }
    }
    Ok(total)
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut lines = Vec::new();
    for _ in 0..count {
        lines.push(read_line());
    }
    match run(&lines) {
        Ok(total) => println!("Total: {}", total),
        Err(error) => println!("Stopped at {}", error),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
