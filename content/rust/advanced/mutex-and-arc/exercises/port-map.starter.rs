use std::collections::BTreeMap;
use std::io;

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut totals: BTreeMap<String, u32> = BTreeMap::new();
    for _ in 0..count {
        let line = read_line();
        let (port, amount) = line.split_once(',').unwrap();
        let amount: u32 = amount.parse().unwrap();
        *totals.entry(String::from(port)).or_insert(0) += amount;
    }
    let mut sum = 0;
    for (port, total) in &totals {
        println!("{}: {}", port, total);
        sum += total;
    }
    println!("Total: {}", sum);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
