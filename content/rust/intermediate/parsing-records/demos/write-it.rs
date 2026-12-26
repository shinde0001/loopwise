struct Crossing {
    ferry: String,
    minutes: u32,
}

fn parse_crossing(line: &str) -> Result<Crossing, String> {
    let parts: Vec<&str> = line.split(';').map(|p| p.trim()).collect();
    if parts.len() != 2 {
        return Err(format!("expected 2 parts, found {}", parts.len()));
    }
    let minutes: u32 = parts[1].parse().map_err(|_| format!("minutes must be a number, got {:?}", parts[1]))?;
    Ok(Crossing { ferry: String::from(parts[0]), minutes })
}

fn main() {
    for line in ["Swan; 35", "Heron;forty"] {
        match parse_crossing(line) {
            Ok(c) => println!("{} needs {} minutes", c.ferry, c.minutes),
            Err(e) => println!("Bad line: {}", e),
        }
    }
}
