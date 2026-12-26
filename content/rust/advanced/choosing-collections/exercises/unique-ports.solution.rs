use std::collections::BTreeMap;
use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut visits: BTreeMap<String, u32> = BTreeMap::new();
    for _ in 0..n {
        *visits.entry(read_line()).or_insert(0) += 1;
    }
    for (port, count) in &visits {
        println!("{}: {}", port, count);
    }
    println!("{} different ports", visits.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
