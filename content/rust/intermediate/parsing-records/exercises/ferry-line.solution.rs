use std::io;

struct Ferry {
    name: String,
    seats: u32,
}

fn parse_ferry(line: &str) -> Result<Ferry, String> {
    let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
    if parts.len() != 2 {
        return Err(String::from("expected 2 parts"));
    }
    let seats: u32 = parts[1].parse().map_err(|_| String::from("seats must be a number"))?;
    Ok(Ferry { name: String::from(parts[0]), seats })
}

fn main() {
    let line = read_line();
    match parse_ferry(&line) {
        Ok(f) => println!("{} has {} seats", f.name, f.seats),
        Err(e) => println!("Bad line: {}", e),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
