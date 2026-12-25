use std::io;

fn main() {
    let stops = vec!["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let number: usize = line.trim().parse().unwrap();

    println!("{}", stops[number]);
}
