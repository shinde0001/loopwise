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
    let mut count = 0;
    while let Some(car) = deck.pop() {
        println!("Off: {}", car);
        count += 1;
    }
    println!("Deck empty after {} cars", count);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
