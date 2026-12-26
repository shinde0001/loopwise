use std::io;

// Each line is a departure and an arrival, in minutes after midnight: 540,585
// The duration is arrival minus departure. Write your own error type TimeError,
// and let ? convert the error of parse with an impl From.
fn duration(line: &str) -> Result<u32, String> {
    let parts: Vec<&str> = line.split(',').collect();
    let from: u32 = parts[0].parse().unwrap();
    let to: u32 = parts[1].parse().unwrap();
    Ok(to - from)
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    for number in 1..=count {
        let line = read_line();
        match duration(&line) {
            Ok(minutes) => println!("line {}: {} min", number, minutes),
            Err(message) => println!("line {}: {}", number, message),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
