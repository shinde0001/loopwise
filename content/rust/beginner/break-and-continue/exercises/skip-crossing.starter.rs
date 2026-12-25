use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let cancelled: i32 = line.trim().parse().unwrap();

    println!("Cancelled: {}", cancelled);
    for crossing in 1..=5 {
        println!("Crossing {}", crossing);
    }
}
