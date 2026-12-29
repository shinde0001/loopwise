use std::io;

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (weight, bias) = (numbers[0], numbers[1]);
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];

    // The loss is the mean of the squared misses. This sum has no squares yet.
    let mut sum = 0.0;
    for i in 0..x.len() {
        let miss = weight * x[i] + bias - y[i];
        sum += miss;
    }
    println!("loss {:.3}", sum / x.len() as f32);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
