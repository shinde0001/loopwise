use std::io;

const FARE_TEXT: &str = "450";

fn main() {
    let fare: u32 = FARE_TEXT.parse().expect("FARE_TEXT is written in the program and must be a number");
    loop {
        let text = read_line();
        if text == "end" {
            break;
        }
        let parsed: Result<u32, _> = text.parse();
        match parsed {
            Ok(people) => println!("{} people: {} cents", people, people * fare),
            Err(_) => println!("'{}' is not a number. Please type digits.", text),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
