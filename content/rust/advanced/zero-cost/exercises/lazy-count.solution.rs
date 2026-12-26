use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut fares: Vec<u32> = Vec::new();
    for _ in 0..n {
        fares.push(read_line().parse().unwrap());
    }

    let mut calls = 0;
    let total: u32 = fares
        .iter()
        .filter(|&&f| {
            calls += 1;
            f > 100
        })
        .map(|&f| f / 2)
        .take(2)
        .sum();
    println!("sum {}, filter ran {} times", total, calls);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
