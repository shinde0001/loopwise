use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let name = String::from(line.trim());

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let seats: u32 = line.trim().parse().unwrap();

    println!("{} wants {} seats", name, seats);
}
