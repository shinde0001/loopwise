use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let hour: i32 = line.trim().parse().unwrap();
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let crew: i32 = line.trim().parse().unwrap();

    println!("Hour {}, crew {}", hour, crew);
}
