use std::io;

struct Model {
    weight: f32,
    bias: f32,
}

fn predict(m: &Model, x: f32) -> f32 {
    m.weight * x + m.bias
}

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let model = Model { weight: numbers[0], bias: numbers[1] };
    let x = numbers[2];
    println!("queue {:.2}", predict(&model, x));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
