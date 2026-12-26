fn main() {
    for text in vec!["40", "forty", ""] {
        let parsed: Result<u32, _> = text.parse();
        match parsed {
            Ok(seats) => println!("{} seats", seats),
            Err(e) => println!("'{}' is wrong: {}", text, e),
        }
    }
}
