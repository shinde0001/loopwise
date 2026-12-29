use std::io;

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (y, steps) = (&numbers[..4], numbers[4] as u32);
    let x = [1.0_f32, 2.0, 3.0, 4.0];

    let (weight, bias) = (0.0_f32, 0.0_f32);
    // The rate is 0.05. Take one step here: measure both slopes over the four days, then move both knobs.
    for _ in 0..steps {}

    let mut sum = 0.0;
    for i in 0..x.len() {
        let miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    println!("weight {:.2} bias {:.2} loss {:.3}", weight, bias, sum / 4.0);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
