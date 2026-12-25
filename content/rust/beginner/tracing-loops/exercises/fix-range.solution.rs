use std::io;

fn main() {
    let tickets = 40;
    let fare = 150;

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let crossings: i32 = line.trim().parse().unwrap();

    let mut total = 0;
    for _ in 1..=crossings {
        total += tickets * fare;
    }
    println!("Crossings: {}", crossings);
    println!("Fares: {} cents", total);
}
