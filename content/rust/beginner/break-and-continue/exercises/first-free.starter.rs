use std::io;

fn main() {
    let seats = 120;

    for crossing in 1..=5 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let passengers: i32 = line.trim().parse().unwrap();
        println!("Crossing {}: {} of {}", crossing, passengers, seats);
    }
}
