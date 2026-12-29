use std::io;

fn main() {
    let train: Vec<f64> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let test: Vec<f64> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();

    // Find the mean of the training values, the mean of all values (training and test),
    // and how far the second one moved away from the first.
    println!("{} training values, {} test values", train.len(), test.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
