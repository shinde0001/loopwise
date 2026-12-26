use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut hours: Vec<u32> = Vec::new();
    for _ in 0..n {
        hours.push(read_line().parse().unwrap());
    }

    match hours.windows(2).find(|w| w[1] - w[0] > 10) {
        Some(w) => println!("gap between {} and {}", w[0], w[1]),
        None => println!("no gap"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
