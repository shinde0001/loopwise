use std::io;

fn main() {
    let sizes: Vec<usize> = read_line().split_whitespace().map(|word| word.parse().unwrap()).collect();
    let target: usize = read_line().parse().unwrap();
    let mut ways: Vec<u64> = vec![0; target + 1];
    ways[0] = 1;
    for &size in &sizes {
        for amount in size..=target {
            ways[amount] += ways[amount - size];
        }
    }
    println!("Ways: {}", ways[target]);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
