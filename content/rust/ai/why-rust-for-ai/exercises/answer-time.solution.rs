use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let rate: f64 = line.trim().parse().unwrap();
    let budget_ms = 1000.0 / rate;
    println!("{:.1} ms", budget_ms);
}
