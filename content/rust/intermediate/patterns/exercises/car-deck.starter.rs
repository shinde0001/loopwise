use std::io;

fn main() {
    let mut deck: Vec<String> = Vec::new();
    loop {
        let plate = read_line();
        if plate == "end" {
            break;
        }
        deck.push(plate);
    }
    println!("{} cars on the deck", deck.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
