use std::io;

fn main() {
    let sizes: Vec<usize> = read_line().split_whitespace().map(|word| word.parse().unwrap()).collect();
    let target: usize = read_line().parse().unwrap();
    let mut best: Vec<Option<u32>> = vec![None; target + 1];
    best[0] = Some(0);
    for amount in 1..=target {
        for &size in &sizes {
            if size <= amount {
                if let Some(rest) = best[amount - size] {
                    if best[amount].is_none() || rest + 1 < best[amount].unwrap() {
                        best[amount] = Some(rest + 1);
                    }
                }
            }
        }
    }
    match best[target] {
        Some(count) => println!("Fewest: {}", count),
        None => println!("Impossible"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
