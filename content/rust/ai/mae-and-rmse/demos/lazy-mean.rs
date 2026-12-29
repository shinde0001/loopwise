fn main() {
    let x = [1.5, 2.5, 3.5, 4.5];
    let y: [f64; 4] = [4.0, 7.0, 8.0, 9.0];
    let train_mean: f64 = 6.0;
    let mut line = 0.0;
    let mut lazy = 0.0;
    for (x, y) in x.iter().zip(&y) {
        line += (2.0 * x + 1.0 - y).abs();
        lazy += (train_mean - y).abs();
    }
    println!("line: MAE {:.2} metres", line / 4.0);
    println!("lazy: MAE {:.2} metres", lazy / 4.0);
}
