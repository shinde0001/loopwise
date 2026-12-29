use std::io;

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (weight, bias, rate) = (numbers[0], numbers[1], numbers[2]);
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];

    // Measure both slopes first: the mean of 2 * miss * x for the weight,
    // and the mean of 2 * miss for the bias. Then move both knobs.
    let mut weight_slope = 0.0;
    let mut bias_slope = 0.0;
    for i in 0..x.len() {
        let miss = weight * x[i] + bias - y[i];
        weight_slope += 2.0 * miss * x[i];
        bias_slope += 2.0 * miss;
    }
    weight_slope /= x.len() as f32;
    bias_slope /= x.len() as f32;
    println!("slopes {:.3} {:.3}", weight_slope, bias_slope);
    println!("now {:.3} {:.3}", weight - rate * weight_slope, bias - rate * bias_slope);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
