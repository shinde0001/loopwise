use std::io;

const X: [f64; 8] = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0];
const Y: [f64; 8] = [2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0];

fn loss_of(weight: f64, bias: f64, days: &[(f64, f64)]) -> f64 {
    let mut sum = 0.0;
    for (x, y) in days {
        let miss = weight * x + bias - y;
        sum += miss * miss;
    }
    sum / days.len() as f64
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

fn batch_step(weight: &mut f64, bias: &mut f64, batch: &[(f64, f64)], rate: f64) {
    let mut weight_slope = 0.0;
    let mut bias_slope = 0.0;
    for (x, y) in batch {
        let miss = *weight * x + *bias - y;
        weight_slope += 2.0 * miss * x / batch.len() as f64;
        bias_slope += 2.0 * miss / batch.len() as f64;
    }
    *weight -= rate * weight_slope;
    *bias -= rate * bias_slope;
}

fn main() {
    let batch_size: usize = read_line().parse().unwrap();
    let days: Vec<(f64, f64)> = X.iter().copied().zip(Y.iter().copied()).collect();
    let mut weight = 0.0;
    let mut bias = 0.0;
    let mut steps = 0;
    for epoch in 1..=200 {
        for batch in days.chunks(batch_size) {
            batch_step(&mut weight, &mut bias, batch, 0.05);
            steps += 1;
        }
        if loss_of(weight, bias, &days) < 0.0001 {
            println!("batch size {}: {} epochs, {} steps", batch_size, epoch, steps);
            return;
        }
    }
    println!("batch size {}: not reached in 200 epochs", batch_size);
}
