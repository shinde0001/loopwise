use std::io;

fn group_size(text: &str) -> Result<u32, String> {
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(n) if n >= 1 && n <= 12 => Ok(n),
        Ok(n) => Err(format!("{} is not from 1 to 12", n)),
        Err(_) => Err(format!("'{}' is not a number", text)),
    }
}

fn main() {
    println!("How many people?");
    let mut tries = 0;
    let people = loop {
        tries += 1;
        match group_size(&read_line()) {
            Ok(n) => break n,
            Err(why) => println!("{}. Please type a number from 1 to 12.", why),
        }
    };
    println!("Group of {}: {} cents, after {} tries", people, people * 400, tries);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
