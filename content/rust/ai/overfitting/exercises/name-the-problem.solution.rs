use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut words = text.split_whitespace();
    let target: f32 = words.next().unwrap().parse().unwrap();
    let n: usize = words.next().unwrap().parse().unwrap();

    for model in 1..=n {
        let training: f32 = words.next().unwrap().parse().unwrap();
        let validation: f32 = words.next().unwrap().parse().unwrap();
        let name = if training > target {
            "underfitting"
        } else if validation > target {
            "overfitting"
        } else {
            "good"
        };
        println!("Model {}: {}", model, name);
    }
}
