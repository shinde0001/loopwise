use std::io;

fn main() {
    let line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    println!("{}", line);
}
