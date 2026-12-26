use std::fmt;
use std::io;

enum LineError {
    NoComma,
    BadNumber,
    Zero,
}

impl fmt::Display for LineError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            LineError::NoComma => write!(f, "no comma"),
            LineError::BadNumber => write!(f, "not a number"),
            LineError::Zero => write!(f, "capacity is zero"),
        }
    }
}

fn parse(line: &str) -> Result<(String, u32), LineError> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() != 2 {
        return Err(LineError::NoComma);
    }
    let capacity: u32 = match parts[1].parse() {
        Ok(n) => n,
        Err(_) => return Err(LineError::BadNumber),
    };
    if capacity == 0 {
        return Err(LineError::Zero);
    }
    Ok((String::from(parts[0]), capacity))
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut no_comma = 0;
    let mut bad_number = 0;
    let mut zero = 0;
    for number in 1..=count {
        let line = read_line();
        match parse(&line) {
            Ok((name, capacity)) => println!("line {}: {} has room for {}", number, name, capacity),
            Err(error) => {
                println!("line {}: {}", number, error);
                match error {
                    LineError::NoComma => no_comma += 1,
                    LineError::BadNumber => bad_number += 1,
                    LineError::Zero => zero += 1,
                }
            }
        }
    }
    println!("Errors: no comma {}, not a number {}, zero {}", no_comma, bad_number, zero);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
