use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let crossings: i32 = line.trim().parse().unwrap();

    for crossing in 1..=crossings {
        println!("Crossing {}", crossing);
    }
    println!("That is all");
}
