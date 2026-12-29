const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

struct Record {
    port: usize,
    passengers: u32,
}

fn parse_record(line: &str) -> Result<Record, String> {
    let parts: Vec<&str> = line.split(',').collect();
    if parts.len() != 2 {
        return Err(format!("expected 2 parts, found {}", parts.len()));
    }
    let port = PORTS
        .iter()
        .position(|&name| name == parts[0])
        .ok_or(format!("unknown port: {}", parts[0]))?;
    let passengers: u32 = parts[1]
        .parse()
        .map_err(|_| format!("not a number: {}", parts[1]))?;
    Ok(Record { port, passengers })
}

fn main() {
    for line in ["Ash Bay,120", "Ash Bai,120", "Old Mill,many", "Reed Point"] {
        match parse_record(line) {
            Ok(record) => println!("ok: {} has {}", PORTS[record.port], record.passengers),
            Err(why) => println!("refused: {}", why),
        }
    }
}
