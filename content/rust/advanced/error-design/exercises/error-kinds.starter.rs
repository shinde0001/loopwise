use std::io;

// The errors are plain texts, so nobody can count them by kind.
// Replace them by an enum LineError with a Display, and count each kind.
fn parse(line: &str) -> Result<(String, u32), String> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() != 2 {
        return Err(String::from("no comma"));
    }
    match parts[1].parse() {
        Ok(0) => Err(String::from("capacity is zero")),
        Ok(n) => Ok((String::from(parts[0]), n)),
        Err(_) => Err(String::from("not a number")),
    }
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    for number in 1..=count {
        let line = read_line();
        match parse(&line) {
            Ok((name, capacity)) => println!("line {}: {} has room for {}", number, name, capacity),
            Err(message) => println!("line {}: {}", number, message),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
