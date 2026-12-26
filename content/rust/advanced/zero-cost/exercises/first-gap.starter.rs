use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut hours: Vec<u32> = Vec::new();
    for _ in 0..n {
        hours.push(read_line().parse().unwrap());
    }

    // The numbers are sorted. Find the first pair of neighbours that are more than 10 apart.
    println!("{} numbers", hours.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
