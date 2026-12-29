fn main() {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];
    let weight = 0.0;
    let bias = 6.0;
    let mut plain = 0.0;
    let mut squared = 0.0;
    for i in 0..x.len() {
        let miss = weight * x[i] + bias - y[i];
        plain += miss;
        squared += miss * miss;
    }
    println!("sum of the misses: {:.1}", plain);
    println!("mean of the squares: {:.1}", squared / 4.0);
}
