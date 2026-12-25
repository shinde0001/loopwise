use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    println!("{:?} has {} signs", line, line.len());
    println!("{:?} has {} signs", line.trim(), line.trim().len());
}
