use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut words = text.split_whitespace();
    let settings: usize = words.next().unwrap().parse().unwrap();
    let parts: usize = words.next().unwrap().parse().unwrap();

    let mut best_k = 0;
    let mut best_mean = 0.0;
    for s in 0..settings {
        let k: u32 = words.next().unwrap().parse().unwrap();
        let mut losses: Vec<f32> = Vec::new();
        for _ in 0..parts {
            losses.push(words.next().unwrap().parse().unwrap());
        }
        let mut mean = 0.0;
        for loss in &losses {
            mean += loss / parts as f32;
        }

        let mut squares = 0.0;
        for loss in &losses {
            squares += (loss - mean) * (loss - mean) / parts as f32;
        }
        println!("k = {}: mean {:.2}, spread {:.2}", k, mean, squares.sqrt());

        if s == 0 || mean < best_mean {
            best_mean = mean;
            best_k = k;
        }
    }
    println!("Choose k = {}", best_k);
}
