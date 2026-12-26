use std::io;

fn book(text: &str, free: u32) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(n) => Ok(free - n),
        Err(_) => Err(format!("'{}' is not a number", text)),
    }
}

fn main() {
    let mut free = 40;
    loop {
        let text = read_line();
        if text == "end" {
            break;
        }
        match book(&text, free) {
            Ok(left) => {
                free = left;
                println!("Booked, {} seats left", free);
            }
            Err(why) => println!("Error: {}", why),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
