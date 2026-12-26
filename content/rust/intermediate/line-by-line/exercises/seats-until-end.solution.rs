use std::io;

fn parse_seats(line: &str) -> Result<u32, String> {
    let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
    if parts.len() != 3 {
        return Err(format!("expected 3 parts, found {}", parts.len()));
    }
    parts[2].parse().map_err(|_| format!("seats must be a number, got {}", parts[2]))
}

fn main() {
    let mut seats = 0;
    let mut bookings = 0;
    for (i, line) in io::stdin().lines().enumerate() {
        let line = line.expect("the input should be text");
        if line.trim().is_empty() {
            continue;
        }
        match parse_seats(&line) {
            Ok(n) => {
                seats += n;
                bookings += 1;
            }
            Err(e) => println!("Line {}: {}", i + 1, e),
        }
    }
    println!("Total: {} seats in {} bookings", seats, bookings);
}
