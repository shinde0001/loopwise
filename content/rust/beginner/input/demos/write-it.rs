use std::io;

fn main() {
    println!("Which port?");
    let mut port = String::new();
    io::stdin().read_line(&mut port).expect("could not read");
    println!("Next ferry to {}", port.trim());
}
