use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let sizes: Vec<usize> = line
        .split_whitespace()
        .map(|n| n.parse().unwrap())
        .collect();
    let mut total = 0;
    for (i, pair) in sizes.windows(2).enumerate() {
        let numbers = pair[0] * pair[1] + pair[1];
        println!("layer {}: {}", i + 1, numbers);
        total += numbers;
    }
    println!("total {}", total);
}
