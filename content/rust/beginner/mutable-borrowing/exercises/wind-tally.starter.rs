use std::io;

fn main() {
    let calm = 0;
    let storm = 0;
    // The _ means: this loop does not need the number of the turn.
    for _ in 0..4 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let wind: u32 = line.trim().parse().unwrap();
        println!("Reading: {}", wind);
    }
    println!("Calm: {}", calm);
    println!("Storm: {}", storm);
}
