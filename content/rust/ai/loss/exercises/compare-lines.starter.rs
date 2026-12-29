use std::io;

const X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f32; 4] = [3.0, 6.0, 7.0, 9.0];

// The loss of a line on the four real days: the mean of the squared misses.
// This version adds the misses without squaring them.
fn loss_of(weight: f32, bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..X.len() {
        sum += weight * X[i] + bias - Y[i];
    }
    sum / X.len() as f32
}

fn main() {
    let n: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let first = loss_of(n[0], n[1]);
    let second = loss_of(n[2], n[3]);
    println!("first {:.3}", first);
    println!("second {:.3}", second);
    if (first - second).abs() < 0.0001 {
        println!("best: both");
    } else if first < second {
        println!("best: first");
    } else {
        println!("best: second");
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
