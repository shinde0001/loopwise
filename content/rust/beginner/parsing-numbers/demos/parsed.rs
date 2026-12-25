use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let adults: u32 = line.trim().parse().unwrap();
    println!("Twice: {}", adults * 2);
}
