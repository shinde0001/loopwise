use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let minutes: u32 = line.trim().parse().expect("not a whole number");
    println!("{} minutes", minutes);
}
