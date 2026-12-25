use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let cents: u32 = line.trim().parse().expect("not a whole number");
    println!("Fare: {}.{:02}", cents / 100, cents % 100);
}
