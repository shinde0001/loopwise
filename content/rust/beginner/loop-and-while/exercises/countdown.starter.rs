use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let start: i32 = line.trim().parse().unwrap();

    println!("{}", start);
    println!("Departure!");
}
