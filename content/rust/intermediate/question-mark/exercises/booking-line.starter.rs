use std::io;

fn fare_of(port: &str) -> Result<u32, String> {
    match port {
        "Ash Bay" => Ok(450),
        "Old Mill" => Ok(600),
        "Reed Point" => Ok(700),
        _ => Err(format!("no fare for {}", port)),
    }
}

fn people_from(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(0) => Err(String::from("a booking needs at least one person")),
        Ok(n) => Ok(n),
        Err(_) => Err(format!("'{}' is not a number", text)),
    }
}

fn main() {
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        println!("{}", line);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
