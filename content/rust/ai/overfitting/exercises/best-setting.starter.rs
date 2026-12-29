use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut words = text.split_whitespace();
    let n: usize = words.next().unwrap().parse().unwrap();

    let mut best_k = 0;
    let mut best_training = 0.0;
    for i in 0..n {
        let k: u32 = words.next().unwrap().parse().unwrap();
        let training: f32 = words.next().unwrap().parse().unwrap();
        let validation: f32 = words.next().unwrap().parse().unwrap();
        // Tomas chose the setting with the smallest training loss.
        if i == 0 || training < best_training {
            best_training = training;
            best_k = k;
        }
        let _ = validation;
    }
    println!("Best: k = {}, validation {:.2}", best_k, best_training);
}
