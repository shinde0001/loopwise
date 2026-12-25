use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wind: u32 = line.trim().parse().unwrap();

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let waves: u32 = line.trim().parse().unwrap();

    println!("Wind {}, waves {}", wind, waves);
}
