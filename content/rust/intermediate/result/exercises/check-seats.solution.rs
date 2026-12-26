use std::io;

fn seats_from(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Err(_) => Err(format!("'{}' is not a whole number", text)),
        Ok(0) => Err(String::from("0 seats is not a ferry")),
        Ok(n) if n > 400 => Err(format!("{} seats is more than 400", n)),
        Ok(n) => Ok(n),
    }
}

fn main() {
    loop {
        let text = read_line();
        if text == "end" {
            break;
        }
        match seats_from(&text) {
            Ok(n) => println!("OK: {}", n),
            Err(why) => println!("Error: {}", why),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
