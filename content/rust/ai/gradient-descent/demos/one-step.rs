fn main() {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];
    let mut weight = 0.0;
    let mut bias = 0.0;
    let rate = 0.05;
    let mut weight_slope = 0.0;
    let mut bias_slope = 0.0;
    for i in 0..x.len() {
        let miss = weight * x[i] + bias - y[i];
        weight_slope += 2.0 * miss * x[i];
        bias_slope += 2.0 * miss;
    }
    weight_slope /= 4.0;
    bias_slope /= 4.0;
    println!("slopes: weight {:.2}, bias {:.2}", weight_slope, bias_slope);
    weight -= rate * weight_slope;
    bias -= rate * bias_slope;
    println!("now:    weight {:.2}, bias {:.2}", weight, bias);
}
