use std::io;

fn main() {
    let mut first = String::new();
    io::stdin().read_line(&mut first).expect("could not read");
    let fare: u32 = first.trim().parse().expect("not a whole number");
    let rounded = (fare + 2) / 5 * 5;
    println!("To pay: {} cents", rounded);
}
