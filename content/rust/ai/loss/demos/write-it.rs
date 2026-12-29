fn main() {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];
    let bias = 1.0;
    for k in 0..=8 {
        let weight = 1.0 + k as f32 * 0.25;
        let mut sum = 0.0;
        for i in 0..x.len() {
            let miss = weight * x[i] + bias - y[i];
            sum += miss * miss;
        }
        println!("weight {:.2}: loss {:.3}", weight, sum / 4.0);
    }
}
