fn seats_from(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(0) => Err(String::from("a ferry needs at least one seat")),
        Ok(n) => Ok(n),
        Err(e) => Err(format!("'{}' is not a whole number ({})", text, e)),
    }
}

fn main() {
    for text in vec!["120", "twelve", "0"] {
        match seats_from(text) {
            Ok(n) => println!("Seats: {}", n),
            Err(why) => println!("Refused: {}", why),
        }
    }
}
