use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let port = line.trim().to_uppercase();
    println!("[{}]", port);
    println!("Bay: {}", port.contains("BAY"));
}
