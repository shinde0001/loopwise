use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut train: Vec<f64> = Vec::new();
    for _ in 0..n {
        train.push(read_line().parse().unwrap());
    }
    let fresh: f64 = read_line().parse().unwrap();

    // Fit mean and spread on the training values only, then scale the fresh value.
    println!("{} training values, fresh {}", train.len(), fresh);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
