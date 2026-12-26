use std::io;

fn main() {
    let sizes: Vec<usize> = read_line().split_whitespace().map(|word| word.parse().unwrap()).collect();
    let mut target: usize = read_line().parse().unwrap();
    let mut count = 0;
    let mut sorted = sizes.clone();
    sorted.sort();
    for &size in sorted.iter().rev() {
        count += target / size;
        target %= size;
    }
    if target == 0 {
        println!("Fewest: {}", count);
    } else {
        println!("Impossible");
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
