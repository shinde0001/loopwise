fn main() {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];
    let weight = 0.0;
    let bias = 0.0;
    let mut sum = 0.0;
    for i in 0..x.len() {
        let miss: f32 = weight * x[i] + bias - y[i];
        sum += miss * miss;
        println!("miss {:.0}, squared {:.0}, sum {:.0}", miss, miss * miss, sum);
    }
    let loss = sum / 4.0;
    println!("loss {:.2}", loss);
}
