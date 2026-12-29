use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut values: Vec<f64> = Vec::new();
    for _ in 0..n {
        values.push(read_line().parse().unwrap());
    }

    let count = values.len() as f64;
    let mean = values.iter().sum::<f64>() / count;
    let squares: f64 = values.iter().map(|v| (v - mean) * (v - mean)).sum();
    let spread = (squares / count).sqrt();
    println!("mean {:.2} spread {:.2}", mean, spread);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
