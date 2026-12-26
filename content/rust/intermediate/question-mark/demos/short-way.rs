fn people(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(n) => Ok(n),
        Err(_) => Err(format!("'{}' is not a number", text)),
    }
}

fn fare_of(port: &str) -> Result<u32, String> {
    match port {
        "Ash Bay" => Ok(450),
        "Old Mill" => Ok(600),
        _ => Err(format!("no fare for {}", port)),
    }
}

fn booking(port: &str, count: &str) -> Result<u32, String> {
    let fare = fare_of(port)?;
    let n = people(count)?;
    Ok(fare * n)
}

fn main() {
    println!("{:?}", booking("Old Mill", "3"));
    println!("{:?}", booking("Atlantis", "3"));
    println!("{:?}", booking("Ash Bay", "three"));
}
