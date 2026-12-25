use std::io;

fn main() {
    let mut first = String::new();
    io::stdin().read_line(&mut first).expect("could not read");
    let price: u32 = first.trim().parse().expect("not a whole number");
    let mut second = String::new();
    io::stdin().read_line(&mut second).expect("could not read");
    let percent: u32 = second.trim().parse().expect("not a whole number");
    let sale = price - price * percent / 100;
    println!("Sale: {} cents", sale);
}
