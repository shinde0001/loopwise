use std::io;

fn main() {
    let sizes: Vec<usize> = read_line().split_whitespace().map(|word| word.parse().unwrap()).collect();
    let target: usize = read_line().parse().unwrap();
    println!("Ways: {}", if sizes.contains(&target) { 1 } else { 0 });
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
