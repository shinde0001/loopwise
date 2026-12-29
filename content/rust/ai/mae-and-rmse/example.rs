fn predict(x: f64) -> f64 {
    2.0 * x + 1.0
}

fn mae(x: &[f64], y: &[f64]) -> f64 {
    let mut sum = 0.0;
    for (x, y) in x.iter().zip(y) {
        sum += (predict(*x) - y).abs();
    }
    sum / x.len() as f64
}

fn rmse(x: &[f64], y: &[f64]) -> f64 {
    let mut sum = 0.0;
    for (x, y) in x.iter().zip(y) {
        let miss = predict(*x) - y;
        sum += miss * miss;
    }
    (sum / x.len() as f64).sqrt()
}

fn main() {
    let x = [1.0, 2.0, 3.0, 4.0, 5.0];
    let y = [3.0, 6.0, 7.0, 9.0, 15.0];
    println!("first four days: MAE {:.2}, RMSE {:.2}", mae(&x[..4], &y[..4]), rmse(&x[..4], &y[..4]));
    println!("all five days:   MAE {:.2}, RMSE {:.2}", mae(&x, &y), rmse(&x, &y));
}
