use std::io;

fn main() {
    // The _ means: this loop does not need the number of the turn.
    for _ in 0..4 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let fare: u32 = line.trim().parse().unwrap();
        println!("Fare: {}", fare);
    }
}
