use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut train: Vec<f64> = Vec::new();
    for _ in 0..n {
        train.push(read_line().parse().unwrap());
    }
    let fresh: f64 = read_line().parse().unwrap();

    let count = train.len() as f64;
    let mean = train.iter().sum::<f64>() / count;
    let squares: f64 = train.iter().map(|v| (v - mean) * (v - mean)).sum();
    let spread = (squares / count).sqrt();
    if spread == 0.0 {
        println!("constant column");
    } else {
        println!("{:.2}", (fresh - mean) / spread);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
