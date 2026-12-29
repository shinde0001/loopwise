fn main() {
    let p = [3.0, 5.0, 7.0, 9.0];
    let y = [4.0, 5.0, 6.0, 11.0];
    let mut plain = 0.0;
    let mut squared = 0.0;
    for i in 0..p.len() {
        let miss: f64 = p[i] - y[i];
        plain += miss.abs();
        squared += miss * miss;
        println!("day {}: miss {:.1}", i + 1, miss);
    }
    println!("MAE {:.2}", plain / p.len() as f64);
    println!("RMSE {:.2}", (squared / p.len() as f64).sqrt());
}
