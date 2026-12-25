use std::io;

fn main() {
    let mut fares = Vec::new();
    // The _ means: this loop does not need the number of the turn.
    for _ in 0..4 {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let fare: u32 = line.trim().parse().unwrap();
        fares.push(fare);
    }
    println!("Count: {}", fares.len());
    println!("First: {}", fares[0]);
    println!("Last: {}", fares[fares.len() - 1]);
}
