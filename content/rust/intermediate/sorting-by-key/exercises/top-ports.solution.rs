use std::cmp::Ordering;
use std::collections::HashMap;
use std::io;

fn most_first(a: &(String, u32), b: &(String, u32)) -> Ordering {
    b.1.cmp(&a.1).then(a.0.cmp(&b.0))
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut counts: HashMap<String, u32> = HashMap::new();
    for _ in 0..count {
        let port = read_line();
        *counts.entry(port).or_default() += 1;
    }
    let mut ranking: Vec<(String, u32)> = Vec::new();
    for (port, n) in &counts {
        ranking.push((port.clone(), *n));
    }
    ranking.sort_by(most_first);
    for i in 0..ranking.len() {
        if i == 3 {
            break;
        }
        println!("{}. {} {}", i + 1, ranking[i].0, ranking[i].1);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
