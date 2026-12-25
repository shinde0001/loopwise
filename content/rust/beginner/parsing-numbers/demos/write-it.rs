use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let cars: u32 = line.trim().parse().expect("cars: not a whole number");
    println!("Cars: {}", cars);
}
