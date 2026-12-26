use std::io;

const FARE_TEXT: &str = "450";

fn main() {
    let fare: u32 = FARE_TEXT.parse().unwrap();
    loop {
        let text = read_line();
        if text == "end" {
            break;
        }
        let people: u32 = text.parse().unwrap();
        println!("{} people: {} cents", people, people * fare);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
