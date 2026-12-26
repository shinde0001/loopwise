use std::io;

fn main() {
    let text = read_line();
    let parsed: Result<u32, _> = text.parse();
    match parsed {
        Ok(seats) => println!("Seats: {}", seats),
        Err(_) => println!("Not a number: {}", text),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
