use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    println!("[{}] {}", line.trim(), line.is_empty());
}
