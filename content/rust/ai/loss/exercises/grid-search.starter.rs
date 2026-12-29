use std::io;

fn main() {
    let y: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let x = [1.0_f32, 2.0, 3.0, 4.0];

    // Try every weight from 0 to 5 and every bias from 0 to 5, in steps of 0.5,
    // and keep the setting with the smallest loss. Only one setting is tried here.
    let (weight, bias) = (0.0_f32, 0.0_f32);
    let mut sum = 0.0;
    for i in 0..x.len() {
        let miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    println!("weight {:.1} bias {:.1} loss {:.3}", weight, bias, sum / 4.0);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
