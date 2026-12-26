use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut visits: Vec<String> = Vec::new();
    for _ in 0..n {
        visits.push(read_line());
    }
    // Print each port once with its number of visits, in alphabetical order.
    println!("{} stops", visits.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
