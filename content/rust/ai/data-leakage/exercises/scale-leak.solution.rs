use std::io;

fn mean(values: &[f64]) -> f64 {
    values.iter().sum::<f64>() / values.len() as f64
}

fn main() {
    let train: Vec<f64> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let test: Vec<f64> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();

    let mut all = train.clone();
    all.extend(&test);
    let train_mean = mean(&train);
    let all_mean = mean(&all);
    println!(
        "train mean {:.2}, all mean {:.2}, moved by {:.2}",
        train_mean,
        all_mean,
        all_mean - train_mean
    );
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
