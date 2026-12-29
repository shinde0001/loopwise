use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut train: Vec<f64> = Vec::new();
    for _ in 0..n {
        train.push(read_line().parse().unwrap());
    }
    let fresh: f64 = read_line().parse().unwrap();

    let low = train.iter().cloned().fold(f64::INFINITY, f64::min);
    let high = train.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
    if high == low {
        println!("constant column");
    } else {
        println!("{:.2}", (fresh - low) / (high - low));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
