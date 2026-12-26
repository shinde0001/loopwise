fn seats_from(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(n) => Ok(n),
        Err(_) => Err(format!("'{}' is not a number", text)),
    }
}

fn main() -> Result<(), String> {
    let swan = seats_from("120")?;
    println!("Swan: {} seats", swan);
    let gull = seats_from("forty")?;
    println!("Gull: {} seats", gull);
    Ok(())
}
