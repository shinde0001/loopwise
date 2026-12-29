fn main() {
    let x = [1.0, 2.0, 3.0, 4.0];
    let y = [3.0, 5.0, 7.0, 9.0];
    let mut weight = 0.0;
    let mut bias = 0.0;
    let rate = 0.15;
    for _ in 0..5 {
        let mut weight_slope = 0.0;
        let mut bias_slope = 0.0;
        let mut loss = 0.0;
        for i in 0..4 {
            let miss = weight * x[i] + bias - y[i];
            weight_slope += 2.0 * miss * x[i] / 4.0;
            bias_slope += 2.0 * miss / 4.0;
            loss += miss * miss / 4.0;
        }
        println!("weight {:5.2}, slope {:7.2}, loss {:7.2}", weight, weight_slope, loss);
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
}
