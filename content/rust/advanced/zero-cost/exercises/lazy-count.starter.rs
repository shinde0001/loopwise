use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut fares: Vec<u32> = Vec::new();
    for _ in 0..n {
        fares.push(read_line().parse().unwrap());
    }

    // Keep the fares over 100, halve them, take the first two, and add them up.
    // Count how often the filter closure runs.
    println!("{} fares", fares.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
