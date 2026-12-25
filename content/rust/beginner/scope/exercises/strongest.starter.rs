use std::io;

fn main() {
    let a = read_number();
    let b = read_number();
    let c = read_number();
    println!("Readings: {} {} {}", a, b, c);
    println!("Strongest: {}", a);
}

fn read_number() -> u32 {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().parse().unwrap()
}
