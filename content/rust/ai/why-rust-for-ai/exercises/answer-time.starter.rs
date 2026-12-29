use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let rate: f64 = line.trim().parse().unwrap();
    println!("{:.1} ms", rate);
}
