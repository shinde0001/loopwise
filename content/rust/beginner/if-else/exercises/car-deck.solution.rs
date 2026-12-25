use std::io;

fn main() {
    let deck = 30;

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let cars: i32 = line.trim().parse().unwrap();

    println!("Cars waiting: {}", cars);
    if cars > deck {
        println!("Deck full, {} cars must wait", cars - deck);
    } else if cars == deck {
        println!("Deck full");
    } else {
        println!("Room for {} more cars", deck - cars);
    }
}
