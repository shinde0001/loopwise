use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    println!("First: {}", line.trim());
    line.clear();
    io::stdin().read_line(&mut line).expect("could not read");
    println!("Second: {}", line.trim());
}
