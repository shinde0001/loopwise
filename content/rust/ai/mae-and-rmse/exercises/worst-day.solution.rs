use std::io::{self, Read};

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<f64>().unwrap());
    let n = numbers.next().unwrap() as usize;
    let mut plain = 0.0;
    let mut squared = 0.0;
    let mut worst = -1.0;
    let mut worst_day = 0;
    for i in 0..n {
        let p = numbers.next().unwrap();
        let y = numbers.next().unwrap();
        let miss = (p - y).abs();
        plain += miss;
        squared += miss * miss;
        if miss > worst {
            worst = miss;
            worst_day = i + 1;
        }
    }
    println!("MAE: {:.2}, RMSE: {:.2}", plain / n as f64, (squared / n as f64).sqrt());
    println!("Worst day: {}, miss {:.1}", worst_day, worst);
    println!("MAE without it: {:.2}", (plain - worst) / (n - 1) as f64);
}
