const X: [f64; 8] = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0];
const Y: [f64; 8] = [2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0];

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
    let days: Vec<(f64, f64)> = X.iter().copied().zip(Y.iter().copied()).collect();
    for size in [1, 4, 8] {
        let mut weight = 0.0;
        let mut bias = 0.0;
        println!("batch size {}:", size);
        for batch in days.chunks(size) {
            batch_step(&mut weight, &mut bias, batch, 0.05);
            println!("  weight {:5.2}, bias {:5.2}", weight, bias);
        }
    }
}
