struct Booking {
    ferry: String,
    port: String,
    seats: u32,
}

fn parse_booking(line: &str) -> Result<Booking, String> {
    let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
    if parts.len() != 3 {
        return Err(format!("expected 3 parts, found {}", parts.len()));
    }
    let seats: u32 = parts[2].parse().map_err(|_| format!("seats must be a number, got {:?}", parts[2]))?;
    Ok(Booking { ferry: String::from(parts[0]), port: String::from(parts[1]), seats })
}

fn main() {
    for line in ["Swan,Ash Bay,3", "Heron,Old Mill,two", "Swan,Ash Bay"] {
        match parse_booking(line) {
            Ok(b) => println!("{} to {}: {} seats", b.ferry, b.port, b.seats),
            Err(e) => println!("Bad line {:?}: {}", line, e),
        }
    }
}
