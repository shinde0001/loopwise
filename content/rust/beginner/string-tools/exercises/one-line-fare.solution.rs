use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let words: Vec<&str> = line.split_whitespace().collect();
    let adults: u32 = words[0].parse().unwrap();
    let children: u32 = words[1].parse().unwrap();
    println!("Fare: {} cents", adults * 450 + children * 250);
}
