fn seats_from(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(0) => Err(String::from("no seats")),
        Ok(n) => Ok(n),
        Err(_) => Err(format!("not a number: {}", text)),
    }
}

fn main() {
    for text in vec!["120", "0", "many"] {
        match seats_from(text) {
            Ok(n) => println!("{} seats", n),
            Err(why) => println!("Error: {}", why),
        }
    }
}
