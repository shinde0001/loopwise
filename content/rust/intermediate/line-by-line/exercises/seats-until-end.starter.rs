use std::io;

fn parse_seats(line: &str) -> Result<u32, String> {
    let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
    if parts.len() != 3 {
        return Err(format!("expected 3 parts, found {}", parts.len()));
    }
    parts[2].parse().map_err(|_| format!("seats must be a number, got {}", parts[2]))
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let count: u32 = line.trim().parse().unwrap();
    println!("{} bookings expected", count);
}
